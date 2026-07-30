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
  ["where Kozlov lived", "Kozlov가 살던 곳"],
  ["what Kozlov was involved in", "Kozlov가 연루된 일"],
  ["where to get Kozlov's key", "Kozlov의 열쇠 입수 방법"],
  ["note on Kozlov's door", "Kozlov의 문에 붙은 쪽지"],
  ["documents in Skier's accomplice's apartment", "스키어의 공범 아파트에 있는 문서"],
  ["Skier's accomplice's apartment", "스키어 공범의 아파트"],
  ["Skier's accomplice", "스키어의 공범"],
  ["everything is ready for his evacuation", "대피 준비가 모두 끝났음"],
  ["connection between TerraGroup and Paradigm Shipping", "TerraGroup과 Paradigm Shipping의 관계"],
  ["where the distress signal came from", "조난 신호의 발신지"],
  ["the distress signal came from", "조난 신호의 발신지"],
  ["something to thaw the hatch on the roof of the bridge", "함교 옥상 해치를 녹일 도구"],
  ["insertion onto icebreaker", "쇄빙선 진입"],
  ["evacuation from icebreaker", "쇄빙선 탈출"],
  ["assignment is complete", "임무가 완료되었음"],
  ["Prapor's letter for the port checkpoint", "항구 검문소용 프라퍼의 편지"],
  ["he can help evacuate the scientist from the icebreaker", "쇄빙선에서 과학자를 대피시키는 일을 도울 수 있는지"],
  ["help evacuate scientist from icebreaker", "쇄빙선에서 과학자를 대피시키는 일을 도울 수 있는지"],
  ["open the code-locked door on level 6", "6층 암호 잠금문을 여는"],
  ["the hatch on the roof of the bridge", "함교 옥상 해치"],
  ["code-locked door on level 6", "6층 암호 잠금문"],
  ["hatch on roof of bridge", "함교 옥상 해치"],
  ["the data from the icebreaker", "쇄빙선에서 확보한 데이터"],
  ["data from icebreaker", "쇄빙선에서 확보한 데이터"],
  ["icebreaker captain", "쇄빙선 선장"],
  ["surviving scientist", "생존한 과학자"],
  ["scientist's rescue", "과학자 구조"],
  ["captain's death", "선장의 사망"],
  ["green signal flare", "녹색 신호탄"],
  ["Friendship Bridge (Co-Op)", "우정의 다리 협동 탈출구"],
  ["Scav Lands (Co-Op)", "스캐브 랜드 협동 탈출구"],
  ["Reprogrammed RFID keycard", "재프로그래밍된 RFID 키카드"],
  ["Secure container Alpha-1", "보안 컨테이너 Alpha-1"],
  ["armored case", "방탄 케이스"],
  ["fragment of Item 1156", "1156번 물품의 파편"],
  ["hash codes", "해시 코드"],
  ["unknown name", "알 수 없는 이름"],
  ["port checkpoint", "항구 검문소"],
  ["leave Tarkov", "타르코프를 떠나는"],
  ["armor repair kits", "방어구 수리 키트"],
  ["weapon repair kits", "무기 수리 키트"],
  ["Secure container", "보안 컨테이너"],
  ["one raid", "한 번의 레이드"],
  ["Dollars", "달러"],
  ["Euros", "유로"],
  ["level", "레벨"],
  ["BTR driver", "BTR 운전수"],
  ["entrance of Anastasia's building", "Anastasia의 건물 입구"],
  ["key to the apartment", "아파트 열쇠"],
  ["key to Reshala's stash", "Reshala의 은닉처 열쇠"],
  ["data in the computer room in the east wing of the Health Resort", "리조트 동관 컴퓨터실의 자료"],
  ["to comply with the given specifications", "지정 조건에 맞게"],
  ["place of bloody broadcast", "피투성이 방송 장소"],
  ["sunken village marked circle", "침수 마을 마크드 서클"],
  ["Health Resort east wing marked circle", "리조트 동관 마크드 서클"],
  ["river village marked circle", "강변 마을 마크드 서클"],
  ["sawmill marked circle", "제재소 마크드 서클"],
  ["retrieved data", "회수한 자료"],
  ["first Chemical container", "첫 번째 화학 약품 용기"],
  ["second Chemical container", "두 번째 화학 약품 용기"],
  ["third Chemical container", "세 번째 화학 약품 용기"],
  ["first fuel stash", "첫 번째 연료 은닉처"],
  ["second fuel stash", "두 번째 연료 은닉처"],
  ["third fuel stash", "세 번째 연료 은닉처"],
  ["Cultist knife", "컬티스트 칼"],
  ["melee weapons", "근접 무기"],
  ["grocery store", "식료품점"],
  ["old house", "낡은 집"],
  ["radio transmitter works", "무선 송신기"],
  ["radio transmitter", "무선 송신기"],
  ["MP-133 12ga shotguns", "MP-133 12게이지 산탄총"],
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
  ["first fuel tank", "첫 번째 연료 탱크"],
  ["second fuel tank", "두 번째 연료 탱크"],
  ["third fuel tank", "세 번째 연료 탱크"],
  ["fourth fuel tank", "네 번째 연료 탱크"],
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
  ["Arena", "아레나"],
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
  ["traders", "상인들"],
  ["trader", "상인"],
  ["accomplice", "공범"],
  ["Scav Raiders", "스캐브 레이더"],
  ["Boss guards", "보스 경호원"],
  ["Cultists", "컬티스트"],
  ["Cultist", "컬티스트"],
  ["PMCs", "PMC"],
  ["Scavs", "스캐브"],
  ["Scav", "스캐브"],
  ["Raiders", "레이더"],
  ["Rogues", "로그"],
  ["Bosses", "보스"],
  ["targets", "대상"],
  ["target", "대상"],
  ["enemies", "적"],
  ["enemy", "적"],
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
    .replace(/\b(?:a|an)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const koreanMaps = [
  "그라운드 제로",
  "타르코프 시내",
  "인터체인지",
  "커스텀",
  "팩토리",
  "우드",
  "쇼어라인",
  "리저브",
  "라이트하우스",
  "연구소",
  "라비린스",
  "터미널",
  "아이스브레이커",
  "아레나",
];
const koreanMapPattern = koreanMaps.join("|");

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
    .replace(/\b[Mm]arker\b/g, "마커")
    .replace(/\bnear (그라운드 제로|타르코프 시내|인터체인지|커스텀|팩토리|우드|쇼어라인|리저브|라이트하우스|연구소|라비린스|터미널|아이스브레이커) peninsula/g, "$1 반도 인근에서")
    .replace(/\bnear (그라운드 제로|타르코프 시내|인터체인지|커스텀|팩토리|우드|쇼어라인|리저브|라이트하우스|연구소|라비린스|터미널|아이스브레이커)/g, "$1 인근에서")
    .replace(/\bat least\b/gi, "최소")
    .replace(/\bafter eliminating\b/gi, "처치 후")
    .replace(/\bor\b/g, "또는")
    .replace(/\band\b/g, "및")
    .replace(/^입구 to (.+)$/i, "$1 입구")
    .replace(/^key to (.+)$/i, "$1 열쇠")
    .replace(/^transit to (.+)$/i, "$1행 환승 지점")
    .replace(/^(.+?) to enter (.+)$/i, "$2 진입용 $1")
    .replace(/\s+/g, " ")
    .trim();
}

