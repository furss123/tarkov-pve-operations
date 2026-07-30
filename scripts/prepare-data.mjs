import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, "..");
const sourcePath = path.resolve(siteRoot, "..", "data", "tarkov_guide_data.json");
const targetPath = path.join(siteRoot, "public", "quest-data.json");

const source = JSON.parse(await fs.readFile(sourcePath, "utf8"));

const termTranslations = [
  ["all over the Tarkov territory", "타르코프 전역에서"],
  ["all over Tarkov territory", "타르코프 전역에서"],
  ["building materials items", "건축 자재"],
  ["you found during the recon", "정찰 중 확인한 내용"],
  ["a way to contact the soldiers at the Terminal", "터미널 주둔 병력과 연락할 방법"],
  ["the intercom to contact the port garrison", "항구 주둔군 연락용 인터폰"],
  ["how to escape Tarkov", "타르코프 탈출 방법"],
  ["the escape path through the drainage system", "배수 시스템을 통한 탈출 경로"],
  ["the top management offices", "최고 경영진 사무실"],
  ["the secret TerraGroup facility", "TerraGroup 비밀 시설"],
  ["the building materials category", "건축 자재 분류"],
  ["more information about", "관련 추가 정보:"],
  ["more about", "관련 추가 정보:"],
  ["what happened to", "무슨 일이 있었는지:"],
  ["the required", "필요한"],
  ["in the store", "상점 내부에서"],
  ["semi-automatic", "반자동"],
  ["potassium iodide tablets", "요오드화칼륨 정제"],
  ["combat stimulant injector", "전투 자극제 주사기"],
  ["PMC operatives", "PMC"],
  ["first bunker", "첫 번째 벙커"],
  ["second bunker", "두 번째 벙커"],
  ["third bunker", "세 번째 벙커"],
  ["fourth bunker", "네 번째 벙커"],
  ["port Terminal", "항구 터미널"],
  ["Emercom station", "EMERCOM 진료소"],
  ["Intelligence Center", "정보 센터"],
  ["Light Machine Guns skill", "경기관총 스킬"],
  ["Assault Rifles skill", "돌격소총 스킬"],
  ["Stress Resistance skill", "스트레스 저항 스킬"],
  ["Strength skill", "힘 스킬"],
  ["squad patch", "분대 패치"],
  ["squad commander", "분대장"],
  ["work notes", "업무 기록"],
  ["keepsake", "기념품"],
  ["recorder", "녹음기"],
  ["hideout", "은신처"],
  ["bunkhouse", "숙소"],
  ["members", "대원"],
  ["activities", "활동"],
  ["traces", "흔적"],
  ["scientist", "과학자"],
  ["facility", "시설"],
  ["offices", "사무실"],
  ["office", "사무실"],
  ["room", "방"],
  ["building", "건물"],
  ["bunker", "벙커"],
  ["peninsula", "반도"],
  ["Roubles", "루블"],
  ["Streets of Tarkov", "타르코프 시내"],
  ["Ground Zero", "그라운드 제로"],
  ["The Labyrinth", "라비린스"],
  ["The Lab", "연구소"],
  ["Lighthouse", "라이트하우스"],
  ["Interchange", "인터체인지"],
  ["Shoreline", "쇼어라인"],
  ["Customs", "커스텀"],
  ["Reserve", "리저브"],
  ["Factory", "팩토리"],
  ["Woods", "우드"],
  ["Terminal", "터미널"],
  ["Icebreaker", "아이스브레이커"],
  ["Therapist", "테라피스트"],
  ["Lightkeeper", "라이트키퍼"],
  ["Mechanic", "메카닉"],
  ["Prapor", "프라퍼"],
  ["Peacekeeper", "피스키퍼"],
  ["Ragman", "래그맨"],
  ["Jaeger", "예거"],
  ["Skier", "스키어"],
  ["Fence", "펜스"],
  ["BTR Driver", "BTR 운전수"],
  ["Scav Raiders", "스캐브 레이더"],
  ["Boss guards", "보스 경호원"],
  ["Scavs", "스캐브"],
  ["Scav", "스캐브"],
  ["Raiders", "레이더"],
  ["Rogues", "로그"],
  ["Bosses", "보스"],
  ["targets", "대상"],
  ["enemies", "적"],
  ["found in raid", "레이드 획득(FIR)"],
  ["paid vehicle extraction", "유료 차량 탈출구"],
  ["building materials items", "건축 자재"],
  ["medicine items", "의료품"],
  ["access codes", "출입 코드"],
  ["hacking device", "해킹 장치"],
  ["server room", "서버실"],
  ["grenade launcher", "유탄발사기"],
  ["machine gun", "기관총"],
  ["liquor store", "주류 판매점"],
  ["wine bottle", "와인 병"],
  ["hydraulic fluid", "유압액"],
  ["biochemical analyzers", "생화학 분석기"],
  ["first aid kits", "구급상자"],
  ["first aid kit", "구급상자"],
  ["lighthouse building", "등대 건물"],
  ["dogtags", "군번줄"],
  ["keycard", "키카드"],
  ["entrance", "입구"],
  ["extraction", "탈출구"],
  ["documents", "문서"],
  ["evidence", "증거"],
  ["apartment", "아파트"],
  ["outpost", "전초기지"],
  ["ambush spot", "매복 지점"],
  ["personal notes", "개인 기록"],
  ["personal belongings", "개인 소지품"],
  ["device fragment", "장치 파편"],
  ["equipment", "장비"],
  ["weapons", "무기"],
  ["weapon", "무기"],
  ["cash", "현금"],
  ["items", "물품"],
  ["item", "물품"],
  ["location", "해당 지역"],
];

