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
  assert.ok(data.quests.every((quest) => quest.id && quest.title));
  assert.ok(data.stories.every((story) => story.id && story.title));
});

test("keeps progress on the current device", async () => {
  const page = await readFile(pageUrl, "utf8");

  assert.match(page, /localStorage\.getItem/);
  assert.match(page, /localStorage\.setItem/);
  assert.match(page, /tarkov-pve-operations-progress-v1/);
});