function joinKorean(parts) {
  return parts
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.])/g, "$1")
    .trim();
}

function extractMapLocation(text) {
  let rest = translateTerms(text);
  rest = rest.replace(
    new RegExp(`\\bon daytime\\s+(${koreanMapPattern})`, "i"),
    "on $1 while daytime",
  );
  const globalMatch = rest.match(/^(.*?)\s+(타르코프 전역에서)$/);
  if (globalMatch) {
    return { location: globalMatch[2], rest: globalMatch[1] };
  }

  const mapMatch = rest.match(
    new RegExp(
      `^(.*?)\\s+(on|in|at|near)\\s+(${koreanMapPattern})(?:\\s+(반도|peninsula|territory))?(.*)$`,
      "i",
    ),
  );
  if (!mapMatch) {
    const koreanLocationMatch = rest.match(
      /^(.*?)\s+((?:상점 내부|타르코프 전역|해당 지역)에서)$/,
    );
    if (koreanLocationMatch) {
      return { location: koreanLocationMatch[2], rest: koreanLocationMatch[1] };
    }
    return { location: "", rest };
  }

  const [, before, preposition, map, suffix = "", after = ""] = mapMatch;
  const place = joinKorean([map, phrase(suffix)]);
  const location =
    preposition.toLowerCase() === "near"
      ? `${place} 인근에서`
      : `${place}에서`;
  return { location, rest: joinKorean([before, after]) };
}

