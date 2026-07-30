# 타르코프 PvE 1.0 작전판

Escape from Tarkov 정식 버전 PvE 진행을 처음부터 엔드게임까지 관리하는
한국어 웹 공략집입니다.

[운영 사이트 열기](https://furss123.github.io/tarkov-pve-operations/)

## 주요 기능

- 550개 퀘스트 검색 및 상인·맵·상태·Kappa 필터
- 10개 Story Chapter 진행 순서
- 맵별 퀘스트 묶음과 수집 아이템 체크리스트
- 브라우저 로컬 저장소 기반 진행 상황 저장
- 모바일과 데스크톱에 대응하는 반응형 UI
- `main` 브랜치 갱신 시 GitHub Pages 자동 배포

## 로컬 실행

Node.js 22.13 이상이 필요합니다.

```bash
npm install
npm run dev
```

프로덕션 빌드는 다음 명령으로 확인할 수 있습니다.

```bash
npm run build
npm test
```

퀘스트 원본 데이터를 갱신한 뒤 웹용 데이터를 다시 만들려면 저장소 상위 폴더의
`data/tarkov_guide_data.json`을 준비하고 다음 명령을 실행합니다.

```bash
node scripts/prepare-data.mjs
```

게임 패치에 따라 요구 조건과 보상은 변경될 수 있으므로, 중요한 출격 전에는
사이트에 연결된 공식 Tarkov Wiki 문서를 함께 확인하세요.
