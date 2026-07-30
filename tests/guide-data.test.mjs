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
    /^(?:Install|Modify|Investigate|Win|Bring|Place|Access|Wait|Report|Check|Figure|Read|Retrieve|Stay|Interrogate|Claim|Reflash|Burn|Analyse|Rescue|Thaw|Board|Assist|Plant|Secure|Play|Capture|Earn)\b/;

  assert.ok(objectives.every((objective) => !legacyMixedTemplate.test(objective)));
  assert.ok(objectives.every((objective) => !untranslatedLeadingVerb.test(objective)));
});