function classifierFor(item) {
  if (/\b(?:kits?|cases?|containers?)\b/i.test(item) || /(?:키트|케이스|컨테이너)/.test(item)) {
    return "개";
  }
  if (
    /\b(?:rifle|shotgun|pistol|revolver|carbine|SMG|machine gun|weapon)s?\b/i.test(item) ||
    /(?:무기|소총|산탄총|권총|기관단총)/.test(item)
  ) {
    return "정";
  }
  if (/\b(?:Roubles?|RUB|USD|Euros?)\b/i.test(item) || /(?:루블|달러|유로)/.test(item)) return "";
  return "개";
}

function formatCountedItem(text) {
  const cleaned = phrase(text);
  const match = cleaned.match(/^(\d[\d,.]*)\s+(.+)$/);
  if (!match) return cleaned;
  const [, count, item] = match;
  const classifier = classifierFor(item);
  if (!classifier) return `${count} ${item}`;
  return `${item} ${count}${classifier}`;
}

function formatEntityCount(text) {
  const hadSingularArticle = /^(?:a|an)\s+/i.test(text.trim());
  const cleaned = phrase(text);
  const match = cleaned.match(/^(\d[\d,]*)\s+(.+)$/);
  if (match) return `${match[2]} ${match[1]}명`;
  if (hadSingularArticle) return `${cleaned} 1명`;
  return cleaned;
}

function extractCondition(text) {
  const match = text.match(
    /^(.*?)(\s+(?:using|while|without|with|dressed in|at night|at |around|inside |from (?:more|less) than|from (?:over|under)|in |on |as (?:Enforcer|Assault|Scout|Marksman)).*)$/i,
  );
  if (!match) return { subject: text, condition: "" };
  return { subject: match[1], condition: match[2].trim() };
}

