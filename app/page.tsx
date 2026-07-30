"use client";

import { useEffect, useMemo, useState } from "react";

type ProgressState = "active" | "done";
type View = "dashboard" | "quests" | "stories" | "maps" | "items";

type Quest = {
  id: string;
  order: number;
  title: string;
  titleKo: string;
  trader: string;
  traderKo: string;
  maps: string[];
  level: number | null;
  effectiveLevel: number;
  previous: string[];
  next: string[];
  kappa: boolean;
  pve: string;
  objectives: string[];
  rewards: string[];
  source: string;
  type: string;
};

type Story = {
  id: string;
  order: number;
  title: string;
  titleKo: string;
  maps: string[];
  requirements: string[];
  objectives: string[];
  previous: string[];
  next: string[];
  source: string;
};

type QuestItem = {
  id: string;
  quest: string;
  trader: string;
  level: number | null;
  requirement: string;
  fir: boolean;
  amount: number;
  maps: string;
  source: string;
};

type GuideData = {
  meta: {
    version: string;
    asOf: string;
    questCount: number;
    storyCount: number;
    itemCount: number;
  };
  quests: Quest[];
  stories: Story[];
  items: QuestItem[];
};

const STORAGE_KEY = "tarkov-pve-operations-progress-v1";
const TABS: Array<{ id: View; label: string; short: string }> = [
  { id: "dashboard", label: "오늘의 진행", short: "진행" },
  { id: "quests", label: "전체 퀘스트", short: "퀘스트" },
  { id: "stories", label: "스토리 챕터", short: "스토리" },
  { id: "maps", label: "지도별 묶음", short: "지도" },
  { id: "items", label: "보관품", short: "보관" },
];

const STATUS_LABEL: Record<ProgressState, string> = {
  active: "진행 중",
  done: "완료",
};

function matches(text: string, query: string) {
  return text.toLocaleLowerCase().includes(query.toLocaleLowerCase());
}