const questTitleTranslations = new Map([
  ["Debut", "데뷔"],
  ["Luxurious Life", "호화로운 삶"],
  ["Oil Change", "오일 교환"],
  ["Shooting Cans", "깡통 사격"],
  ["Biochemistry", "생화학"],
  ["First in Line", "첫 번째 차례"],
  ["Shortage", "물자 부족"],
  ["War Never Changes", "전쟁은 변하지 않는다"],
  ["Burning Rubber", "타이어를 태우며"],
  ["Assessment - Part 1", "평가 1부"],
  ["Assessment - Part 2", "평가 2부"],
  ["Assessment - Part 3", "평가 3부"],
  ["Collector", "수집가"],
  ["Introduction", "소개"],
  ["Acquaintance", "첫 만남"],
  ["Search Mission", "수색 임무"],
  ["Checking", "확인"],
  ["Delivery from the Past", "과거로부터의 배달"],
  ["The Extortionist", "협박범"],
  ["Sanitary Standards - Part 1", "위생 기준 1부"],
  ["Sanitary Standards - Part 2", "위생 기준 2부"],
]);

const storyRequirementOverrides = new Map([
  ["tour", ["이 챕터는 게임 시작 시 퀘스트 목록에 자동으로 등록됩니다."]],
  [
    "accidental-witness",
    ["커스텀 기숙사 안뜰에서 흰색 낙서가 있는 차량을 확인하면 시작됩니다."],
  ],
  [
    "batya",
    [
      "커스텀 스캐브 기지 2층의 'жопа' 낙서 아래 매트리스",
      "리저브 화이트 퀸 레이더 기지 건물 옥상의 레이돔",
      "쇼어라인 리조트 북쪽의 벙커",
      "우드 USEC 캠프의 큰 바위 위 매트리스",
    ],
  ],
  [
    "blue-fire",
    [
      "우드 스캐브 기지·EMERCOM 캠프의 녹색 컨테이너 내부",
      "인터체인지 'Path to River' 탈출구 인근 고속도로 서쪽 텐트 위",
      "인터체인지 고속도로의 텐트 위",
      "인터체인지 ULTRA 쇼핑몰 1층 EMERCOM 의료실",
      "라비린스 시제품 무기 구역의 테이블 위",
    ],
  ],
  [
    "boreas",
    [
      "Paradigm Shipping 포스터를 획득하거나 은신처 정보 센터 3레벨의 무전기로 조난 신호를 확인하세요.",
    ],
  ],
  [
    "falling-skies",
    ["스토리 챕터 'Tour'를 진행하면서 메카닉에게 추락한 항공기에 관해 문의하세요."],
  ],
  [
    "the-unheard",
    [
      "타르코프 시내 TerraGroup 보안 초소 건물 내부의 감시실",
      "타르코프 시내 TerraGroup 사무실",
      "그라운드 제로 TerraGroup 본관 2층 4번 사무실(레벨 21 이상, 과학 사무실 열쇠 필요)",
    ],
  ],
  [
    "they-are-already-here",
    [
      "커스텀 3층 기숙사의 '마크드 룸'",
      "리저브 RB-BK·RB-VO·RB-PKPM 마크드 룸",
      "우드 북쪽 폐허 마을의 마크드 서클",
      "쇼어라인 섬 위의 주택",
    ],
  ],
]);

