import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, "..");
const sourcePath = path.resolve(siteRoot, "..", "data", "tarkov_guide_data.json");
const tarkovDevPath = path.resolve(siteRoot, "..", "data", "tarkov_dev_data.json");
const targetPath = path.join(siteRoot, "public", "quest-data.json");

const source = JSON.parse(await fs.readFile(sourcePath, "utf8"));
const tarkovDev = JSON.parse(await fs.readFile(tarkovDevPath, "utf8"));

const termTranslations = [
  ["amphibian pizza lovers' hideout", "양서류 피자 애호가들의 은신처"],
  ["really scary hole in the wall", "벽에 난 무시무시한 구멍"],
  ["burned girl's sickroom", "화상을 입은 소녀의 병실"],
  ["high rise where one die-hard guy kicked ass", "불굴의 사나이가 활약한 고층 건물"],
  ["computer with a joke for programmers", "프로그래머 농담이 담긴 컴퓨터"],
  ["little chair surrounded by big black chairs", "커다란 검은 의자들에 둘러싸인 작은 의자"],
  ["kindled rest place", "불붙은 휴식 장소"],
  ["ominous welcome sign", "불길한 환영 표지판"],
  ["megagenius scientist's seat", "천재 과학자의 자리"],
  ["place where conscripts did a very important task", "징집병들이 중요한 임무를 수행한 장소"],
  ["two chair riddle", "두 의자 수수께끼 장소"],
  ["every tank driver's first videogame", "모든 전차병의 첫 비디오게임"],
  ["bucket-head villain", "양동이 머리 악당"],
  ["Anvil 3-4 crew member's execution site", "Anvil 3-4 대원의 처형 장소"],
  ["every indie developer's worst nightmare", "모든 인디 개발자의 악몽"],
  ["room where the firefighter burned the books to become happy", "소방관이 행복해지려고 책을 태운 방"],
  ["place where some valve technicians couldn't finish their third project", "밸브 기술자들이 세 번째 작업을 끝내지 못한 장소"],
  ["dangerous Russian chocolate beauty", "위험한 러시아 초콜릿 미녀"],
  ["conspiracy theorist's room", "음모론자의 방"],
  ["where someone thought he'd get transported to the magic school", "누군가 마법 학교로 이동할 거라 믿었던 장소"],
  ["mother of all strategy games", "전략 게임의 원조"],
  ["stairway to the skies", "하늘로 향하는 계단"],
  ["bear who sat into a flaming car", "불타는 차에 앉은 곰"],
  ["upside-down chair", "뒤집힌 의자"],
  ["not-so-lonely bathroom", "외롭지 않은 화장실"],
  ["barbed wire body", "철조망 형상"],
  ["negotiations with smugglers", "밀수꾼들과의 협상"],
  ["status effect", "상태 이상"],
  ["under effect of", "효과가 적용된 상태에서"],
  ["within one match", "한 경기 안에"],
  ["in one match", "한 경기에서"],
  ["as soon as possible", "가능한 한 빨리"],
  ["in a row", "연속으로"],
  ["out of six matches", "여섯 경기 중"],
  ["place in team", "팀 내 순위"],
  ["team", "팀"],
  ["mode", "모드"],
  ["main objective", "주요 목표"],
  ["transit to next location", "다음 지역으로 환승"],
  ["boulder next to RUAF gate", "RUAF 검문소 옆 바위"],
  ["checkpoint with seized cargo", "압수 화물이 있는 검문소"],
  ["special storage module", "특수 저장 모듈"],
  ["way into", "진입로:"],
  ["what is behind", "뒤에 무엇이 있는지:"],
  ["Bogatyr squad", "Bogatyr 분대"],
  ["where Bogatyr squad got ambushed", "Bogatyr 분대가 매복 공격을 당한 장소"],
  ["ambush from Moreman's phone", "Moreman의 휴대전화에 담긴 매복 정보"],
  ["Lightkeeper to prepare documents on The Unheard", "라이트키퍼가 The Unheard 관련 문서를 준비하기를"],
  ["lead on Item 1156", "1156번 물품의 단서"],
  ["transport to icebreaker", "쇄빙선으로 갈 운송편"],
  ["way into icebreaker superstructure", "쇄빙선 상부 구조물 진입로"],
  ["way to upper decks of icebreaker superstructure", "쇄빙선 상부 구조물 상갑판 진입로"],
  ["help with finding second part of code for locked door on level 6", "6층 잠금문 암호의 두 번째 부분을 찾는 일"],
  ["keycard with access to compartment C-1", "C-1 구획 출입 키카드"],
  ["smugglers with their conflict against Rogues", "로그와 대립 중인 밀수꾼들"],
  ["flight recorder in specified spot", "지정 장소의 비행 기록 장치"],
  ["yellow signal flare in front of ULTRA's main entrance", "ULTRA 정문 앞 노란색 신호탄"],
  ["trusted contact to get in touch", "신뢰하는 연락책의 연락"],
  ["military flash drive with compiled data", "종합 자료가 담긴 군용 USB"],
  ["repair kits with full durability", "내구도가 가득 찬 수리 키트"],
  ["Case with dangerous cargo", "위험 화물 케이스"],
  ["armory with confiscated equipment", "압수 장비가 있는 무기고"],
  ["way into fuel depot", "연료 저장소 진입로"],
  ["water in pumping station", "펌프 시설의 물"],
  ["service passage inside seaport building", "항구 건물 내부 작업 통로"],
  ["exit leading to Terminal loading zone", "터미널 적재 구역으로 이어지는 출구"],
  ["exit leading to pier", "부두로 이어지는 출구"],
  ["evacuation area at pier", "부두의 대피 구역"],
  ["how to restore power to pumping station", "펌프 시설 전력 복구 방법"],
  ["as much information as possible about plans of The Unheard", "The Unheard의 계획에 관한 정보를 최대한 많이"],
  ["data storage device", "자료 저장 장치"],
  ["role of Blue Ice catalyst", "Blue Ice 촉매의 역할"],
  ["how The Unheard are connected to Tarkov", "The Unheard와 타르코프의 연관성"],
  ["people leaving strange symbols in Tarkov", "타르코프에 기묘한 표식을 남기는 사람들"],
  ["place connected to Eye of World", "Eye of World와 연결된 장소"],
  ["place marked with Eye of World", "Eye of World 표식이 있는 장소"],
  ["house marked with Eye of World", "Eye of World 표식이 있는 집"],
  ["key mentioned in victim's note", "피해자의 기록에 언급된 열쇠"],
  ["area around Sordi communications tower", "Sordi 통신탑 주변"],
  ["cooling system in server room", "서버실 냉각 시스템"],
  ["way to disconnect station from external agents", "외부 시스템에서 시설을 분리하는 방법"],
  ["station power is turned on", "시설 전력이 켜졌는지"],
  ["ARRS station specifications", "ARRS 시설 사양서"],
  ["army truck near the industrial zone in the northern part of the water treatment plant", "정수 처리장 북쪽 산업 구역 인근의 군용 트럭"],
  ["yellow bulldozer in the south-eastern part of the water treatment plant", "정수 처리장 남동쪽의 노란 불도저"],
  ["yellow bus on the southern bridge approaching the water treatment plant", "정수 처리장으로 향하는 남쪽 다리 위 노란 버스"],
  ["police truck in the western part of the water treatment plant", "정수 처리장 서쪽의 경찰 트럭"],
  ["automation room leading to engine room", "기관실로 이어지는 자동화실"],
  ["automation room under engine room", "기관실 아래 자동화실"],
  ["automation room near storage room", "창고 인근 자동화실"],
  ["central control station room", "중앙 제어실"],
  ["parking lot of TerraGroup complex", "TerraGroup 단지 주차장"],
  ["lab scientist in TerraGroup complex", "TerraGroup 단지의 연구소 과학자"],
  ["lab scientist's office", "연구소 과학자 사무실"],
  ["nuclear power unit control log", "원자로 제어 기록"],
  ["trophy from The Wedge", "The Wedge에게서 확보한 전리품"],
  ["members of The Wedge's squad", "The Wedge 분대원"],
  ["Radio transmitter body", "무선 송신기 본체"],
  ["quarantine zone", "격리 구역"],
  ["water treatment plant", "정수 처리장"],
  ["industrial zone", "산업 구역"],
  ["southern bridge", "남쪽 다리"],
  ["yellow bulldozer", "노란 불도저"],
  ["yellow bus", "노란 버스"],
  ["police truck", "경찰 트럭"],
  ["army truck", "군용 트럭"],
  ["automation room", "자동화실"],
  ["engine room", "기관실"],
  ["storage room", "창고"],
  ["central control station", "중앙 제어실"],
  ["parking lot", "주차장"],
  ["TerraGroup complex", "TerraGroup 단지"],
  ["USEC group", "USEC 대원들"],
  ["original intelligence", "원본 정보"],
  ["forged intelligence", "위조 정보"],
  ["repair station", "정비소"],
  ["testing area", "시험 구역"],
  ["mountain area", "산악 구역"],
  ["cargo area", "화물 구역"],
  ["heavily mined area", "중지뢰 구역"],
  ["living quarters", "생활 구역"],
  ["industrial plant", "산업 시설"],
  ["main exit", "주 출구"],
  ["control room", "제어실"],
  ["hazard dome", "위험물 돔"],
  ["passage leading to", "이어지는 통로:"],
  ["intersection of Mira Ave and overpass", "미라 애비뉴와 고가도로 교차로"],
  ["area around Rodina cinema", "로디나 극장 주변"],
  ["sandbags next to LAV III above storage warehouse", "보급 창고 위 LAV III 옆 모래주머니"],
  ["bunker under mountain", "산 아래 벙커"],
  ["food storage area", "식량 창고 구역"],
  ["section of cliff path", "절벽길 구간"],
  ["RPG ammo crate", "RPG 탄약 상자"],
  ["smugglers' base", "밀수꾼 기지"],
  ["train station warehouse", "기차역 창고"],
  ["electromechanical warehouse", "전기기계 창고"],
  ["cargo crate on roof of military hospital", "군 병원 옥상의 화물 상자"],
  ["culinary secrets at Beluga restaurant", "Beluga 레스토랑의 요리 비법"],
  ["secret ingredient at TerraGroup office", "TerraGroup 사무실의 비밀 재료"],
  ["Concordia residential complex parking lot", "Concordia 주거 단지 주차장"],
  ["data on vehicle movement", "차량 이동 자료"],
  ["hard drive at old house", "낡은 집의 하드 드라이브"],
  ["ritual spot on Chekannaya st.", "Chekannaya 거리의 의식 장소"],
  ["group of ATMs", "ATM 무리"],
  ["pharmacy on Primorsky Ave", "Primorsky 애비뉴의 약국"],
  ["Cardinal apartment complex", "Cardinal 아파트 단지"],
  ["heat exchanger", "열교환기"],
  ["reactor mixer", "원자로 혼합기"],
  ["customized tool set at garage complex", "차고 단지의 맞춤형 공구 세트"],
  ["precision tools package in laboratory", "실험실의 정밀 공구 꾸러미"],
  ["laboratory storage room", "실험실 창고"],
  ["way inside Knossos LLC facility", "Knossos LLC 시설 내부로 들어가는 길"],
  ["lab area with prototype weapon", "시제품 무기가 있는 연구 구역"],
  ["weather station", "기상 관측소"],
  ["cause of signal jamming", "신호 방해의 원인"],
  ["chemical container at TerraGroup warehouse", "TerraGroup 창고의 화학 약품 용기"],
  ["special storage module inside Labyrinth", "라비린스 내부의 특수 저장 모듈"],
  ["assembly workshop inside Labyrinth", "라비린스 내부 조립 작업실"],
  ["special place inside Labyrinth", "라비린스 내부 특수 지점"],
  ["special TerraGroup cargo", "TerraGroup 특수 화물"],
  ["delivery crew's shipment notes", "배송팀의 운송 기록"],
  ["package from depot", "보급소에서 확보한 꾸러미"],
  ["package with RPG ammo", "RPG 탄약 꾸러미"],
  ["electronic jammer", "전자 전파 방해기"],
  ["signal jamming", "신호 방해"],
  ["yellow signal flare", "노란색 신호탄"],
  ["red signal flare", "빨간색 신호탄"],
  ["old gas station", "구 주유소"],
  ["new gas station", "신 주유소"],
  ["gas station storage room key", "주유소 창고 열쇠"],
  ["first pharmacy", "첫 번째 약국"],
  ["second pharmacy", "두 번째 약국"],
  ["third pharmacy", "세 번째 약국"],
  ["first crane", "첫 번째 크레인"],
  ["second crane", "두 번째 크레인"],
  ["third crane", "세 번째 크레인"],
  ["first heat exchanger", "첫 번째 열교환기"],
  ["second heat exchanger", "두 번째 열교환기"],
  ["third heat exchanger", "세 번째 열교환기"],
  ["first reactor mixer", "첫 번째 원자로 혼합기"],
  ["second reactor mixer", "두 번째 원자로 혼합기"],
  ["third reactor mixer", "세 번째 원자로 혼합기"],
  ["first forklift", "첫 번째 지게차"],
  ["second forklift", "두 번째 지게차"],
  ["third forklift", "세 번째 지게차"],
  ["fourth forklift", "네 번째 지게차"],
  ["fifth forklift", "다섯 번째 지게차"],
  ["sixth forklift", "여섯 번째 지게차"],
  ["seventh forklift", "일곱 번째 지게차"],
  ["first weather station", "첫 번째 기상 관측소"],
  ["second weather station", "두 번째 기상 관측소"],
  ["third weather station", "세 번째 기상 관측소"],
  ["fourth weather station", "네 번째 기상 관측소"],
  ["fifth weather station", "다섯 번째 기상 관측소"],
  ["first special place", "첫 번째 특수 지점"],
  ["second special place", "두 번째 특수 지점"],
  ["third special place", "세 번째 특수 지점"],
  ["first special TerraGroup cargo", "첫 번째 TerraGroup 특수 화물"],
  ["second special TerraGroup cargo", "두 번째 TerraGroup 특수 화물"],
  ["third special TerraGroup cargo", "세 번째 TerraGroup 특수 화물"],
  ["fourth special TerraGroup cargo", "네 번째 TerraGroup 특수 화물"],
  ["fifth special TerraGroup cargo", "다섯 번째 TerraGroup 특수 화물"],
  ["sixth special TerraGroup cargo", "여섯 번째 TerraGroup 특수 화물"],
  ["seventh special TerraGroup cargo", "일곱 번째 TerraGroup 특수 화물"],
  ["first section", "첫 번째 구간"],
  ["second section", "두 번째 구간"],
  ["third section", "세 번째 구간"],
  ["fourth section", "네 번째 구간"],
  ["first ATM", "첫 번째 ATM"],
  ["second ATM", "두 번째 ATM"],
  ["third ATM", "세 번째 ATM"],
  ["fourth ATM", "네 번째 ATM"],
  ["first group", "첫 번째 무리"],
  ["second group", "두 번째 무리"],
  ["third group", "세 번째 무리"],
  ["fourth group", "네 번째 무리"],
  ["fifth group", "다섯 번째 무리"],
  ["found information", "확보한 정보"],
  ["found data", "확보한 자료"],
  ["found info", "확보한 정보"],
  ["found cargo", "확보한 화물"],
  ["found items", "확보한 물품"],
  ["found item", "확보한 물품"],
  ["information", "정보"],
  ["category", "분류"],
  ["objective score", "목표 점수"],
  ["objectives", "목표 지점"],
  ["objective", "목표 지점"],
  ["matches", "경기"],
  ["match", "경기"],
  ["rounds", "라운드"],
  ["round", "라운드"],
  ["first kill", "첫 처치"],
  ["first", "첫 번째"],
  ["second", "두 번째"],
  ["third", "세 번째"],
  ["fourth", "네 번째"],
  ["fifth", "다섯 번째"],
  ["sixth", "여섯 번째"],
  ["seventh", "일곱 번째"],
  ["light bleeding", "경미한 출혈"],
  ["heavy bleeding", "심한 출혈"],
  ["painkiller", "진통제"],
  ["stimulant", "자극제"],
  ["squad", "분대"],
  ["crew members", "선원"],
  ["crew member", "선원"],
  ["signal flare", "신호탄"],
  ["signal", "신호"],
  ["body", "본체"],
  ["phone", "휴대전화"],
  ["notes", "기록"],
  ["belongings", "소지품"],
  ["cargo", "화물"],
  ["data", "자료"],
  ["info", "정보"],
  ["area", "구역"],
  ["zone", "구역"],
  ["station", "시설"],
  ["plant", "시설"],
  ["bridge", "다리"],
  ["vehicle", "차량"],
  ["truck", "트럭"],
  ["bus", "버스"],
  ["door", "문"],
  ["roof", "옥상"],
  ["floor", "층"],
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
  const translated = translateTerms(text);
  const placeRules = [
    [/^(.+?)\s+on roof of\s+(.+)$/i, (item, place) => `${phrase(place)} 옥상의 ${phrase(item)}`],
    [/^(.+?)\s+inside\s+(.+)$/i, (item, place) => `${phrase(place)} 내부의 ${phrase(item)}`],
    [/^(.+?)\s+under\s+(.+)$/i, (item, place) => `${phrase(place)} 아래의 ${phrase(item)}`],
    [/^(.+?)\s+near\s+(.+)$/i, (item, place) => `${phrase(place)} 인근의 ${phrase(item)}`],
    [/^(.+?)\s+at\s+(.+)$/i, (item, place) => `${phrase(place)}에서 ${phrase(item)}`],
    [/^(.+?)\s+on\s+(.+)$/i, (item, place) => `${phrase(place)}의 ${phrase(item)}`],
    [/^(.+?)\s+from\s+(.+)$/i, (item, place) => `${phrase(place)}에서 확보한 ${phrase(item)}`],
    [/^(.+?)\s+of\s+(.+)$/i, (item, owner) => `${phrase(owner)}의 ${phrase(item)}`],
  ];
  for (const [pattern, format] of placeRules) {
    const match = translated.match(pattern);
    if (match) return joinKorean([format(...match.slice(1))]);
  }

  return translated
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
    .replace(/\bthrough\b/gi, "통해")
    .replace(/\binside\b/gi, "내부")
    .replace(/\bwithin\b/gi, "이내")
    .replace(/\baround\b/gi, "주변")
    .replace(/\babove\b/gi, "위")
    .replace(/\bbelow\b/gi, "아래")
    .replace(/\bbehind\b/gi, "뒤")
    .replace(/\bleading to\b/gi, "이어지는")
    .replace(/\bclaiming\b/gi, "기록하며")
    .replace(/\bsuffering from\b/gi, "증상이 있는 상태에서")
    .replace(/\bunder effect of\b/gi, "효과가 적용된 상태에서")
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

const polishedObjectiveOverrides = new Map([
  ["original의 place에 BMP-2 아래의 위조 정보 숨겨두기", "원본 정보가 있던 장소의 BMP-2 아래에 위조 정보 숨겨두기"],
  ["타르코프 시내 (또는 transit to next 해당 지역)에서 생존 탈출", "타르코프 시내에서 생존 탈출하거나 다음 지역으로 환승"],
  ["over 40 meters away 사용 중 M700 sniper rifle 지정 조준경을 장착하고에서 확보한 Shturman 헤드샷으로 위치를 확인하고 처치", "40m 초과 거리에서 지정 조준경을 장착한 M700 sniper rifle로 Shturman 헤드샷 처치"],
  ["5 보스 (제외: The Goons, The Wedge 및 Partisan) 사용 중 Goons Edition tactical rig 위치를 확인하고 처치", "Goons Edition tactical rig를 착용하고 The Goons·The Wedge·Partisan을 제외한 보스 5명 처치"],
  ["The Unheard의 protocol에서 Blue Ice 촉매의 역할 조사", "The Unheard 작전 규정에서 Blue Ice 촉매의 역할 조사"],
  ["The Unheard의 protocol에 관한 추가 정보 파악", "The Unheard 작전 규정에 관한 추가 정보 파악"],
  ["경기 in Last Hero 또는 CheckPoint 모드 플레이", "Last Hero 또는 CheckPoint 모드에서 경기 플레이"],
  ["3 경기 착용 중 Hexgrid armor in CheckPoint 모드 승리", "CheckPoint 모드에서 Hexgrid armor를 착용하고 경기 3회 승리"],
  ["T-5000M 또는 RPDN in BlastGang 또는 TeamFight 모드 사용 중 적 30명 처치", "BlastGang 또는 TeamFight 모드에서 T-5000M 또는 RPDN을 사용해 적 30명 처치"],
  ["beret in CheckPoint 모드 착용 중 적 50명 처치", "CheckPoint 모드에서 beret을 착용하고 적 50명 처치"],
  ["Match MVP 처치 후 5 또는 more 적 with AK-12 획득", "AK-12로 Match MVP를 처치한 뒤 적 5명 이상 처치"],
  ["라운드 사망하지 않고 in TeamFight, BlastGang 또는 ShootOut 모드 승리", "TeamFight, BlastGang 또는 ShootOut 모드에서 사망하지 않고 라운드 승리"],
  ["1,500 목표 점수 in CheckPoint 모드 획득", "CheckPoint 모드에서 목표 점수 1,500점 획득"],
  ["목표 지점 5회 in CheckPoint 모드 점령", "CheckPoint 모드에서 목표 지점 5회 점령"],
  ["Enforcer 또는 Assault in CheckPoint 모드 역할로 적 10명 처치", "CheckPoint 모드에서 Enforcer 또는 Assault 역할로 적 10명 처치"],
  ["경기 in CheckPoint 모드 승리", "CheckPoint 모드에서 경기 승리"],
  ["2 라운드 in TeamFight, BlastGang 또는 ShootOut 모드 승리", "TeamFight, BlastGang 또는 ShootOut 모드에서 라운드 2회 승리"],
  ["최소 5th place in Last Hero 모드 확보", "Last Hero 모드에서 최소 5위 달성"],
  ["12 목표 지점 한 경기 안에 in CheckPoint 모드 점령", "CheckPoint 모드 한 경기에서 목표 지점 12회 점령"],
  ["라운드 as Assault in BlastGang 또는 TeamFight 모드 승리", "BlastGang 또는 TeamFight 모드에서 Assault 역할로 라운드 승리"],
  ["라운드 as Enforcer in BlastGang 또는 TeamFight 모드 승리", "BlastGang 또는 TeamFight 모드에서 Enforcer 역할로 라운드 승리"],
  ["라운드 as Scout in BlastGang 또는 TeamFight 모드 승리", "BlastGang 또는 TeamFight 모드에서 Scout 역할로 라운드 승리"],
  ["라운드 as Marksman in BlastGang 또는 TeamFight 모드 승리", "BlastGang 또는 TeamFight 모드에서 Marksman 역할로 라운드 승리"],
  ["라운드 5회 in BlastGang 또는 TeamFight 모드의 첫 처치 획득", "BlastGang 또는 TeamFight 모드에서 라운드 첫 처치 5회 달성"],
  ["least 4th place in 팀 in BlastGang 또는 TeamFight 모드에서 경기 기록하며 승리", "BlastGang 또는 TeamFight 모드에서 팀 내 최소 4위를 기록하며 경기 승리"],
  ["Round MVP in BlastGang 또는 TeamFight 모드 획득", "BlastGang 또는 TeamFight 모드에서 Round MVP 획득"],
  ["경기 in CheckPoint 또는 Last Hero 모드 in 아레나 플레이", "아레나의 CheckPoint 또는 Last Hero 모드에서 경기 플레이"],
  ["경기 in CheckPoint 또는 LastHero 모드 in 아레나 승리", "아레나의 CheckPoint 또는 LastHero 모드에서 경기 승리"],
  ["경기 in TeamFight, BlastGang, 또는 CheckPoint 모드 in 아레나 승리", "아레나의 TeamFight, BlastGang 또는 CheckPoint 모드에서 경기 승리"],
  ["least 3rd place in TeamFight, BlastGang, 또는 CheckPoint 모드 in 아레나에서 2 경기 while 기록하며 승리", "아레나의 TeamFight, BlastGang 또는 CheckPoint 모드에서 최소 3위를 기록하며 경기 2회 승리"],
  ["three 여섯 경기 중 in TeamFight, BlastGang 또는 CheckPoint 모드 in 아레나 승리", "아레나의 TeamFight, BlastGang 또는 CheckPoint 모드에서 여섯 경기 중 세 경기 승리"],
  ["least 2nd place in 팀 in TeamFight, BlastGang, 또는 CheckPoint 모드 in 아레나에서 경기 기록하며 승리", "아레나의 TeamFight, BlastGang 또는 CheckPoint 모드에서 팀 내 최소 2위를 기록하며 경기 승리"],
  ["2 경기 연속으로 in TeamFight, BlastGang 또는 CheckPoint 모드 in 아레나 승리", "아레나의 TeamFight, BlastGang 또는 CheckPoint 모드에서 경기 2회 연속 승리"],
  ["where Bogatyr 분대 got ambushed 파악", "Bogatyr 분대가 매복 공격을 당한 장소 파악"],
  ["The Unheard의 라이트키퍼 to prepare 문서 기다리기", "라이트키퍼가 The Unheard 관련 문서를 준비하기를 기다리기"],
  ["서버실 in Lab에 해킹 장치 설치", "연구소 서버실에 해킹 장치 설치"],
  ["메카닉에게 you found transport to icebreaker 보고", "쇄빙선으로 갈 운송편을 찾았다고 메카닉에게 보고"],
  ["메카닉에게 레벨 6의 code for locked 문의 help with finding 두 번째 part에 관해 문의", "6층 잠금문 암호의 두 번째 부분을 찾는 일을 메카닉에게 문의"],
  ["smugglers with their conflict against 로그 지원", "로그와 대립 중인 밀수꾼들 지원"],
  ["flight 녹음기 in specified spot 떠나기", "비행 기록 장치를 지정 장소에 두기"],
  ["(선택) 필요한 amount in RUB: 300,000,000 수집", "(선택) 300,000,000루블 마련"],
  ["(선택) 필요한 amount in RUB: 500,000,000 수집", "(선택) 500,000,000루블 마련"],
  ["all 프라퍼의 tasks in time 완료", "제한 시간 안에 프라퍼의 모든 임무 완료"],
  ["with Mr. Kerman 협상", "Mr. Kerman과 협상"],
  ["with Mr. Kerman that all 증거 has been delivered 확인", "모든 증거를 전달했음을 Mr. Kerman과 확인"],
  ["4.0 reputation with 펜스 달성", "펜스 우호도 4.0 달성"],
  ["(선택) 필요한 amount in USD: 1,000,000 수집", "(선택) 1,000,000달러 마련"],
  ["from Tarkov 탈출", "타르코프 탈출"],
  ["(선택) armory with confiscated 장비 위치 확인", "(선택) 압수 장비가 있는 무기고 위치 확인"],
  ["(선택) water in pumping 시설 배수", "(선택) 펌프 시설의 물 배수"],
  ["The Unheard의 as much 정보 as possible about plans 찾기", "The Unheard의 계획에 관한 정보를 최대한 많이 찾기"],
  ["및 read book that cultists planted with Igor 획득", "컬티스트가 Igor와 함께 남긴 책을 획득하고 읽기"],
  ["on cooling system in 서버실 건네기", "서버실 냉각 시스템 가동"],
  ["external agents에서 확보한 way to disconnect 시설 찾기", "시설을 외부 시스템에서 분리하는 방법 찾기"],
  ["flash drive with 자료 메카닉에게 제출", "자료가 담긴 USB를 메카닉에게 제출"],
]);

function polishObjective(text) {
  let cleaned = polishedObjectiveOverrides.get(text) || text;
  cleaned = cleaned
    .replace(/^(\(선택\)\s*)?(.+?)에서 (.+?) \(In 한 번의 레이드\)로 환승$/i, (_, optional = "", from, to) => `${optional}한 번의 레이드 동안 ${from}에서 ${to}로 환승`)
    .replace(/^(\(선택\)\s*)?(.+?)에서 (.+?) \(In 한 번의 레이드\)(.*)$/i, (_, optional = "", map, target, ending) => `${optional}${map}에서 한 번의 레이드 동안 ${target}${ending}`)
    .replace(/\s*\(In 한 번의 레이드\)/gi, " 한 번의 레이드에서")
    .replace(/^(\d+)\s+The Wedge 분대원/, "The Wedge 분대원 $1명")
    .replace(/The Wedge에게서 확보한 전리품 확보/g, "The Wedge 전리품 획득")
    .replace(/BTR 운전수에게 돌아가 negotiations with smugglers에 관해 문의/g, "BTR 운전수에게 돌아가 밀수꾼들과의 협상에 관해 문의")
    .replace(/through\s+([^에서]+)에서/gi, "$1를 통해")
    .replace(/(\S+)\s+with Toolset/g, "Toolset으로 $1")
    .replace(/\bway\b/gi, "경로")
    .replace(/\bwhere\b/gi, "장소:")
    .replace(/\bwith headshot\b/gi, "헤드샷으로")
    .replace(/\bfrom over (\d+) meters away\b/gi, "$1m 초과 거리에서")
    .replace(/\bfrom under (\d+) meters away\b/gi, "$1m 미만 거리에서")
    .replace(/\bfrom less than (\d+) meters away\b/gi, "$1m 이내 거리에서")
    .replace(/\bwith specified scope\b/gi, "지정 조준경을 장착하고")
    .replace(/\bwith night 또는 thermal scope\b/gi, "야간 또는 열화상 조준경을 장착하고")
    .replace(/\bwith prototype 무기\b/gi, "시제품 무기가 있는")
    .replace(/\bexcluding\b/gi, "제외:")
    .replace(/\bin\b/gi, "에서")
    .replace(/\bon\b/gi, "에")
    .replace(/\bwith\b/gi, "포함")
    .replace(/\bas\b/gi, "역할로")
    .replace(/\bwhile\b/gi, "")
    .replace(/\bleast\b/gi, "최소")
    .replace(/\s+/g, " ")
    .trim();
  return polishedObjectiveOverrides.get(cleaned) || cleaned;
}

const referenceMapNames = [
  [/세관(?:\(Customs\))?/g, "커스텀"],
  [/삼림(?:\(Woods\))?/g, "우드"],
  [/해안선(?:\(Shoreline\))?/g, "쇼어라인"],
  [/공장(?:\(Factory\))?/g, "팩토리"],
  [/나들목(?:\(Interchange\))?/g, "인터체인지"],
  [/리저브(?:\(Reserve\))?/g, "리저브"],
  [/등대(?:\(Lighthouse\))?/g, "라이트하우스"],
  [/그라운드 제로\(Ground Zero\)/g, "그라운드 제로"],
  [/타르코프 시내\(Streets of Tarkov\)/g, "타르코프 시내"],
  [/연구소\(The Lab\)/g, "연구소"],
];

function cleanReferenceKorean(text) {
  let cleaned = text || "";
  for (const [pattern, replacement] of referenceMapNames) {
    cleaned = cleaned.replace(pattern, replacement);
  }
  return translateTerms(cleaned)
    .replace(/\[([^\]]+)\]/g, "$1")
    .replace(/\bKill\b/gi, "처치")
    .replace(/\bHand over\b/gi, "제출")
    .replace(/\bFind\b/gi, "찾기")
    .replace(/\bLocate\b/gi, "위치 확인")
    .replace(/구해서 건네주기$/g, "획득 후 제출")
    .replace(/찾아서 건네주기$/g, "찾아 제출")
    .replace(/건네주기$/g, "제출")
    .replace(/사살하기$/g, "처치")
    .replace(/처치하기$/g, "처치")
    .replace(/획득하기$/g, "획득")
    .replace(/찾아내기$/g, "찾기")
    .replace(/찾기$/g, "찾기")
    .replace(/방문하기$/g, "방문")
    .replace(/조사하기$/g, "조사")
    .replace(/표시하기$/g, "표시")
    .replace(/설치하기$/g, "설치")
    .replace(/사용하기$/g, "사용")
    .replace(/생존하고 탈출하기$/g, "생존 탈출")
    .replace(/탈출하기$/g, "탈출")
    .replace(/\s+/g, " ")
    .trim();
}