export default function Home() {
  const [data, setData] = useState<GuideData | null>(null);
  const [view, setView] = useState<View>("dashboard");
  const [progress, setProgress] = useState<Record<string, ProgressState>>({});
  const [storageReady, setStorageReady] = useState(false);
  const [query, setQuery] = useState("");
  const [trader, setTrader] = useState("all");
  const [map, setMap] = useState("all");
  const [status, setStatus] = useState("all");
  const [kappaOnly, setKappaOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(36);

  useEffect(() => {
    fetch("/quest-data.json")
      .then((response) => {
        if (!response.ok) throw new Error("데이터를 불러오지 못했습니다.");
        return response.json();
      })
      .then(setData)
      .catch(() => setData(null));
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setProgress(JSON.parse(saved));
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (storageReady) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress, storageReady]);

  const traders = useMemo(
    () =>
      data
        ? Array.from(new Set(data.quests.map((quest) => quest.trader))).sort()
        : [],
    [data],
  );

  const maps = useMemo(
    () =>
      data
        ? Array.from(new Set(data.quests.flatMap((quest) => quest.maps))).sort()
        : [],
    [data],
  );

  const traderLabels = useMemo(
    () =>
      new Map(
        data?.quests.map((quest) => [quest.trader, quest.traderKo]) ?? [],
      ),
    [data],
  );

  const questTitles = useMemo(
    () =>
      new Map(
        data?.quests.map((quest) => [
          quest.title,
          quest.titleKo || quest.title,
        ]) ?? [],
      ),
    [data],
  );

  const filteredQuests = useMemo(() => {
    if (!data) return [];
    const normalized = query.trim();
    return data.quests.filter((quest) => {
      const savedStatus = progress[quest.id];
      const searchText = [
        quest.title,
        quest.titleKo,
        quest.trader,
        quest.traderKo,
        ...quest.maps,
        ...quest.objectives,
      ].join(" ");
      return (
        (!normalized || matches(searchText, normalized)) &&
        (trader === "all" || quest.trader === trader) &&
        (map === "all" || quest.maps.includes(map)) &&
        (!kappaOnly || quest.kappa) &&
        (status === "all" ||
          (status === "todo" && !savedStatus) ||
          status === savedStatus)
      );
    });
  }, [data, query, trader, map, kappaOnly, status, progress]);

  const questDone = useMemo(
    () => data?.quests.filter((quest) => progress[quest.id] === "done").length ?? 0,
    [data, progress],
  );
  const questActive = useMemo(
    () =>
      data?.quests.filter((quest) => progress[quest.id] === "active").length ?? 0,
    [data, progress],
  );
  const storyDone = useMemo(
    () =>
      data?.stories.filter((story) => progress[`story:${story.id}`] === "done")
        .length ?? 0,
    [data, progress],
  );
  const itemDone = useMemo(
    () =>
      data?.items.filter((item) => progress[`item:${item.id}`] === "done").length ??
      0,
    [data, progress],
  );
  const percent = data ? Math.round((questDone / data.meta.questCount) * 100) : 0;

  const nextQuests = useMemo(
    () => data?.quests.filter((quest) => progress[quest.id] !== "done").slice(0, 5) ?? [],
    [data, progress],
  );

  const mapGroups = useMemo(() => {
    if (!data) return [];
    const counts = new Map<string, { total: number; done: number; kappa: number }>();
    for (const quest of data.quests) {
      for (const questMap of quest.maps.length ? quest.maps : ["전역/지정 없음"]) {
        const current = counts.get(questMap) ?? { total: 0, done: 0, kappa: 0 };
        current.total += 1;
        current.done += progress[quest.id] === "done" ? 1 : 0;
        current.kappa += quest.kappa ? 1 : 0;
        counts.set(questMap, current);
      }
    }
    return Array.from(counts.entries())
      .map(([name, counts]) => ({ name, ...counts }))
      .sort((a, b) => b.total - a.total);
  }, [data, progress]);

  function updateProgress(key: string, value?: ProgressState) {
    setProgress((current) => {
      const next = { ...current };
      if (!value || current[key] === value) delete next[key];
      else next[key] = value;
      return next;
    });
  }

  function resetFilters() {
    setQuery("");
    setTrader("all");
    setMap("all");
    setStatus("all");
    setKappaOnly(false);
    setVisibleCount(36);
  }

  function openMap(name: string) {
    setMap(name);
    setVisibleCount(36);
    setView("quests");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!data) {
    return (
      <main className="loading-shell">
        <div className="loading-mark" />
        <p>작전 자료를 불러오는 중...</p>
      </main>
    );
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setView("dashboard")}>
          <span className="brand-mark">T</span>
          <span>
            <strong>타르코프 PvE 1.0</strong>
            <small>작전판 · v{data.meta.version}</small>
          </span>
        </button>
        <nav className="main-nav" aria-label="주요 메뉴">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={view === tab.id ? "nav-button active" : "nav-button"}
              onClick={() => setView(tab.id)}
            >
              <span className="nav-long">{tab.label}</span>
              <span className="nav-short">{tab.short}</span>
            </button>
          ))}
        </nav>
        <div className="header-progress" aria-label={`전체 진행률 ${percent}%`}>
          <span>{percent}%</span>
          <i>
            <b style={{ width: `${percent}%` }} />
          </i>
        </div>
      </header>

      <div className="content">
        {view === "dashboard" && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">PVE 구역 · 현장 작전</p>
                <h1>
                  처음부터 탈출까지,
                  <br />
                  <em>다음 행동이 보이는 공략.</em>
                </h1>
                <p className="hero-description">
                  1.0 메인 스토리와 상인 퀘스트를 한 작전판에서 찾고,
                  지도별로 묶고, 이 기기에 진행 상황을 저장하세요.
                </p>
                <div className="hero-actions">
                  <button className="primary-action" onClick={() => setView("quests")}>
                    퀘스트 찾기
                  </button>
                  <button className="secondary-action" onClick={() => setView("stories")}>
                    스토리 순서 보기
                  </button>
                </div>
              </div>
              <div className="progress-panel">
                <div
                  className="progress-ring"
                  style={{
                    background: `conic-gradient(var(--amber) ${percent}%, var(--panel-3) ${percent}% 100%)`,
                  }}
                >
                  <div>
                    <strong>{percent}%</strong>
                    <span>전체 진행률</span>
                  </div>
                </div>
                <dl className="mini-stats">
                  <div>
                    <dt>완료</dt>
                    <dd>{questDone}</dd>
                  </div>
                  <div>
                    <dt>진행 중</dt>
                    <dd>{questActive}</dd>
                  </div>
                  <div>
                    <dt>남은 임무</dt>
                    <dd>{data.meta.questCount - questDone}</dd>
                  </div>
                </dl>
              </div>
            </section>

            <section className="stat-grid" aria-label="자료 현황">
              <article>
                <span>전체 상인 퀘스트</span>
                <strong>{data.meta.questCount}</strong>
                <small>{questDone}개 완료</small>
              </article>
              <article>
                <span>스토리 챕터</span>
                <strong>{data.meta.storyCount}</strong>
                <small>{storyDone}개 완료</small>
              </article>
              <article>
                <span>준비·제출 목표</span>
                <strong>{data.meta.itemCount}</strong>
                <small>{itemDone}개 준비 완료</small>
              </article>
              <article>
                <span>데이터 확인일</span>
                <strong className="date-stat">{data.meta.asOf}</strong>
                <small>공식 Wiki 기준</small>
              </article>
            </section>

            <section className="dashboard-grid">
              <div className="panel mission-panel">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">다음 행동</p>
                    <h2>다음 추천 임무</h2>
                  </div>
                  <button onClick={() => setView("quests")}>전체 보기</button>
                </div>
                <div className="next-list">
                  {nextQuests.map((quest) => (
                    <article key={quest.id} className="next-row">
                      <span className="order-no">{String(quest.order).padStart(3, "0")}</span>
                      <div>
                        <strong>{quest.titleKo || quest.title}</strong>
                        <small>
                          {quest.titleKo ? `${quest.title} · ` : ""}
                          {quest.traderKo} ·{" "}
                          {quest.level ? `Lv.${quest.level}` : "선행 조건"}
                          {quest.maps[0] ? ` · ${quest.maps[0]}` : ""}
                        </small>
                      </div>
                      <button
                        className={
                          progress[quest.id] === "active"
                            ? "status-chip active"
                            : "status-chip"
                        }
                        onClick={() => updateProgress(quest.id, "active")}
                      >
                        {progress[quest.id] === "active" ? "진행 중" : "시작"}
                      </button>
                    </article>
                  ))}
                </div>
              </div>

              <aside className="panel tour-panel">
                <p className="eyebrow">여기서 시작</p>
                <span className="chapter-number">01</span>
                <h2>‘순회(Tour)’부터 시작</h2>
                <p>
                  튜토리얼 탈출 후 상인과 지도를 차례로 여는 1.0의 첫 번째
                  스토리 챕터입니다.
                </p>
                <ol>
                  <li>그라운드 제로 탈출</li>
                  <li>테라피스트와 대화</li>
                  <li>인터체인지 정찰</li>
                  <li>커스텀 · 팩토리 해금</li>
                </ol>
                <button onClick={() => setView("stories")}>스토리 진행선 열기</button>
              </aside>
            </section>
          </>
        )}

        {view === "quests" && (
          <section className="workspace">
            <div className="workspace-heading">
              <div>
                <p className="eyebrow">퀘스트 데이터베이스</p>
                <h1>전체 퀘스트</h1>
                <p>{filteredQuests.length}개 임무가 현재 조건과 일치합니다.</p>
              </div>
              <div className="workspace-tally">
                <strong>{questDone}</strong>
                <span>/ {data.meta.questCount} 완료</span>
              </div>
            </div>

            <div className="filters">
              <label className="search-field">
                <span>검색</span>
                <input
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setVisibleCount(36);
                  }}
                  placeholder="퀘스트·목표·상인 검색"
                />
              </label>
              <label>
                <span>상인</span>
                <select
                  value={trader}
                  onChange={(event) => {
                    setTrader(event.target.value);
                    setVisibleCount(36);
                  }}
                >
                  <option value="all">모든 상인</option>
                  {traders.map((value) => (
                    <option key={value} value={value}>
                      {traderLabels.get(value) || value}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>지도</span>
                <select
                  value={map}
                  onChange={(event) => {
                    setMap(event.target.value);
                    setVisibleCount(36);
                  }}
                >
                  <option value="all">모든 지도</option>
                  {maps.map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>상태</span>
                <select
                  value={status}
                  onChange={(event) => {
                    setStatus(event.target.value);
                    setVisibleCount(36);
                  }}
                >
                  <option value="all">모든 상태</option>
                  <option value="todo">미시작</option>
                  <option value="active">진행 중</option>
                  <option value="done">완료</option>
                </select>
              </label>
              <label className="check-filter">
                <input
                  type="checkbox"
                  checked={kappaOnly}
                  onChange={(event) => {
                    setKappaOnly(event.target.checked);
                    setVisibleCount(36);
                  }}
                />
                <span>Kappa 필수만</span>
              </label>
              <button className="reset-button" onClick={resetFilters}>
                초기화
              </button>
            </div>

            <p className="translation-note">
              목표 문장은 자연스러운 한국어로 정리했으며, 아이템·장비 고유명은
              게임 내 검색이 쉽도록 영문 표기를 유지합니다.
            </p>

            <div className="quest-list">
              {filteredQuests.slice(0, visibleCount).map((quest) => (
                <article
                  key={quest.id}
                  className={`quest-card ${progress[quest.id] ?? ""}`}
                >
                  <div className="quest-order">{String(quest.order).padStart(3, "0")}</div>
                  <div className="quest-main">
                    <div className="quest-title-row">
                      <div>
                        <div className="quest-badges">
                          <span>{quest.traderKo}</span>
                          <span>{quest.level ? `Lv.${quest.level}` : "선행 의존"}</span>
                          {quest.kappa && <span className="kappa-badge">Kappa</span>}
                        </div>
                        <h2>{quest.titleKo || quest.title}</h2>
                        {quest.titleKo && (
                          <p className="quest-ko">{quest.title}</p>
                        )}
                      </div>
                      <div className="quest-actions">
                        <button
                          className={
                            progress[quest.id] === "active" ? "active selected" : "active"
                          }
                          onClick={() => updateProgress(quest.id, "active")}
                        >
                          진행
                        </button>
                        <button
                          className={
                            progress[quest.id] === "done" ? "done selected" : "done"
                          }
                          onClick={() => updateProgress(quest.id, "done")}
                        >
                          완료
                        </button>
                      </div>
                    </div>
                    <div className="quest-meta">
                      <span>{quest.maps.join(" · ") || "전역/지정 없음"}</span>
                      <span>{quest.type}</span>
                      {progress[quest.id] && (
                        <span className={`state-label ${progress[quest.id]}`}>
                          {STATUS_LABEL[progress[quest.id]]}
                        </span>
                      )}
                    </div>
                    <ul className="objective-list">
                      {quest.objectives.slice(0, 3).map((objective, index) => (
                        <li key={`${quest.id}-objective-${index}`}>{objective}</li>
                      ))}
                    </ul>
                    <div className="quest-footer">
                      <span>
                        선행:{" "}
                        {quest.previous
                          .slice(0, 3)
                          .map((title) => questTitles.get(title) || title)
                          .join(", ") || "없음/명시 없음"}
                      </span>
                      <a href={quest.source} target="_blank" rel="noreferrer">
                        공식 Wiki 상세 ↗
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {visibleCount < filteredQuests.length && (
              <button
                className="load-more"
                onClick={() => setVisibleCount((current) => current + 36)}
              >
                다음 36개 불러오기
              </button>
            )}
          </section>
        )}

        {view === "stories" && (
          <section className="workspace">
            <div className="workspace-heading">
              <div>
                <p className="eyebrow">메인 스토리 · 스포일러 주의</p>
                <h1>스토리 챕터</h1>
                <p>선택과 환승 직전에는 게임 내 문구를 최종 기준으로 확인하세요.</p>
              </div>
              <div className="workspace-tally">
                <strong>{storyDone}</strong>
                <span>/ {data.meta.storyCount} 완료</span>
              </div>
            </div>
            <div className="story-line">
              {data.stories.map((story) => {
                const key = `story:${story.id}`;
                return (
                  <article
                    key={story.id}
                    className={`story-card ${progress[key] ?? ""}`}
                  >
                    <div className="story-index">{String(story.order).padStart(2, "0")}</div>
                    <div className="story-content">
                      <div className="story-title-row">
                        <div>
                          <p className="eyebrow">{story.maps.join(" · ") || "여러 지도"}</p>
                          <h2>{story.titleKo || story.title}</h2>
                          <span>{story.title}</span>
                        </div>
                        <button
                          className={progress[key] === "done" ? "story-check done" : "story-check"}
                          onClick={() => updateProgress(key, "done")}
                          aria-label={`${story.title} 완료 상태 변경`}
                        >
                          {progress[key] === "done" ? "완료" : "완료 표시"}
                        </button>
                      </div>
                      <p className="story-requirement">
                        {story.requirements.join(" ") || "게임 내 조건에 따라 등록"}
                      </p>
                      <ol>
                        {story.objectives.slice(0, 6).map((objective, index) => (
                          <li key={`${story.id}-step-${index}`}>{objective}</li>
                        ))}
                      </ol>
                      <a href={story.source} target="_blank" rel="noreferrer">
                        지도·전체 목표 보기 ↗
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {view === "maps" && (
          <section className="workspace">
            <div className="workspace-heading">
              <div>
                <p className="eyebrow">레이드 묶음</p>
                <h1>지도별 퀘스트 묶음</h1>
                <p>같은 지도 임무를 모아 한 레이드의 작전 순서를 만드세요.</p>
              </div>
            </div>
            <div className="map-grid">
              {mapGroups.map((group, index) => {
                const mapPercent = Math.round((group.done / group.total) * 100);
                return (
                  <button
                    key={group.name}
                    className="map-card"
                    onClick={() => openMap(group.name)}
                  >
                    <span className="map-coordinate">
                      {String(index + 1).padStart(2, "0")} / {group.total}
                    </span>
                    <h2>{group.name}</h2>
                    <p>{group.kappa}개 Kappa 필수 임무</p>
                    <div>
                      <i>
                        <b style={{ width: `${mapPercent}%` }} />
                      </i>
                      <span>
                        {group.done}/{group.total}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {view === "items" && (
          <section className="workspace">
            <div className="workspace-heading">
              <div>
                <p className="eyebrow">보관함 체크리스트</p>
                <h1>퀘스트 보관품</h1>
                <p>FIR 물품, 열쇠, 설치·제출 목표를 임무별로 확인합니다.</p>
              </div>
              <div className="workspace-tally">
                <strong>{itemDone}</strong>
                <span>/ {data.meta.itemCount} 준비</span>
              </div>
            </div>
            <label className="item-search">
              <span>보관품 검색</span>
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setVisibleCount(36);
                }}
                placeholder="아이템·퀘스트·상인 검색"
              />
            </label>
            <div className="item-table-wrap">
              <table className="item-table">
                <thead>
                  <tr>
                    <th>준비</th>
                    <th>퀘스트</th>
                    <th>요구 목표</th>
                    <th>FIR</th>
                    <th>지도</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items
                    .filter((item) => {
                      if (!query.trim()) return true;
                      return matches(
                        `${item.quest} ${item.trader} ${item.requirement} ${item.maps}`,
                        query.trim(),
                      );
                    })
                    .slice(0, visibleCount)
                    .map((item) => {
                      const key = `item:${item.id}`;
                      return (
                        <tr key={item.id} className={progress[key] === "done" ? "done" : ""}>
                          <td>
                            <button
                              className="item-check"
                              onClick={() => updateProgress(key, "done")}
                              aria-label={`${item.quest} 준비 상태 변경`}
                            >
                              {progress[key] === "done" ? "✓" : ""}
                            </button>
                          </td>
                          <td>
                            <a href={item.source} target="_blank" rel="noreferrer">
                              {questTitles.get(item.quest) || item.quest}
                            </a>
                            <small>{traderLabels.get(item.trader) || item.trader}</small>
                          </td>
                          <td>{item.requirement}</td>
                          <td>{item.fir ? <span className="fir">FIR</span> : "—"}</td>
                          <td>{item.maps || "—"}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
            {visibleCount < data.items.length && (
              <button
                className="load-more"
                onClick={() => setVisibleCount((current) => current + 36)}
              >
                다음 36개 불러오기
              </button>
            )}
          </section>
        )}
      </div>

      <footer>
        <span>
          데이터 기준 {data.meta.asOf} · Escape from Tarkov 공식 Wiki 기반
        </span>
        <span>진행 상황은 이 브라우저에만 저장됩니다.</span>
      </footer>
    </main>
  );
}