function translateTerms(text) {
  let translated = text;
  for (const [english, korean] of [...termTranslations].sort(
    (a, b) => b[0].length - a[0].length,
  )) {
    const escaped = english.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    translated = translated.replace(
      new RegExp(`(?<![A-Za-z])${escaped}(?![A-Za-z])`, "g"),
      korean,
    );
  }
  return translated
    .replace(/\bthe\b/g, "")
    .replace(/\bany\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function phrase(text) {
  return translateTerms(text)
    .replace(/([A-Za-z가-힣]+)'s/g, "$1의")
    .replace(/\bin raid\b/gi, "레이드에서")
    .replace(/\bwithout dying\b/gi, "사망하지 않고")
    .replace(/\bwithout killing\b/gi, "처치하지 않고")
    .replace(/\bwhile using\b/gi, "사용 중")
    .replace(/\bwhile wearing\b/gi, "착용 중")
    .replace(/\busing\b/gi, "사용 중")
    .replace(/\bwith an MS2000 Marker\b/gi, "MS2000 마커로")
    .replace(/\bwith a MS2000 Marker\b/gi, "MS2000 마커로")
    .replace(/\bwith the MS2000 Marker\b/gi, "MS2000 마커로")
    .replace(/\b(\d+) times\b/gi, "$1회")
    .replace(/\bwith headshots\b/gi, "헤드샷으로")
    .replace(/\bwhile under the effect of\b/gi, "효과가 적용된 상태에서")
    .replace(/\bwhile under effect of\b/gi, "효과가 적용된 상태에서")
    .replace(/\bwhile suffering from\b/gi, "증상이 있는 상태에서")
    .replace(/\bwhile mid-air\b/gi, "공중에 떠 있는 동안")
    .replace(/\bin (CheckPoint|BlastGang|TeamFight|ShootOut|Last Hero) mode\b/gi, "$1 모드에서")
    .replace(/\bnear (그라운드 제로|타르코프 시내|인터체인지|커스텀|팩토리|우드|쇼어라인|리저브|라이트하우스|연구소|라비린스|터미널|아이스브레이커) peninsula/g, "$1 반도 인근에서")
    .replace(/\bnear (그라운드 제로|타르코프 시내|인터체인지|커스텀|팩토리|우드|쇼어라인|리저브|라이트하우스|연구소|라비린스|터미널|아이스브레이커)/g, "$1 인근에서")
    .replace(/\bat least\b/gi, "최소")
    .replace(/\bafter eliminating\b/gi, "처치 후")
    .replace(/\bor\b/g, "또는")
    .replace(/\band\b/g, "및")
    .replace(/\bon (그라운드 제로|타르코프 시내|인터체인지|커스텀|팩토리|우드|쇼어라인|리저브|라이트하우스|연구소|라비린스|터미널|아이스브레이커)/g, "· 장소: $1")
    .replace(/\bin (그라운드 제로|타르코프 시내|인터체인지|커스텀|팩토리|우드|쇼어라인|리저브|라이트하우스|연구소|라비린스|터미널|아이스브레이커)/g, "· 장소: $1")
    .replace(/\bat (그라운드 제로|타르코프 시내|인터체인지|커스텀|팩토리|우드|쇼어라인|리저브|라이트하우스|연구소|라비린스|터미널|아이스브레이커)/g, "· 장소: $1")
    .replace(/\s*·\s*/g, " · ")
    .replace(/\s+/g, " ")
    .trim();
}

function translateObjective(original, fallback = "") {
  if (!original) return phrase(fallback);
  let text = original.trim();
  const optional = text.startsWith("(Optional)");
  text = text.replace(/^\(Optional\)\s*/, "");
  const prefix = optional ? "(선택) " : "";
  const rules = [
    [/^Survive and extract from (.+?) or visit (.+?) (\d+) times$/i, (a, b, count) => `생존 탈출: ${phrase(a)} 또는 ${phrase(b)} ${count}회 방문`],
    [/^Survive and extract from (.+)$/i, (target) => `생존 탈출: ${phrase(target)}`],
    [/^Obtain and hand over (.+)$/i, (target) => `획득 후 제출: ${phrase(target)}`],
    [/^Hand over (.+?) to (.+)$/i, (target, trader) => `제출: ${phrase(target)} → ${phrase(trader)}`],
    [/^Hand over (.+)$/i, (target) => `제출: ${phrase(target)}`],
    [/^Locate and mark (.+)$/i, (target) => `위치 확인 후 표시: ${phrase(target)}`],
    [/^Find and mark (.+)$/i, (target) => `찾아서 표시: ${phrase(target)}`],
    [/^Locate and obtain (.+)$/i, (target) => `위치를 찾아 획득: ${phrase(target)}`],
    [/^Locate and (?:inspect|scout|search) (.+)$/i, (target) => `위치를 확인하고 조사: ${phrase(target)}`],
    [/^Locate and (?:neutralize|eliminate) (.+)$/i, (target) => `위치 확인 후 처치: ${phrase(target)}`],
    [/^Survive (.+)$/i, (target) => `생존: ${phrase(target)}`],
    [/^Escape (.+)$/i, (target) => `탈출: ${phrase(target)}`],
    [/^Eliminate (.+)$/i, (target) => `처치: ${phrase(target)}`],
    [/^Find (.+?) in raid(?: from (.+))?$/i, (target, category) => `레이드에서 찾기: ${phrase(target)}${category ? ` · 분류: ${phrase(category)}` : ""}`],
    [/^Find out (.+)$/i, (target) => `파악: ${phrase(target)}`],
    [/^Find (.+)$/i, (target) => `찾기: ${phrase(target)}`],
    [/^Locate (.+)$/i, (target) => `위치 확인: ${phrase(target)}`],
    [/^Obtain (.+)$/i, (target) => `획득: ${phrase(target)}`],
    [/^Collect (.+)$/i, (target) => `수집: ${phrase(target)}`],
    [/^Stash (.+)$/i, (target) => `지정 위치에 숨겨두기: ${phrase(target)}`],
    [/^(?:Install|Place|Set up) (.+)$/i, (target) => `설치: ${phrase(target)}`],
    [/^Mark (.+)$/i, (target) => `표시: ${phrase(target)}`],
    [/^Talk to (.+)$/i, (target) => `대화: ${phrase(target)}`],
    [/^Ask (.+?) (?:about|for) (.+)$/i, (target, subject) => `문의: ${phrase(target)} · 내용: ${phrase(subject)}`],
    [/^Tell (.+?) (?:that|what|about) (.+)$/i, (target, subject) => `보고: ${phrase(target)} · 내용: ${phrase(subject)}`],
    [/^Inform (.+?) about (.+)$/i, (target, subject) => `알리기: ${phrase(target)} · 내용: ${phrase(subject)}`],
    [/^Report back to (.+)$/i, (target) => `복귀 보고: ${phrase(target)}`],
    [/^Report to (.+)$/i, (target) => `보고: ${phrase(target)}`],
    [/^(?:Ensure|Gain) access to (.+)$/i, (target) => `진입 권한 확보: ${phrase(target)}`],
    [/^Access (.+)$/i, (target) => `진입: ${phrase(target)}`],
    [/^Use the transit from (.+?) to (.+)$/i, (from, to) => `환승 이용: ${phrase(from)} → ${phrase(to)}`],
    [/^Reach Loyalty Level (\d+) with (.+)$/i, (level, trader) => `${phrase(trader)} 우호도 레벨 ${level} 달성`],
    [/^Reach (.+)$/i, (target) => `달성: ${phrase(target)}`],
    [/^Repair (.+)$/i, (target) => `수리: ${phrase(target)}`],
    [/^Check if (.+)$/i, (target) => `여부 확인: ${phrase(target)}`],
    [/^Check (.+)$/i, (target) => `확인: ${phrase(target)}`],
    [/^(?:Search|Investigate|Inspect|Study|Recon|Scout) (.+)$/i, (target) => `조사: ${phrase(target)}`],
    [/^Read (.+)$/i, (target) => `읽기: ${phrase(target)}`],
    [/^Retrieve (.+)$/i, (target) => `회수: ${phrase(target)}`],
    [/^Stay on good terms with (.+)$/i, (target) => `우호 관계 유지: ${phrase(target)}`],
    [/^Interrogate (.+)$/i, (target) => `심문: ${phrase(target)}`],
    [/^(?:Figure out|Learn) (.+)$/i, (target) => `파악: ${phrase(target)}`],
    [/^Use (.+)$/i, (target) => `사용: ${phrase(target)}`],
    [/^Win (.+)$/i, (target) => `승리: ${phrase(target)}`],
    [/^Complete (.+)$/i, (target) => `완료: ${phrase(target)}`],
    [/^Return to (.+)$/i, (target) => `복귀: ${phrase(target)}`],
    [/^Arrive at (.+)$/i, (target) => `도착: ${phrase(target)}`],
    [/^Wait for (.+)$/i, (target) => `대기: ${phrase(target)}`],
    [/^Contact (.+)$/i, (target) => `접촉: ${phrase(target)}`],
    [/^(?:Restore|Fix) (.+)$/i, (target) => `복구: ${phrase(target)}`],
    [/^Reflash (.+)$/i, (target) => `재설정: ${phrase(target)}`],
    [/^Claim (.+)$/i, (target) => `확보: ${phrase(target)}`],
    [/^Plant (.+)$/i, (target) => `설치: ${phrase(target)}`],
    [/^Secure (.+)$/i, (target) => `확보: ${phrase(target)}`],
    [/^Burn (.+)$/i, (target) => `소각: ${phrase(target)}`],
    [/^Board (.+)$/i, (target) => `탑승: ${phrase(target)}`],
    [/^Thaw (.+)$/i, (target) => `해동: ${phrase(target)}`],
    [/^Rescue (.+)$/i, (target) => `구출: ${phrase(target)}`],
    [/^Analyse (.+)$/i, (target) => `분석: ${phrase(target)}`],
    [/^Assist (.+)$/i, (target) => `지원: ${phrase(target)}`],
    [/^Earn (.+)$/i, (target) => `획득: ${phrase(target)}`],
    [/^Play (.+)$/i, (target) => `플레이: ${phrase(target)}`],
    [/^Capture (.+)$/i, (target) => `점령: ${phrase(target)}`],
    [/^Bring (.+?) to (.+)$/i, (target, recipient) => `전달: ${phrase(target)} → ${phrase(recipient)}`],
    [/^(?:Deliver|Handover) (.+)$/i, (target) => `전달: ${phrase(target)}`],
    [/^Break (.+)$/i, (target) => `파괴: ${phrase(target)}`],
    [/^Launch (.+)$/i, (target) => `발사: ${phrase(target)}`],
    [/^Swipe (.+)$/i, (target) => `카드키 사용: ${phrase(target)}`],
    [/^Sell (.+)$/i, (target) => `판매: ${phrase(target)}`],
    [/^Modify (.+)$/i, (target) => `개조: ${phrase(target)}`],
    [/^Shoot (.+)$/i, (target) => `사격: ${phrase(target)}`],
  ];

  for (const [pattern, format] of rules) {
    const match = text.match(pattern);
    if (match) return `${prefix}${format(...match.slice(1))}`;
  }
  return `${prefix}${phrase(text)}`;
}

function translatedQuestTitle(quest) {
  if (quest.title_ko && quest.title_ko !== "공식 한국어명 미확인") {
    return quest.title_ko;
  }
  return questTitleTranslations.get(quest.title_en) || "";
}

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
    titleKo: translatedQuestTitle(quest),
    trader: quest.trader_en,
    traderKo: quest.trader_ko,
    maps: quest.locations_ko.map((location) => phrase(location)),
    level: quest.level || null,
    effectiveLevel: effectiveLevel.get(quest.title_en) || 999,
    previous: quest.previous,
    next: quest.leads_to,
    kappa: quest.kappa,
    pve: quest.pve,
    objectives: (quest.objectives_en || []).map((objective, index) =>
      translateObjective(objective, quest.objectives[index]),
    ),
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
  maps: story.locations_ko.map((location) => phrase(location)),
  requirements:
    storyRequirementOverrides.get(story.id) ||
    story.requirements.map((requirement) => translateObjective("", requirement)),
  objectives: (story.objectives_en || []).map((objective, objectiveIndex) =>
    translateObjective(objective, story.objectives[objectiveIndex]),
  ),
  previous: story.previous,
  next: story.leads_to,
  source: story.source,
}));

const items = source.item_rows.map((item, index) => ({
  id: `${item.quest}-${index}`,
  quest: item.quest,
  trader: item.trader,
  level: item.level || null,
  requirement: translateObjective(item.requirement_en, item.requirement_ko),
  fir: item.fir,
  amount: item.amount_hint,
  maps: phrase(item.maps),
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
