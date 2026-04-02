import { useState, useMemo } from "react";

const THEMES = {
  "РЧ": "Родно и чуждо",
  "СВ": "Свобода",
  "ПЗ": "Памет и забрава",
  "ЛЮ": "Любов",
  "СМ": "Смърт",
  "ВН": "Вяра и надежда",
  "ТТ": "Труд и творчество",
  "ББ": "Бедност и богатство",
  "СО": "Самота и отчуждение",
  "РП": "Род и приемственост",
  "БП": "Бунт и примирение",
  "ПС": "Патриархален свят",
  "ПЦ": "Преобърнати ценности",
  "ПЧ": "Пътят на човека",
  "ИК": "Изкуство и красота",
  "ИО": "Индивид и общност",
  "ЧП": "Човек и природа",
  "ДП": "Духовно пробуждане",
  "СТ": "Страдание",
  "ЛР": "Лудост / различност",
  "ВО": "Война",
  "СЛ": "Словото / образование",
};

const WORKS = [
  { id: 0, short: "ЖС", title: "Железният светилник", author: "Д. Талев", themes: ["РЧ","СВ","ПЗ","ЛЮ","РП","ПС","ИО","ДП","СЛ","БП","ПЧ","СТ","ЛР"] },
  { id: 1, short: "БГЖ", title: "Бай Ганьо журналист", author: "Ал. Константинов", themes: ["РЧ","ПЦ","ББ","ИО","БП","СЛ","ПЧ"] },
  { id: 2, short: "БСн", title: "Балкански синдром", author: "Ст. Стратиев", themes: ["РЧ","ПЦ","БП","ИО","СВ","ББ","ЛР","СТ","ПЧ"] },
  { id: 3, short: "Пс", title: "Паисий", author: "Ив. Вазов", themes: ["ПЗ","ДП","СВ","РЧ","СЛ","ИО","ЛР","ПЧ","СО"] },
  { id: 4, short: "Ист", title: "История", author: "Н. Вапцаров", themes: ["ПЗ","СТ","ИО","ББ","БП","СМ","ПЧ","ТТ"] },
  { id: 5, short: "НК", title: "Ноев ковчег", author: "Й. Радичков", themes: ["ПЗ","СМ","ЧП","ПЧ","СО","СТ","ИО","РЧ","ВН","ЛР","ДП"] },
  { id: 6, short: "Бр", title: "Борба", author: "Хр. Ботев", themes: ["СВ","ПЦ","БП","СТ","ББ","ИО","СМ","ЛР","ПЧ","ДП"] },
  { id: 7, short: "Ан", title: "Андрешко", author: "Елин Пелин", themes: ["ББ","БП","ИО","ПЧ","РЧ","СТ","ЧП"] },
  { id: 8, short: "ПрС", title: "Приказка за стълбата", author: "Хр. Смирненски", themes: ["ББ","ПЦ","ПЗ","ПЧ","ИО","СТ","СМ"] },
  { id: 9, short: "ДМЛ", title: "До моето първо либе", author: "Хр. Ботев", themes: ["ЛЮ","СВ","СМ","БП","РЧ","СТ","ПЧ","ДП"] },
  { id: 10, short: "НГС", title: "Новото гробище над Сливница", author: "Ив. Вазов", themes: ["СМ","ПЗ","СВ","РЧ","ИО","ВО","СТ","ПЧ"] },
  { id: 11, short: "КП", title: "Крадецът на праскови", author: "Ем. Станев", themes: ["ЛЮ","ВО","СМ","СВ","БП","ПС","СТ","ПЧ","ЧП","РЧ"] },
  { id: 12, short: "ПРМ", title: "При Рилския манастир", author: "Ив. Вазов", themes: ["ЧП","РЧ","ВН","ДП","СО","ПЧ","ИК","СМ"] },
  { id: 13, short: "Гр", title: "Градушка", author: "П. Яворов", themes: ["СТ","ВН","ЧП","ББ","СМ","ИО","ПЧ","БП"] },
  { id: 14, short: "СЕ", title: "Спи езерото", author: "П. Славейков", themes: ["ЧП","СО","ИК","ПЧ"] },
  { id: 15, short: "АзИ", title: "Аз искам да те помня все така", author: "Д. Дебелянов", themes: ["ЛЮ","СМ","ПЗ","СО","СТ","ПЧ"] },
  { id: 16, short: "КСХ", title: "Колко си хубава!", author: "Хр. Фотев", themes: ["ЛЮ","ИК","ПЧ","ВН"] },
  { id: 17, short: "Псв", title: "Посвещение", author: "П. Дубарова", themes: ["ЛЮ","ВН","ПЧ","СО","ДП","СТ"] },
  { id: 18, short: "СпМ", title: "Спасова могила", author: "Елин Пелин", themes: ["ВН","СМ","СТ","ББ","ИО","ПЧ","ДП"] },
  { id: 19, short: "Мл", title: "Молитва", author: "Ат. Далчев", themes: ["СО","ВН","ПЧ","ИО","ПЗ","ДП","СТ"] },
  { id: 20, short: "Вр", title: "Вяра", author: "Н. Вапцаров", themes: ["ВН","БП","СМ","ПЧ","ТТ","СВ","СТ"] },
  { id: 21, short: "ВМ", title: "Ветрената мелница", author: "Елин Пелин", themes: ["ТТ","ЛЮ","ЧП","ИО","ВН","ПЧ","ИК"] },
  { id: 22, short: "ПнК", title: "Песента на колелетата", author: "Й. Йовков", themes: ["ТТ","ЛЮ","ИК","ПЧ","СО","ВН","ПЗ","РП","ДП"] },
  { id: 23, short: "БГХ", title: "Балада за Георг Хених", author: "В. Пасков", themes: ["ТТ","ББ","СО","ПЗ","РП","ИК","СТ","ПЧ","ЛЮ","ДП"] },
  { id: 24, short: "ДД", title: "Две души", author: "П. Яворов", themes: ["СО","СМ","СТ","ПЧ","ЛР"] },
  { id: 25, short: "Пот", title: "Потомка", author: "Ел. Багряна", themes: ["РП","РЧ","СВ","БП","ЛЮ","ПЧ"] },
  { id: 26, short: "ЧК", title: "Честен кръст", author: "Б. Христов", themes: ["ТТ","СВ","СО","ВН","ПЦ","ПЧ","БП","ИК","ДП","ЛР","СТ"] },
];

