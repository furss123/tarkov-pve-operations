import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const dataUrl = new URL("../public/quest-data.json", import.meta.url);
const pageUrl = new URL("../app/page.tsx", import.meta.url);

test("ships the complete PvE guide dataset", async () => {
  const data = JSON.parse(await readFile(dataUrl, "utf8"));

  assert.equal(data.quests.length, 550);
  assert.equal(data.stories.length, 10);
  assert.equal(data.items.length, 861);
  assert.ok(data.meta.tarkovDevFetchedAt);
  assert.ok(data.quests.every((quest) => quest.id && quest.title));
  assert.ok(data.stories.every((story) => story.id && story.title));
  assert.ok(
    data.quests.filter((quest) => quest.reference === "tarkov.dev PvE").length >
      300,
  );
});

test("keeps progress on the current device", async () => {
  const page = await readFile(pageUrl, "utf8");

  assert.match(page, /localStorage\.getItem/);
  assert.match(page, /localStorage\.setItem/);
  assert.match(page, /tarkov-pve-operations-progress-v1/);
});

test("does not ship the old mixed-language objective templates", async () => {
  const data = JSON.parse(await readFile(dataUrl, "utf8"));
  const objectives = [
    ...data.quests.flatMap((quest) => quest.objectives),
    ...data.stories.flatMap((story) => story.objectives),
    ...data.items.map((item) => item.requirement),
  ];
  const legacyMixedTemplate =
    /(?:위치 확인|제출|획득|찾기|처치)\s+(?:the|a|an)\b/i;
  const untranslatedLeadingVerb =
    /^(?:Install|Modify|Investigate|Win|Bring|Access|Wait|Report|Check|Figure|Read|Retrieve|Stay|Interrogate|Claim|Reflash|Burn|Analyse|Rescue|Thaw|Board|Assist|Plant|Play|Capture|Earn)\b/;
  const actionFirstTemplate =
    /^(?:\(선택\)\s*)?(?:처치|제출|획득|찾기|위치 확인|사용|설치|표시|조사|대화|보고|복귀|달성|수리|읽기|회수|접촉|판매|개조|사격):/;
  const debut = data.quests.find((quest) => quest.title === "Debut");
  const broadcast = data.quests.find(
    (quest) => quest.title === "Broadcast - Part 2",
  );

  assert.ok(objectives.every((objective) => !legacyMixedTemplate.test(objective)));
  assert.ok(objectives.every((objective) => !untranslatedLeadingVerb.test(objective)));
  assert.ok(objectives.every((objective) => !actionFirstTemplate.test(objective)));
  assert.equal(debut.objectives[0], "타르코프 전역에서 스캐브 5명 처치");
  assert.match(
    debut.objectiveDetails[1].itemOptions[0].image,
    /^https:\/\/assets\.tarkov\.dev\//,
  );
  assert.match(
    broadcast.objectiveDetails[0].mapHints[0].link,
    /^https:\/\/tarkov\.dev\/map\//,
  );
  assert.ok(
    data.quests
      .flatMap((quest) => quest.objectiveDetails)
      .flatMap((objective) => objective.itemOptions)
      .every((item) => /^https:\/\/assets\.tarkov\.dev\//.test(item.image)),
  );
});
