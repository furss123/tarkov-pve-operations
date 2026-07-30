import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.resolve(here, "..", "..", "data", "tarkov_dev_data.json");
const baseUrl = "https://json.tarkov.dev";

async function fetchJson(endpoint) {
  const response = await fetch(`${baseUrl}/${endpoint}`, {
    headers: {
      accept: "application/json",
      "user-agent": "tarkov-pve-operations/1.0",
    },
  });
  if (!response.ok) {
    throw new Error(`tarkov.dev JSON request failed: ${endpoint} (${response.status})`);
  }
  return response.json();
}

const [
  taskPayload,
  taskEnglishPayload,
  taskKoreanPayload,
  itemPayload,
  itemEnglishPayload,
  itemKoreanPayload,
  mapPayload,
  mapKoreanPayload,
] = await Promise.all([
  fetchJson("pve/tasks"),
  fetchJson("pve/tasks_en"),
  fetchJson("pve/tasks_ko"),
  fetchJson("pve/items"),
  fetchJson("pve/items_en"),
  fetchJson("pve/items_ko"),
  fetchJson("pve/maps"),
  fetchJson("pve/maps_ko"),
]);

const taskEnglish = taskEnglishPayload.data;
const taskKorean = taskKoreanPayload.data;
const itemEnglish = itemEnglishPayload.data;
const itemKorean = itemKoreanPayload.data;
const mapKorean = mapKoreanPayload.data;
const rawTasks = taskPayload.data.tasks;
const rawQuestItems = taskPayload.data.questItems;
const rawItems = itemPayload.data.items;
const rawMaps = mapPayload.data.maps;

const mapImageNames = {
  customs: "Customs",
  factory: "Factory",
  "ground-zero": "GroundZero",
  interchange: "Interchange",
  lighthouse: "Lighthouse",
  reserve: "Reserve",
  shoreline: "Shoreline",
  "streets-of-tarkov": "StreetsOfTarkov",
  terminal: "Terminal",
  woods: "Woods",
};

function translated(dictionary, key, fallback = "") {
  const value = dictionary[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function compactPosition(position) {
  if (!position) return null;
  return {
    x: Math.round(position.x * 10) / 10,
    y: Math.round(position.y * 10) / 10,
    z: Math.round(position.z * 10) / 10,
  };
}

const maps = Object.fromEntries(
  Object.values(rawMaps).map((map) => {
    const imageName = mapImageNames[map.normalizedName];
    return [
      map.id,
      {
        id: map.id,
        nameKo: translated(
          mapKorean,
          `${map.id} Name`,
          translated(itemEnglish, `${map.id} Name`, map.normalizedName),
        ),
        normalizedName: map.normalizedName,
        link: `https://tarkov.dev/map/${map.normalizedName}`,
        image: imageName
          ? `https://assets.tarkov.dev/maps/svg/${imageName}.svg`
          : null,
      },
    ];
  }),
);

const referencedItemIds = new Set();
const referencedQuestItemIds = new Set();
for (const task of Object.values(rawTasks)) {
  for (const objective of task.objectives ?? []) {
    for (const itemId of objective.items ?? []) referencedItemIds.add(itemId);
    for (const itemId of objective.usingWeapon ?? []) referencedItemIds.add(itemId);
    for (const itemId of objective.markerItem ? [objective.markerItem] : []) {
      referencedItemIds.add(itemId);
    }
    if (objective.item) referencedItemIds.add(objective.item);
    if (objective.questItem) referencedQuestItemIds.add(objective.questItem);
  }
}

const items = {};
for (const itemId of referencedItemIds) {
  const item = rawItems[itemId];
  if (!item) continue;
  items[itemId] = {
    id: itemId,
    nameEn: translated(itemEnglish, `${itemId} Name`, item.normalizedName),
    nameKo: translated(itemKorean, `${itemId} Name`, ""),
    shortName: translated(itemKorean, `${itemId} ShortName`, item.shortName),
    normalizedName: item.normalizedName,
    image: item.gridImageLink || item.iconLink || item.image512pxLink || null,
    icon: item.iconLink || item.gridImageLink || null,
    link: `https://tarkov.dev/item/${item.normalizedName}`,
  };
}

const questItems = {};
for (const questItemId of referencedQuestItemIds) {
  const item = rawQuestItems[questItemId];
  if (!item) continue;
  questItems[questItemId] = {
    id: questItemId,
    nameEn: translated(taskEnglish, `${questItemId} name`, item.shortName),
    nameKo: translated(taskKorean, `${questItemId} name`, ""),
    shortName: item.shortName,
    image: item.image512pxLink || item.iconLink || item.baseImageLink || null,
    icon: item.iconLink || item.image512pxLink || null,
  };
}

const tasks = Object.fromEntries(
  Object.values(rawTasks).map((task) => {
    const objectives = (task.objectives ?? []).map((objective) => {
      const zoneMaps = (objective.zones ?? [])
        .map((zone) => zone.map)
        .filter(Boolean);
      const mapIds = Array.from(
        new Set([...(objective.maps ?? []), ...zoneMaps]),
      );
      const zones = (objective.zones ?? []).map((zone) => ({
        id: zone.id,
        nameKo: translated(taskKorean, zone.id, zone.name || ""),
        mapId: zone.map,
        position: compactPosition(zone.position),
      }));
      return {
        id: objective.id,
        type: objective.type,
        optional: Boolean(objective.optional),
        count: objective.count ?? null,
        foundInRaid: Boolean(objective.foundInRaid),
        descriptionEn: translated(taskEnglish, objective.id, ""),
        descriptionKo: translated(taskKorean, objective.id, ""),
        itemIds: objective.items ?? (objective.item ? [objective.item] : []),
        questItemId: objective.questItem || null,
        mapIds,
        zones,
      };
    });

    return [
      task.normalizedName,
      {
        id: task.id,
        normalizedName: task.normalizedName,
        nameEn: translated(taskEnglish, `${task.id} name`, task.normalizedName),
        nameKo: translated(taskKorean, `${task.id} name`, ""),
        minPlayerLevel: task.minPlayerLevel,
        kappaRequired: Boolean(task.kappaRequired),
        taskImageLink: task.taskImageLink || null,
        source: `https://tarkov.dev/task/${task.normalizedName}`,
        mapId: task.map || null,
        objectives,
      },
    ];
  }),
);

await fs.writeFile(
  outputPath,
  JSON.stringify(
    {
      fetchedAt: new Date().toISOString(),
      source: `${baseUrl}/pve/tasks`,
      tasks,
      items,
      questItems,
      maps,
    },
    null,
    2,
  ),
);

console.log(
  `Fetched ${Object.keys(tasks).length} PvE tasks, ${Object.keys(items).length} referenced items, and ${Object.keys(maps).length} maps from tarkov.dev.`,
);
