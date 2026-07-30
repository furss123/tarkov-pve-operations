import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, "..");
const sourcePath = path.resolve(siteRoot, "..", "data", "tarkov_guide_data.json");
const targetPath = path.join(siteRoot, "public", "quest-data.json");

const source = JSON.parse(await fs.readFile(sourcePath, "utf8"));
const traderPriority = new Map([
  ["Prapor", 1],
  ["Therapist", 2],
  ["Skier", 3],
  ["Mechanic", 4],
  ["Jaeger", 5],
  ["Peacekeeper", 6],
  ["Ragman", 7],
  ["Fence", 8],
  ["BTR Driver", 9],
  ["Ref", 10],
  ["Lightkeeper", 11],
]);

const byTitle = new Map(source.quests.map((quest) => [quest.title_en, quest]));
const effectiveLevel = new Map();
for (const quest of source.quests) {
  if (quest.level > 0) {
    effectiveLevel.set(quest.title_en, quest.level);
  } else if (!quest.previous.some((title) => byTitle.has(title))) {
    effectiveLevel.set(quest.title_en, 1);
  }
}

for (let pass = 0; pass < source.quests.length; pass += 1) {
  let changed = false;
  for (const quest of source.quests) {
    if (effectiveLevel.has(quest.title_en)) continue;
    const parents = quest.previous.filter((title) => byTitle.has(title));
    const known = parents.map((title) => effectiveLevel.get(title)).filter(Boolean);
    if (parents.length && known.length === parents.length) {
      effectiveLevel.set(quest.title_en, Math.max(...known));
      changed = true;
    }
  }
  if (!changed) break;
}

const quests = source.quests
  .map((quest) => ({
    id: quest.id,
    title: quest.title_en,
    titleKo: quest.title_ko,
    trader: quest.trader_en,
    traderKo: quest.trader_ko,
    maps: quest.locations_ko,
    level: quest.level || null,
    effectiveLevel: effectiveLevel.get(quest.title_en) || 999,
    previous: quest.previous,
    next: quest.leads_to,
    kappa: quest.kappa,
    pve: quest.pve,
    objectives: quest.objectives,
    rewards: quest.rewards.filter((reward) => reward.includes("해금")).slice(0, 3),
    source: quest.source,
    type:
      quest.trader_en === "Ref"
        ? "Arena 연동"
        : quest.trader_en === "Lightkeeper"
          ? "Lightkeeper"
          : "일반 상인",
  }))
  .sort(
    (a, b) =>
      a.effectiveLevel - b.effectiveLevel ||
      (traderPriority.get(a.trader) || 99) - (traderPriority.get(b.trader) || 99) ||
      a.title.localeCompare(b.title),
  )
  .map((quest, index) => ({ ...quest, order: index + 1 }));

const stories = source.stories.map((story, index) => ({
  id: story.id,
  order: index + 1,
  title: story.title_en,
  titleKo: story.title_ko,
  maps: story.locations_ko,
  requirements: story.requirements,
  objectives: story.objectives,
  previous: story.previous,
  next: story.leads_to,
  source: story.source,
}));

const items = source.item_rows.map((item, index) => ({
  id: `${item.quest}-${index}`,
  quest: item.quest,
  trader: item.trader,
  level: item.level || null,
  requirement: item.requirement_ko,
  fir: item.fir,
  amount: item.amount_hint,
  maps: item.maps,
  source: item.source,
}));

const payload = {
  meta: {
    version: source.meta.version,
    asOf: source.meta.as_of,
    questCount: quests.length,
    storyCount: stories.length,
    itemCount: items.length,
  },
  quests,
  stories,
  items,
};

await fs.writeFile(targetPath, JSON.stringify(payload), "utf8");
console.log(`Prepared ${quests.length} quests, ${stories.length} chapters, ${items.length} item rows.`);