function formatCondition(text) {
  const condition = text.trim();
  const rules = [
    [/^using (.+?) without wearing (.+)$/i, (item, armor) => `${phrase(armor)}를 착용하지 않고 ${phrase(item)} 사용 중`],
    [/^using (.+?) in (?:the )?time period of (.+)$/i, (item, time) => `${phrase(time)} 시간대에 ${phrase(item)} 사용 중`],
    [/^using (.+)$/i, (item) => `${phrase(item)} 사용 중`],
    [/^while using (.+?) while daytime$/i, (item) => `주간에 ${phrase(item)} 사용 중`],
    [/^while wearing (.+?) without wearing (.+)$/i, (item, excluded) => `${phrase(excluded)}를 착용하지 않고 ${phrase(item)} 착용 중`],
    [/^while wearing (.+)$/i, (item) => `${phrase(item)} 착용 중`],
    [/^while using (.+)$/i, (item) => `${phrase(item)} 사용 중`],
    [/^while under (?:any )?stimulant effect$/i, () => "자극제 효과가 적용된 상태에서"],
    [/^while daytime$/i, () => "주간에"],
    [/^without dying$/i, () => "사망하지 않고"],
    [/^without using (.+)$/i, (item) => `${phrase(item)}를 사용하지 않고`],
    [/^without wearing (.+)$/i, (item) => `${phrase(item)}를 착용하지 않고`],
    [/^without killing (.+?)(?: instead)?$/i, (target) => `${phrase(target)}를 처치하지 않고`],
    [/^with headshots using (.+)$/i, (item) => `${phrase(item)} 사용 중 헤드샷으로`],
    [/^with headshots$/i, () => "헤드샷으로"],
    [/^with grenades$/i, () => "수류탄으로"],
    [/^with (.+)$/i, (item) => `${phrase(item)} 사용 중`],
    [/^dressed in (.+)$/i, (clothes) => `${phrase(clothes)} 차림의`],
    [/^at night$/i, () => "야간에"],
    [/^at (.+)$/i, (place) => `${phrase(place)}에서`],
    [/^around (.+)$/i, (place) => `${phrase(place)} 주변에서`],
    [/^inside (.+)$/i, (place) => `${phrase(place)} 내부에서`],
    [/^in time period of (.+?) without using (.+)$/i, (time, item) => `${phrase(time)} 시간대에 ${phrase(item)}를 사용하지 않고`],
    [/^in single raid without using (.+)$/i, (item) => `한 번의 레이드에서 ${phrase(item)}를 사용하지 않고`],
    [/^in (.+?) using (.+)$/i, (place, item) => `${phrase(place)}에서 ${phrase(item)} 사용 중`],
    [/^on (.+?) using (.+)$/i, (place, item) => `${phrase(place)}에서 ${phrase(item)} 사용 중`],
    [/^on (.+?) while wearing (.+)$/i, (place, item) => `${phrase(place)}에서 ${phrase(item)} 착용 중`],
    [/^from more than (.+) away$/i, (distance) => `${phrase(distance)} 이상 거리에서`],
    [/^from less than (.+) away$/i, (distance) => `${phrase(distance)} 이내 거리에서`],
    [/^from over (.+) away$/i, (distance) => `${phrase(distance)} 초과 거리에서`],
    [/^from under (.+) away$/i, (distance) => `${phrase(distance)} 미만 거리에서`],
    [/^in 한 번의 레이드 without killing (.+?)(?: instead)?$/i, (target) => `한 번의 레이드 동안 ${phrase(target)}를 처치하지 않고`],
    [/^in one raid without killing (.+?)(?: instead)?$/i, (target) => `한 번의 레이드 동안 ${phrase(target)}를 처치하지 않고`],
    [/^in single raid$/i, () => "한 번의 레이드에서"],
    [/^in time period of (.+)$/i, (time) => `${phrase(time)} 시간대에`],
    [/^in (.+?) area(?: .*)?$/i, (place) => `${phrase(place)} 구역에서`],
    [/^in (.+)$/i, (place) => `${phrase(place)}에서`],
    [/^on (.+)$/i, (place) => `${phrase(place)}에서`],
    [/^as (.+)$/i, (role) => `${phrase(role)} 역할로`],
    [/^while (.+)$/i, (state) => `${phrase(state)} 상태에서`],
  ];
  for (const [pattern, format] of rules) {
    const match = condition.match(pattern);
    if (match) return format(...match.slice(1));
  }
  return phrase(condition);
}

function actionWithLocation(
  target,
  action,
  counted = false,
  reorderPlace = false,
) {
  const { location, rest } = extractMapLocation(target);
  let objectText = rest;
  let detailLocation = "";
  if (reorderPlace) {
    const placeMatch = rest.match(/^(.*?)\s+(inside|at|in)\s+(.+)$/i);
    if (placeMatch) {
      objectText = placeMatch[1];
      const place = phrase(placeMatch[3]);
      if (placeMatch[2].toLowerCase() === "inside") {
        detailLocation = `${place} 내부에서`;
      } else if (/(?:설치|숨겨두기)/.test(action)) {
        detailLocation = `${place}에`;
      } else {
        detailLocation = `${place}에서`;
      }
    }
  }
  const object = counted
    ? formatCountedItem(objectText)
    : phrase(objectText);
  const outerLocation =
    location && detailLocation ? location.replace(/에서$/, "") : location;
  return joinKorean([outerLocation, detailLocation, object, action]);
}