function getSharedThemes(w1, w2) {
  return w1.themes.filter(t => w2.themes.includes(t));
}

const PALETTE = {
  bg: "#0f0f0f",
  surface: "#1a1a1a",
  surfaceHover: "#242424",
  border: "#2a2a2a",
  text: "#e8e4de",
  textMuted: "#8a857d",
  accent: "#c4a35a",
  accentDim: "#6b5a2f",
  header: "#2d2519",
  selected: "#3d2f1a",
};

function cellColor(count) {
  if (count === 0) return "transparent";
  if (count === 1) return "#2a2218";
  if (count === 2) return "#3a2f1a";
  if (count === 3) return "#4d3d1f";
  if (count === 4) return "#6b5526";
  if (count === 5) return "#8a6e2e";
  if (count >= 6) return "#ab8a38";
  return "#c4a35a";
}

function cellTextColor(count) {
  if (count <= 2) return "#8a857d";
  if (count <= 4) return "#c4a35a";
  return "#f5edd6";
}

export default function ThematicConnections() {
  const [selected, setSelected] = useState(null);
  const [mode, setMode] = useState("matrix"); // "matrix" or "detail"
  const [selectedWork, setSelectedWork] = useState(0);
  const [hoveredCell, setHoveredCell] = useState(null);

  const matrix = useMemo(() => {
    return WORKS.map((w1, i) =>
      WORKS.map((w2, j) => {
        if (i === j) return { count: -1, themes: [] };
        const shared = getSharedThemes(w1, w2);
        return { count: shared.length, themes: shared };
      })
    );
  }, []);

  const detailConnections = useMemo(() => {
    const w = WORKS[selectedWork];
    return WORKS.map((other, i) => {
      if (i === selectedWork) return null;
      const shared = getSharedThemes(w, other);
      return { work: other, themes: shared };
    }).filter(Boolean).sort((a, b) => b.themes.length - a.themes.length);
  }, [selectedWork]);

  const cellInfo = useMemo(() => {
    if (!selected) return null;
    const [i, j] = selected;
    return {
      w1: WORKS[i],
      w2: WORKS[j],
      themes: matrix[i][j].themes,
    };
  }, [selected, matrix]);

  return (
    <div style={{
      fontFamily: "'Cormorant Garamond', 'Georgia', serif",
      background: PALETTE.bg,
      color: PALETTE.text,
      minHeight: "100vh",
      padding: "20px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: ${PALETTE.bg}; }
        ::-webkit-scrollbar-thumb { background: ${PALETTE.accentDim}; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: ${PALETTE.accent}; }
        .tab-btn { 
          padding: 10px 24px; border: 1px solid ${PALETTE.border}; background: ${PALETTE.surface};
          color: ${PALETTE.textMuted}; cursor: pointer; font-family: inherit; font-size: 15px;
          transition: all 0.2s;
        }
        .tab-btn:hover { background: ${PALETTE.surfaceHover}; color: ${PALETTE.text}; }
        .tab-btn.active { background: ${PALETTE.selected}; color: ${PALETTE.accent}; border-color: ${PALETTE.accentDim}; }
        .matrix-cell {
          width: 34px; height: 34px; display: flex; align-items: center; justify-content: center;
          font-family: 'JetBrains Mono', monospace; font-size: 11px; cursor: pointer;
          transition: all 0.15s; border: 1px solid transparent; position: relative;
        }
        .matrix-cell:hover { border-color: ${PALETTE.accent}; z-index: 2; transform: scale(1.15); }
        .matrix-header {
          font-size: 10px; font-family: 'JetBrains Mono', monospace; color: ${PALETTE.textMuted};
          writing-mode: vertical-lr; transform: rotate(180deg); padding: 4px 2px;
          white-space: nowrap; height: 80px; display: flex; align-items: center;
        }
        .matrix-row-header {
          font-size: 10px; font-family: 'JetBrains Mono', monospace; color: ${PALETTE.textMuted};
          padding: 0 6px; white-space: nowrap; text-align: right; display: flex;
          align-items: center; justify-content: flex-end; min-width: 44px;
        }
        .detail-row {
          display: flex; align-items: flex-start; padding: 12px 16px; border-bottom: 1px solid ${PALETTE.border};
          transition: background 0.15s; gap: 12px;
        }
        .detail-row:hover { background: ${PALETTE.surfaceHover}; }
        .theme-tag {
          display: inline-block; padding: 3px 10px; margin: 2px 3px; border-radius: 3px;
          font-size: 12px; font-family: 'JetBrains Mono', monospace;
          background: ${PALETTE.header}; color: ${PALETTE.accent}; border: 1px solid ${PALETTE.accentDim};
        }
        .count-badge {
          width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center;
          justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 13px;
          font-weight: 700; flex-shrink: 0;
        }
        select {
          background: ${PALETTE.surface}; color: ${PALETTE.text}; border: 1px solid ${PALETTE.border};
          padding: 8px 12px; font-family: inherit; font-size: 14px; border-radius: 4px;
          cursor: pointer; max-width: 100%;
        }
        select:focus { outline: none; border-color: ${PALETTE.accent}; }
        .legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; }
        .legend-swatch { width: 18px; height: 18px; border-radius: 2px; flex-shrink: 0; }
        .info-panel {
          background: ${PALETTE.surface}; border: 1px solid ${PALETTE.accentDim};
          padding: 16px; margin-top: 16px; border-radius: 4px;
        }
      `}</style>

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28, paddingTop: 8 }}>
          <h1 style={{ 
            fontSize: 26, fontWeight: 700, color: PALETTE.accent, 
            letterSpacing: "0.03em", marginBottom: 6 
          }}>
            Тематични връзки между произведенията
          </h1>
          <p style={{ fontSize: 14, color: PALETTE.textMuted, fontStyle: "italic" }}>
            Български език и литература · 11–12 клас · {WORKS.length} произведения · {Object.keys(THEMES).length} теми и мотиви
          </p>
        </div>

        {/* Tab switcher */}
        <div style={{ display: "flex", gap: 0, marginBottom: 20, justifyContent: "center" }}>
          <button className={`tab-btn ${mode === "matrix" ? "active" : ""}`}
            style={{ borderRadius: "4px 0 0 4px" }}
            onClick={() => setMode("matrix")}>
            Матрица
          </button>
          <button className={`tab-btn ${mode === "detail" ? "active" : ""}`}
            style={{ borderRadius: "0 4px 4px 0" }}
            onClick={() => setMode("detail")}>
            Детайлен изглед
          </button>
        </div>

        {mode === "matrix" && (
          <>
            {/* Legend */}
            <div style={{ 
              display: "flex", gap: 16, justifyContent: "center", marginBottom: 14,
              flexWrap: "wrap", fontSize: 12, color: PALETTE.textMuted 
            }}>
              {[1,2,3,4,5,6].map(n => (
                <div key={n} className="legend-item">
                  <div className="legend-swatch" style={{ background: cellColor(n) }} />
                  <span>{n === 6 ? "6+" : n} {n === 1 ? "обща тема" : "общи теми"}</span>
                </div>
              ))}
            </div>

            <p style={{ textAlign: "center", fontSize: 12, color: PALETTE.textMuted, marginBottom: 12 }}>
              Кликнете върху клетка, за да видите общите теми между две произведения
            </p>

            {/* Matrix */}
            <div style={{ overflowX: "auto", overflowY: "auto", maxHeight: "65vh", paddingBottom: 8 }}>
              <table style={{ borderCollapse: "collapse", margin: "0 auto" }}>
                <thead>
                  <tr>
                    <th style={{ width: 44 }}></th>
                    {WORKS.map((w, j) => (
                      <th key={j} style={{ verticalAlign: "bottom", padding: 0 }}>
                        <div className="matrix-header" title={`${w.title} – ${w.author}`}>
                          {w.short}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {WORKS.map((w1, i) => (
                    <tr key={i}>
                      <td>
                        <div className="matrix-row-header" title={`${w1.title} – ${w1.author}`}>
                          {w1.short}
                        </div>
                      </td>
                      {WORKS.map((w2, j) => {
                        const d = matrix[i][j];
                        const isSelf = i === j;
                        const isSelected = selected && selected[0] === i && selected[1] === j;
                        return (
                          <td key={j} style={{ padding: 0 }}>
                            <div
                              className="matrix-cell"
                              style={{
                                background: isSelf ? PALETTE.header : cellColor(d.count),
                                color: isSelf ? PALETTE.accentDim : cellTextColor(d.count),
                                borderColor: isSelected ? PALETTE.accent : "transparent",
                                fontWeight: isSelected ? 700 : 400,
                              }}
                              onClick={() => !isSelf && setSelected([i, j])}
                              onMouseEnter={() => setHoveredCell([i,j])}
                              onMouseLeave={() => setHoveredCell(null)}
                              title={isSelf ? w1.title : `${w1.short} ↔ ${w2.short}: ${d.count} общи`}
                            >
                              {isSelf ? "·" : d.count > 0 ? d.count : ""}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Selected cell info */}
            {cellInfo && (
              <div className="info-panel">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <span style={{ color: PALETTE.accent, fontWeight: 700 }}>
                      „{cellInfo.w1.title}" ({cellInfo.w1.author})
                    </span>
                    <span style={{ color: PALETTE.textMuted, margin: "0 8px" }}>↔</span>
                    <span style={{ color: PALETTE.accent, fontWeight: 700 }}>
                      „{cellInfo.w2.title}" ({cellInfo.w2.author})
                    </span>
                  </div>
                  <div className="count-badge" style={{ background: cellColor(cellInfo.themes.length), color: cellTextColor(cellInfo.themes.length) }}>
                    {cellInfo.themes.length}
                  </div>
                </div>
                <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap" }}>
                  {cellInfo.themes.map(t => (
                    <span key={t} className="theme-tag">{THEMES[t]}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Abbreviations key */}
            <div style={{ marginTop: 20, padding: 16, background: PALETTE.surface, borderRadius: 4, border: `1px solid ${PALETTE.border}` }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: PALETTE.accent, marginBottom: 8 }}>Легенда на съкращенията</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "4px 16px", fontSize: 12, color: PALETTE.textMuted }}>
                {WORKS.map(w => (
                  <div key={w.id}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", color: PALETTE.accent, marginRight: 6 }}>{w.short}</span>
                    „{w.title}" – {w.author}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {mode === "detail" && (
          <>
            {/* Work selector */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
              <label style={{ fontSize: 14, color: PALETTE.textMuted }}>Произведение:</label>
              <select value={selectedWork} onChange={e => setSelectedWork(Number(e.target.value))}>
                {WORKS.map(w => (
                  <option key={w.id} value={w.id}>„{w.title}" – {w.author}</option>
                ))}
              </select>
            </div>

            {/* Selected work themes */}
            <div style={{ 
              background: PALETTE.surface, border: `1px solid ${PALETTE.accentDim}`, 
              borderRadius: 4, padding: 16, marginBottom: 16 
            }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: PALETTE.accent, marginBottom: 4 }}>
                „{WORKS[selectedWork].title}"
              </div>
              <div style={{ fontSize: 13, color: PALETTE.textMuted, marginBottom: 10 }}>
                {WORKS[selectedWork].author} · {WORKS[selectedWork].themes.length} теми/мотиви
              </div>
              <div style={{ display: "flex", flexWrap: "wrap" }}>
                {WORKS[selectedWork].themes.map(t => (
                  <span key={t} className="theme-tag">{THEMES[t]}</span>
                ))}
              </div>
            </div>

            {/* Connections list */}
            <div style={{ 
              background: PALETTE.surface, border: `1px solid ${PALETTE.border}`, 
              borderRadius: 4, overflow: "hidden" 
            }}>
              <div style={{ 
                padding: "10px 16px", background: PALETTE.header, 
                fontSize: 13, color: PALETTE.accent, fontWeight: 600,
                borderBottom: `1px solid ${PALETTE.border}`
              }}>
                Връзки с останалите произведения (сортирани по брой общи теми)
              </div>
              <div style={{ maxHeight: "55vh", overflowY: "auto" }}>
                {detailConnections.map((conn, idx) => (
                  <div key={idx} className="detail-row">
                    <div className="count-badge" style={{ 
                      background: cellColor(conn.themes.length), 
                      color: cellTextColor(conn.themes.length),
                      marginTop: 2,
                    }}>
                      {conn.themes.length}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
                        „{conn.work.title}" 
                        <span style={{ color: PALETTE.textMuted, fontWeight: 400, marginLeft: 6, fontSize: 13 }}>
                          – {conn.work.author}
                        </span>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap" }}>
                        {conn.themes.map(t => (
                          <span key={t} className="theme-tag">{THEMES[t]}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Full theme legend */}
        <div style={{ 
          marginTop: 20, padding: 16, background: PALETTE.surface, 
          borderRadius: 4, border: `1px solid ${PALETTE.border}` 
        }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: PALETTE.accent, marginBottom: 10 }}>
            Пълен списък на темите и мотивите ({Object.keys(THEMES).length})
          </div>
          <div style={{ 
            display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", 
            gap: "6px 20px", fontSize: 13 
          }}>
            {Object.entries(THEMES).map(([code, name]) => {
              const count = WORKS.filter(w => w.themes.includes(code)).length;
              return (
                <div key={code} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ 
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
                    color: PALETTE.accentDim, minWidth: 24 
                  }}>{code}</span>
                  <span style={{ color: PALETTE.text }}>{name}</span>
                  <span style={{ 
                    color: PALETTE.textMuted, fontSize: 11, marginLeft: "auto",
                    fontFamily: "'JetBrains Mono', monospace"
                  }}>({count})</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