function translationNoiseScore(text) {
  const grammarWords =
    text.match(
      /\b(?:the|a|an|of|from|to|for|in|on|at|with|without|while|where|what|how|which|and|or|inside|outside|under|above|near|around|between|before|after|during|into|through|more|about|found|first|second|third|fourth|any|all|other|unknown)\b/gi,
    )?.length ?? 0;
  const lowerCaseWords =
    text
      .match(/\b[A-Za-z][A-Za-z'-]{2,}\b/g)
      ?.filter((word) => word !== word.toUpperCase()).length ?? 0;
  return grammarWords * 3 + lowerCaseWords;
}

function chooseObjectiveText(currentText, referenceObjective) {
  const referenceText = cleanReferenceKorean(referenceObjective?.descriptionKo);
  if (!referenceText) return currentText;
  return translationNoiseScore(referenceText) < translationNoiseScore(currentText)
    ? referenceText
    : currentText;
}

function referenceTaskFor(id) {
  return tarkovDev.tasks[id] || null;
}

function objectiveReferenceData(referenceObjective) {
  if (!referenceObjective) {
    return { itemOptions: [], itemOptionCount: 0, mapHints: [] };
  }
  const itemOptions = referenceObjective.itemIds
    .map((itemId) => tarkovDev.items[itemId])
    .filter(Boolean);
  if (referenceObjective.questItemId) {
    const questItem = tarkovDev.questItems[referenceObjective.questItemId];
    if (questItem) itemOptions.unshift(questItem);
  }

  const mapHints = referenceObjective.mapIds
    .map((mapId) => {
      const map = tarkovDev.maps[mapId];
      if (!map) return null;
      const zone = referenceObjective.zones.find((entry) => entry.mapId === mapId);
      const query = zone?.id || referenceObjective.id;
      return {
        name: phrase(map.nameKo),
        image: map.image,
        position: zone?.position || null,
        label: zone?.nameKo || "",
        link: `${map.link}?q=${encodeURIComponent(query)}`,
      };
    })
    .filter(Boolean)
    .filter(
      (map, index, maps) =>
        maps.findIndex((candidate) => candidate.name === map.name) === index,
    );

  return {
    itemOptions: itemOptions.slice(0, 6),
    itemOptionCount: itemOptions.length,
    mapHints,
  };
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
  .map((quest) => {
    const referenceTask = referenceTaskFor(quest.id);
    const objectiveDetails = (quest.objectives_en || []).map(
      (objective, index) => {
        const referenceObjective = referenceTask?.objectives[index];
        const currentText = translateObjective(
          objective,
          quest.objectives[index],
        );
        return {
          text: polishObjective(
            chooseObjectiveText(currentText, referenceObjective),
          ),
          type: referenceObjective?.type || "",
          count: referenceObjective?.count || null,
          foundInRaid: referenceObjective?.foundInRaid || false,
          ...objectiveReferenceData(referenceObjective),
        };
      },
    );
    const referenceTitle =
      referenceTask?.nameKo && /[가-힣]/.test(referenceTask.nameKo)
        ? cleanReferenceKorean(referenceTask.nameKo)
        : "";
    return {
      id: quest.id,
      title: quest.title_en,
      titleKo: translatedQuestTitle(quest) || referenceTitle,
      trader: quest.trader_en,
      traderKo: quest.trader_ko,
      maps: quest.locations_ko.map((location) => phrase(location)),
      level: quest.level || null,
      effectiveLevel: effectiveLevel.get(quest.title_en) || 999,
      previous: quest.previous,
      next: quest.leads_to,
      kappa: quest.kappa,
      pve: quest.pve,
      objectives: objectiveDetails.map((objective) => objective.text),
      objectiveDetails,
      rewards: quest.rewards.filter((reward) => reward.includes("해금")).slice(0, 3),
      source: referenceTask?.source || quest.source,
      wikiSource: quest.source,
      reference: referenceTask ? "tarkov.dev PvE" : "공식 Wiki",
      type:
        quest.trader_en === "Ref"
          ? "Arena 연동"
          : quest.trader_en === "Lightkeeper"
            ? "Lightkeeper"
            : "일반 상인",
    };
  })
  .sort(
    (a, b) =>
      a.effectiveLevel - b.effectiveLevel ||
      (traderPriority.get(a.trader) || 99) - (traderPriority.get(b.trader) || 99) ||
      a.title.localeCompare(b.title),
  )
  .map((quest, index) => ({ ...quest, order: index + 1 }));

const stories = source.stories.map((story, index) => {
  const referenceTask = referenceTaskFor(story.id);
  const objectiveDetails = (story.objectives_en || []).map(
    (objective, objectiveIndex) => {
      const referenceObjective = referenceTask?.objectives[objectiveIndex];
      const currentText = translateObjective(
        objective,
        story.objectives[objectiveIndex],
      );
      return {
        text: polishObjective(
          chooseObjectiveText(currentText, referenceObjective),
        ),
        type: referenceObjective?.type || "",
        count: referenceObjective?.count || null,
        foundInRaid: referenceObjective?.foundInRaid || false,
        ...objectiveReferenceData(referenceObjective),
      };
    },
  );
  return {
    id: story.id,
    order: index + 1,
    title: story.title_en,
    titleKo: story.title_ko,
    maps: story.locations_ko.map((location) => phrase(location)),
    requirements:
      storyRequirementOverrides.get(story.id) ||
      story.requirements.map((requirement) => translateObjective("", requirement)),
    objectives: objectiveDetails.map((objective) => objective.text),
    objectiveDetails,
    previous: story.previous,
    next: story.leads_to,
    source: referenceTask?.source || story.source,
    wikiSource: story.source,
    reference: referenceTask ? "tarkov.dev PvE" : "공식 Wiki",
  };
});

const itemObjectiveIndex = new Map();
const items = source.item_rows.map((item, index) => {
  const quest = byTitle.get(item.quest);
  const referenceTask = quest ? referenceTaskFor(quest.id) : null;
  const referenceObjectives = referenceTask?.objectives || [];
  const ordinal = itemObjectiveIndex.get(item.quest) || 0;
  const referenceObjective = referenceObjectives[ordinal] || null;
  itemObjectiveIndex.set(item.quest, ordinal + 1);
  const visual = objectiveReferenceData(referenceObjective);
  return {
    id: `${item.quest}-${index}`,
    quest: item.quest,
    trader: item.trader,
    level: item.level || null,
    requirement: polishObjective(
      chooseObjectiveText(
        translateObjective(item.requirement_en, item.requirement_ko),
        referenceObjective,
      ),
    ),
    fir: item.fir,
    amount: item.amount_hint,
    maps: phrase(item.maps),
    source: referenceTask?.source || item.source,
    itemOptions: visual.itemOptions.slice(0, 4),
    itemOptionCount: visual.itemOptionCount,
  };
});

const payload = {
  meta: {
    version: source.meta.version,
    asOf: source.meta.as_of,
    questCount: quests.length,
    storyCount: stories.length,
    itemCount: items.length,
    tarkovDevFetchedAt: tarkovDev.fetchedAt,
  },
  quests,
  stories,
  items,
};

await fs.writeFile(targetPath, JSON.stringify(payload), "utf8");
console.log(`Prepared ${quests.length} quests, ${stories.length} chapters, ${items.length} item rows.`);