function formatEliminate(target) {
  const { location, rest } = extractMapLocation(target);
  const { subject, condition } = extractCondition(rest);
  return joinKorean([
    location,
    formatCondition(condition),
    formatEntityCount(subject),
    "처치",
  ]);
}

function formatMark(target, locateFirst = false) {
  const { location, rest } = extractMapLocation(target);
  const markerMatch = rest.match(
    /^(.*?)\s+with\s+(?:(?:an?|the)\s+)?(.+?\bmarker)\s*$/i,
  );
  if (markerMatch) {
    return joinKorean([
      location,
      phrase(markerMatch[1]),
      locateFirst ? "위치를 확인하고" : "",
      `${phrase(markerMatch[2])}로 표시`,
    ]);
  }
  return joinKorean([
    location,
    phrase(rest),
    locateFirst ? "위치를 확인하고 표시" : "표시",
  ]);
}

function formatWin(target) {
  const cleaned = phrase(target);
  const match = cleaned.match(/^(\d+)\s+matches?(.*)$/i);
  if (match) return joinKorean([phrase(match[2]), `경기 ${match[1]}회 승리`]);
  return joinKorean([cleaned, "승리"]);
}

function hasFinalConsonant(text) {
  const hangul = [...text].reverse().find((character) => {
    const code = character.charCodeAt(0);
    return code >= 0xac00 && code <= 0xd7a3;
  });
  if (!hangul) return false;
  return (hangul.charCodeAt(0) - 0xac00) % 28 !== 0;
}

function withAndParticle(text) {
  const cleaned = phrase(text);
  return `${cleaned}${hasFinalConsonant(cleaned) ? "과" : "와"}`;
}

function withSubjectParticle(text) {
  const cleaned = phrase(text);
  return `${cleaned}${hasFinalConsonant(cleaned) ? "이" : "가"}`;
}

function translateObjective(original, fallback = "") {
  if (!original) return phrase(fallback);
  let text = original.trim();
  const pveNote = text.match(
    /^Note: The objective in the PvE mode is to eliminate (.+?)(?: instead)?\.$/i,
  );
  if (pveNote) return `PvE: ${formatEliminate(pveNote[1])}`;
  const optional = text.startsWith("(Optional)");
  text = text.replace(/^\(Optional\)\s*/, "");
  const prefix = optional ? "(선택) " : "";
  const rules = [
    [/^Survive and extract from (.+?) or visit (.+?) (\d+) times$/i, (a, b, count) => `${phrase(a)}에서 생존 탈출하거나 ${phrase(b)} ${count}회 방문`],
    [/^Survive and extract from (.+)$/i, (target) => `${phrase(target)}에서 생존 탈출`],
    [/^Obtain and hand over (.+)$/i, (target) => `${formatCountedItem(target)} 획득 후 제출`],
    [/^Hand over (.+?) to (.+)$/i, (target, trader) => `${formatCountedItem(target)} ${phrase(trader)}에게 제출`],
    [/^Hand over (.+)$/i, (target) => `${formatCountedItem(target)} 제출`],
    [/^Locate and mark (.+)$/i, (target) => formatMark(target, true)],
    [/^Find and mark (.+)$/i, (target) => formatMark(target, false)],
    [/^Locate and obtain (.+)$/i, (target) => actionWithLocation(target, "찾아 획득", true)],
    [/^Locate and (?:inspect|scout|search) (.+)$/i, (target) => actionWithLocation(target, "위치를 확인하고 조사", false, true)],
    [/^Locate and (?:neutralize|eliminate) (.+)$/i, (target) => actionWithLocation(target, "위치를 확인하고 처치", false, true)],
    [/^Survive (.+)$/i, (target) => `${phrase(target)} 생존`],
    [/^Escape (.+)$/i, (target) => `${phrase(target)} 탈출`],
    [/^Extract from (.+?) with (.+)$/i, (location, condition) => `${phrase(location)}에서 ${phrase(condition)} 상태로 탈출`],
    [/^Extract from (.+)$/i, (location) => `${phrase(location)}에서 탈출`],
    [/^Extract through (.+?) on (.+)$/i, (extract, map) => `${phrase(map)}에서 ${phrase(extract)}를 통해 탈출`],
    [/^Eliminate (.+)$/i, (target) => formatEliminate(target)],
    [/^Find (.+?) in raid(?: from (.+))?$/i, (target, category) => joinKorean(["레이드에서", category ? `${phrase(category)} 중` : "", formatCountedItem(target), "찾기"])],
    [/^Find out from (.+?) more about (.+?)\/Ask (.+?) where (.+)$/i, (source, firstSubject, target, secondSubject) => `${phrase(source)}에게 ${phrase(firstSubject)}에 관해 문의하고 ${phrase(target)}에게 ${phrase(secondSubject)} 위치 문의`],
    [/^Find out (.+)$/i, (target) => `${phrase(target)} 파악`],
    [/^Find (.+)$/i, (target) => actionWithLocation(target, "찾기", true)],
    [/^Locate (.+)$/i, (target) => actionWithLocation(target, "위치 확인", false, true)],
    [/^Obtain more information about (.+)$/i, (target) => `${phrase(target)}에 관한 추가 정보 획득`],
    [/^Obtain (.+)$/i, (target) => actionWithLocation(target, "획득", true, true)],
    [/^Collect (.+)$/i, (target) => `${formatCountedItem(target)} 수집`],
    [/^Stash (.+)$/i, (target) => actionWithLocation(target, "숨겨두기", true, true)],
    [/^(?:Install|Place|Set up) (.+)$/i, (target) => actionWithLocation(target, "설치", true, true)],
    [/^Mark (.+)$/i, (target) => formatMark(target, false)],
    [/^Talk to (.+)$/i, (target) => `${withAndParticle(target)} 대화`],
    [/^Ask (.+?) how to (.+)$/i, (target, subject) => `${phrase(target)}에게 ${phrase(subject)} 방법 문의`],
    [/^Ask (.+?) how (.+?) went$/i, (target, subject) => `${phrase(target)}에게 ${phrase(subject)} 경과 문의`],
    [/^Ask (.+?) if (.+)$/i, (target, subject) => `${phrase(target)}에게 ${phrase(subject)} 문의`],
    [/^Ask (.+?) (?:about|for) (.+)$/i, (target, subject) => `${phrase(target)}에게 ${phrase(subject)}에 관해 문의`],
    [/^Tell (.+?) (?:that|what|about) (.+)$/i, (target, subject) => `${phrase(target)}에게 ${phrase(subject)} 보고`],
    [/^Inform (.+?) that (.+)$/i, (target, subject) => `${phrase(target)}에게 ${phrase(subject)} 알리기`],
    [/^Inform (.+?) about (.+)$/i, (target, subject) => `${phrase(target)}에게 ${phrase(subject)} 알리기`],
    [/^Report back to (.+)$/i, (target) => `${phrase(target)}에게 복귀 보고`],
    [/^Report to (.+)$/i, (target) => `${phrase(target)}에게 보고`],
    [/^(?:Ensure|Gain) access to (.+)$/i, (target) => `${phrase(target)} 진입 권한 확보`],
    [/^Access (.+)$/i, (target) => actionWithLocation(target, "진입", false, true)],
    [/^Use the transit from (.+?) to (.+)$/i, (from, to) => `${phrase(from)}에서 ${phrase(to)}로 환승`],
    [/^Reach Loyalty Level (\d+) with (.+)$/i, (level, trader) => `${phrase(trader)} 우호도 레벨 ${level} 달성`],
    [/^Reach (.+?) standing with (.+)$/i, (standing, trader) => `${phrase(trader)} 우호도 ${phrase(standing)} 달성`],
    [/^Keep (?:the )?standing with (.+?) above (.+)$/i, (trader, standing) => `${phrase(trader)} 우호도 ${phrase(standing)} 이상 유지`],
    [/^Reach (.+)$/i, (target) => `${phrase(target)} 달성`],
    [/^Repair (.+)$/i, (target) => actionWithLocation(target, "수리", false, true)],
    [/^Check if (.+?) works (.+)$/i, (target, place) => actionWithLocation(`${target} ${place}`, "작동 여부 확인", false, true)],
    [/^Check if (.+)$/i, (target) => actionWithLocation(target, "여부 확인", false, true)],
    [/^Check (.+)$/i, (target) => actionWithLocation(target, "확인", false, true)],
    [/^(?:Search|Investigate|Inspect|Study|Recon|Scout) (.+)$/i, (target) => actionWithLocation(target, "조사", false, true)],
    [/^Read (.+)$/i, (target) => `${phrase(target)} 읽기`],
    [/^Retrieve (.+)$/i, (target) => `${phrase(target)} 회수`],
    [/^Stay on good terms with (.+)$/i, (target) => `${withAndParticle(target)} 우호 관계 유지`],
    [/^Interrogate (.+)$/i, (target) => `${phrase(target)} 심문`],
    [/^Learn more about (.+)$/i, (target) => `${phrase(target)}에 관한 추가 정보 파악`],
    [/^(?:Figure out|Learn|Determine|Unravel) (.+)$/i, (target) => `${phrase(target)} 파악`],
    [/^Use (.+)$/i, (target) => actionWithLocation(target, "사용", true)],
    [/^Win (.+)$/i, (target) => formatWin(target)],
    [/^Complete (.+)$/i, (target) => `${phrase(target)} 완료`],
    [/^Return to (.+?) and ask about (.+)$/i, (target, subject) => `${phrase(target)}에게 돌아가 ${phrase(subject)}에 관해 문의`],
    [/^Return to (.+)$/i, (target) => `${phrase(target)}에게 복귀`],
    [/^Arrive at (.+)$/i, (target) => `${phrase(target)}에 도착`],
    [/^Wait for (.+)$/i, (target) => `${phrase(target)} 기다리기`],
    [/^Contact (.+)$/i, (target) => `${phrase(target)}와 접촉`],
    [/^(?:Restore|Fix) (.+)$/i, (target) => `${phrase(target)} 복구`],
    [/^Reflash (.+)$/i, (target) => `${phrase(target)} 재설정`],
    [/^Claim (.+)$/i, (target) => `${phrase(target)} 확보`],
    [/^Plant (.+)$/i, (target) => actionWithLocation(target, "설치", true, true)],
    [/^Secure (.+)$/i, (target) => `${phrase(target)} 확보`],
    [/^Burn (.+)$/i, (target) => actionWithLocation(target, "소각", false, true)],
    [/^Board (.+)$/i, (target) => actionWithLocation(target, "탑승")],
    [/^Thaw (.+)$/i, (target) => `${phrase(target)} 해동`],
    [/^Rescue (.+)$/i, (target) => `${phrase(target)} 구출`],
    [/^Analyse (.+)$/i, (target) => `${phrase(target)} 분석`],
    [/^Assist (.+)$/i, (target) => `${phrase(target)} 지원`],
    [/^Earn (.+)$/i, (target) => `${phrase(target)} 획득`],
    [/^Play (.+)$/i, (target) => `${phrase(target)} 플레이`],
    [/^Capture (.+)$/i, (target) => `${phrase(target)} 점령`],
    [/^Keep (.+?) for yourself or hand it over to (.+)$/i, (target, trader) => `${phrase(target)} 직접 보관 또는 ${phrase(trader)}에게 제출`],
    [/^Bring (.+?) to pay for (.+)$/i, (target, purpose) => `${phrase(purpose)} 비용으로 ${formatCountedItem(target)} 가져오기`],
    [/^Bring (.+?) to (.+)$/i, (target, recipient) => `${formatCountedItem(target)} ${phrase(recipient)}에게 전달`],
    [/^Bring (.+?) with (.+)$/i, (target, detail) => `${withSubjectParticle(detail)} 포함된 ${formatCountedItem(target)} 가져오기`],
    [/^Bring (.+)$/i, (target) => `${formatCountedItem(target)} 가져오기`],
    [/^(?:Deliver|Handover) (.+)$/i, (target) => `${formatCountedItem(target)} 전달`],
    [/^Break (.+)$/i, (target) => `${phrase(target)} 파괴`],
    [/^Launch (.+)$/i, (target) => actionWithLocation(target, "발사", true)],
    [/^Swipe (.+)$/i, (target) => `${phrase(target)}에 카드키 사용`],
    [/^Sell (.+)$/i, (target) => `${formatCountedItem(target)} 판매`],
    [/^Modify (.+)$/i, (target) => `${phrase(target)} 개조`],
    [/^Shoot (.+)$/i, (target) => `${phrase(target)} 사격`],
    [/^Visit (.+)$/i, (target) => `${phrase(target)} 방문`],
    [/^(?:Get|Take) (.+)$/i, (target) => `${formatCountedItem(target)} 획득`],
    [/^Unlock (.+)$/i, (target) => `${phrase(target)} 해금`],
    [/^Hide (.+)$/i, (target) => `${phrase(target)} 숨기기`],
    [/^Negotiate (.+)$/i, (target) => `${phrase(target)} 협상`],
    [/^Confirm (.+)$/i, (target) => `${phrase(target)} 확인`],
    [/^Convert (.+)$/i, (target) => `${phrase(target)} 변환`],
    [/^Agree (.+)$/i, (target) => `${phrase(target)} 동의`],
    [/^Integrate (.+)$/i, (target) => `${phrase(target)} 통합`],
    [/^Turn (.+)$/i, (target) => `${formatCountedItem(target)} 건네기`],
    [/^Decrypt (.+)$/i, (target) => `${phrase(target)} 해독`],
    [/^Record (.+)$/i, (target) => `${phrase(target)} 기록`],
    [/^Pass (.+)$/i, (target) => `${phrase(target)} 통과`],
    [/^Drain (.+)$/i, (target) => `${phrase(target)} 배수`],
    [/^Enter (.+)$/i, (target) => `${phrase(target)} 진입`],
    [/^Build (.+)$/i, (target) => `${phrase(target)} 건설`],
    [/^Arrange (.+)$/i, (target) => `${phrase(target)} 마련`],
    [/^Accept (.+)$/i, (target) => `${phrase(target)} 수락`],
    [/^Activate (.+)$/i, (target) => `${phrase(target)} 활성화`],
    [/^Go to (.+)$/i, (target) => `${phrase(target)}로 이동`],
    [/^Leave (.+)$/i, (target) => `${phrase(target)} 떠나기`],
    [/^Do not kill (.+)$/i, (target) => `${phrase(target)} 처치 금지`],
    [/^Do not harm (.+)$/i, (target) => `${phrase(target)} 공격 금지`],
    [/^You must not kill any Scavs on Customs while the task is active$/i, () => "커스텀에서 퀘스트 진행 중 스캐브 처치 금지"],
    [/^Failure condition: Lose (\d+) matches$/i, (count) => `실패 조건: 경기 ${count}회 패배`],
    [/^Don't waste the second chance from (.+)$/i, (target) => `${phrase(target)}이 준 두 번째 기회를 낭비하지 않기`],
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
