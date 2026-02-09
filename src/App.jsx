import { useState, useEffect, useCallback } from "react";
import { translations } from "./i18n.js";
import { WEEKS, LEVELS, BADGES } from "./quests.js";

const COLORS = {
  bg: "#1a1b26", bgAlt: "#24283b", bgHover: "#292e42",
  border: "#3b4261", text: "#c0caf5", textDim: "#565f89",
  blue: "#7aa2f7", amber: "#ff9e64", green: "#9ece6a",
  red: "#f7768e", purple: "#bb9af7", cyan: "#7dcfff",
};

const STORAGE_KEY = "omarchy-quest-v1";

const t = (obj, lang) => {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[lang] || obj.en || "";
};

const getLevel = (xp, lang) => {
  let lvl = LEVELS[0];
  for (const l of LEVELS) if (xp >= l.minXP) lvl = l;
  return { ...lvl, label: t(lvl.name, lang) };
};

const getNextLevel = (xp, lang) => {
  for (const l of LEVELS) if (xp < l.minXP) return { ...l, label: t(l.name, lang) };
  return null;
};

const defaultState = () => ({
  xp: 0, completedQuests: {}, badges: [], quizStreak: 0, wrongAnswers: 0,
});

const qKey = (wi, di, qi) => `${wi}-${di}-${qi}`;

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("omarchy-quest-lang") || "en"; } catch { return "en"; }
  });
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : defaultState();
    } catch { return defaultState(); }
  });
  const [view, setView] = useState("map");
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [showBadge, setShowBadge] = useState(null);
  const [shakeWrong, setShakeWrong] = useState(false);

  const i = translations[lang];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem("omarchy-quest-lang", lang);
    } catch {}
  }, [state, lang]);

  const awardBadge = useCallback((id) => {
    setState(s => {
      if (s.badges.includes(id)) return s;
      const next = { ...s, badges: [...s.badges, id] };
      setShowBadge(BADGES.find(b => b.id === id));
      setTimeout(() => setShowBadge(null), 2500);
      return next;
    });
  }, []);

  const completeQuest = (wi, di, qi, xp) => {
    const key = qKey(wi, di, qi);
    if (state.completedQuests[key]) return;
    const newXP = state.xp + xp;
    const newCompleted = { ...state.completedQuests, [key]: true };
    setState(s => ({ ...s, xp: newXP, completedQuests: newCompleted }));

    if (Object.keys(newCompleted).length === 1) awardBadge("first_quest");
    if (newXP >= 500) awardBadge("xp500");
    if (newXP >= 1000) awardBadge("xp1000");

    const dayQuests = WEEKS[wi].days[di].quests;
    if (dayQuests.every((_, j) => newCompleted[qKey(wi, di, j)])) {
      awardBadge("first_day");
      if (WEEKS[wi].days.every((d, dj) => d.quests.every((_, qj) => newCompleted[qKey(wi, dj, qj)]))) {
        awardBadge(["week1", "week2", "week3", "week4"][wi]);
      }
    }
  };

  const handleQuiz = (wi, di, qi, answer, correct) => {
    if (answer === correct) {
      const ns = state.quizStreak + 1;
      setState(s => ({ ...s, quizStreak: ns }));
      if (ns >= 5) awardBadge("quiz_streak");
      completeQuest(wi, di, qi, WEEKS[wi].days[di].quests[qi].xp);
      setQuizAnswer("correct");
    } else {
      setState(s => ({ ...s, quizStreak: 0, wrongAnswers: s.wrongAnswers + 1 }));
      setQuizAnswer("wrong");
      setShakeWrong(true);
      setTimeout(() => setShakeWrong(false), 500);
    }
  };

  const isDayDone = (wi, di) => WEEKS[wi].days[di].quests.every((_, qi) => state.completedQuests[qKey(wi, di, qi)]);
  const isDayOpen = (wi, di) => {
    if (wi === 0 && di === 0) return true;
    if (di > 0) return isDayDone(wi, di - 1);
    return WEEKS[wi - 1].days.every((_, d) => isDayDone(wi - 1, d));
  };
  const dayProgress = (wi, di) => {
    const q = WEEKS[wi].days[di].quests;
    return { done: q.filter((_, qi) => state.completedQuests[qKey(wi, di, qi)]).length, total: q.length };
  };

  const totalQuests = WEEKS.reduce((s, w) => s + w.days.reduce((s2, d) => s2 + d.quests.length, 0), 0);
  const completedCount = Object.keys(state.completedQuests).length;
  const level = getLevel(state.xp, lang);
  const nextLevel = getNextLevel(state.xp, lang);
  const progress = nextLevel ? ((state.xp - level.minXP) / (nextLevel.minXP - level.minXP)) * 100 : 100;

  const weekColor = (w) => COLORS[w.colorKey] || COLORS.blue;

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes slideUp { from { opacity:0; transform: translateY(16px); } to { opacity:1; transform: translateY(0); } }
        @keyframes badgeIn { 0% { opacity:0; transform: scale(0.3) rotate(-15deg); } 60% { transform: scale(1.08) rotate(3deg); } 100% { opacity:1; transform: scale(1) rotate(0); } }
        @keyframes shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        .shake { animation: shake 0.35s ease; }
        .float { animation: float 3s ease-in-out infinite; }
        .badge-pop { animation: badgeIn 0.45s ease forwards; }
        button { font-family: inherit; }
        button:hover { filter: brightness(1.1); }
      `}</style>

      {/* Badge popup */}
      {showBadge && (
        <div style={{ position: "fixed", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.7)", zIndex: 1000 }}>
          <div className="badge-pop" style={{ background: COLORS.bgAlt, borderRadius: 20, padding: "28px 36px", textAlign: "center", border: `2px solid ${COLORS.amber}`, boxShadow: `0 0 40px ${COLORS.amber}30` }}>
            <div style={{ fontSize: 52, marginBottom: 10 }}>{showBadge.icon}</div>
            <div style={{ fontFamily: "'JetBrains Mono'", fontWeight: 800, color: COLORS.amber, fontSize: 16, marginBottom: 4 }}>{i.badgeUnlocked}</div>
            <div style={{ fontWeight: 700, color: COLORS.text, fontSize: 15 }}>{t(showBadge.name, lang)}</div>
            <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 11, marginTop: 4 }}>{t(showBadge.desc, lang)}</div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 540, margin: "0 auto", padding: "16px 16px 80px" }}>
        {/* Header + Lang toggle */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 4 }}>
          <button onClick={() => setLang(l => l === "de" ? "en" : "de")} style={{
            background: COLORS.bgAlt, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "4px 10px",
            cursor: "pointer", fontFamily: "'JetBrains Mono'", fontSize: 11, fontWeight: 600, color: COLORS.cyan,
          }}>{i.lang}</button>
        </div>

        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div style={{ fontSize: 28 }}>⌨️</div>
          <h1 style={{ fontFamily: "'JetBrains Mono'", fontWeight: 800, fontSize: 20, background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.purple})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 2 }}>{i.title}</h1>
          <p style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 11 }}>{i.subtitle}</p>
        </div>

        {/* XP bar */}
        <div style={{ background: COLORS.bgAlt, borderRadius: 12, padding: "12px 16px", border: `1px solid ${COLORS.border}`, marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 24 }} className="float">{level.icon}</span>
              <div>
                <div style={{ fontFamily: "'JetBrains Mono'", fontWeight: 700, color: COLORS.amber, fontSize: 13 }}>{level.label}</div>
                <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 11 }}>{state.xp} XP</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 10 }}>{i.quests.toUpperCase()}</div>
                <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{completedCount}/{totalQuests}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 10 }}>BADGES</div>
                <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.text, fontSize: 13, fontWeight: 600 }}>{state.badges.length}/{BADGES.length}</div>
              </div>
            </div>
          </div>
          <div style={{ background: COLORS.bg, borderRadius: 6, height: 8, overflow: "hidden" }}>
            <div style={{ width: `${progress}%`, height: "100%", borderRadius: 6, background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.purple})`, transition: "width 0.5s ease" }} />
          </div>
          {nextLevel && (
            <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 10, marginTop: 4, textAlign: "right" }}>
              {nextLevel.minXP - state.xp} {i.xpUntil} {nextLevel.icon} {nextLevel.label}
            </div>
          )}
        </div>

        {/* Nav */}
        <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
          {[["map", `🗺️ ${i.questMap}`], ["badges", `🏅 ${i.badges} (${state.badges.length})`]].map(([v, label]) => (
            <button key={v} onClick={() => { setView(v); setSelectedQuest(null); }} style={{
              flex: 1, padding: "8px 0", border: "none", borderRadius: 8, cursor: "pointer",
              fontFamily: "'JetBrains Mono'", fontSize: 12, fontWeight: 600,
              background: view === v ? COLORS.blue : COLORS.bgAlt, color: view === v ? "#fff" : COLORS.textDim, transition: "all 0.2s",
            }}>{label}</button>
          ))}
        </div>

        {/* Map view */}
        {view === "map" && !selectedQuest && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {WEEKS.map((week, wi) => {
              const wc = weekColor(week);
              const weekOpen = wi === 0 || WEEKS[wi - 1].days.every((_, di) => isDayDone(wi - 1, di));
              const weekDone = week.days.every((_, di) => isDayDone(wi, di));
              return (
                <div key={wi} style={{ background: COLORS.bgAlt, borderRadius: 12, overflow: "hidden", border: `1px solid ${weekDone ? wc : COLORS.border}`, opacity: weekOpen ? 1 : 0.5, transition: "all 0.3s" }}>
                  <div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${COLORS.border}`, background: weekDone ? `${wc}15` : "transparent" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 22 }}>{week.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, color: wc, fontSize: 14 }}>{i.week} {wi + 1}</div>
                        <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 11 }}>{t(week.title, lang)}</div>
                      </div>
                    </div>
                    {weekDone && <span style={{ fontSize: 18 }}>✅</span>}
                  </div>
                  <div style={{ padding: 8, display: "flex", flexDirection: "column", gap: 4 }}>
                    {week.days.map((day, di) => {
                      const open = isDayOpen(wi, di);
                      const done = isDayDone(wi, di);
                      const p = dayProgress(wi, di);
                      return (
                        <button key={di} onClick={() => open && setSelectedQuest({ wi, di })} style={{
                          display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px",
                          border: "none", borderRadius: 8, cursor: open ? "pointer" : "default", width: "100%", textAlign: "left",
                          background: done ? `${wc}10` : "transparent", transition: "all 0.2s",
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div style={{
                              width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                              fontSize: 12, fontWeight: 700, fontFamily: "'JetBrains Mono'",
                              background: done ? wc : open ? COLORS.border : `${COLORS.border}50`,
                              color: done ? COLORS.bg : open ? COLORS.text : COLORS.textDim,
                            }}>{done ? "✓" : open ? di + 1 : "🔒"}</div>
                            <div>
                              <div style={{ fontWeight: 600, color: open ? COLORS.text : COLORS.textDim, fontSize: 13 }}>{t(day.title, lang)}</div>
                              <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 10 }}>{t(day.desc, lang)}</div>
                            </div>
                          </div>
                          {open && <div style={{ fontFamily: "'JetBrains Mono'", fontSize: 11, color: done ? wc : COLORS.textDim }}>{p.done}/{p.total}</div>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Day quests view */}
        {view === "map" && selectedQuest && (() => {
          const { wi, di } = selectedQuest;
          const week = WEEKS[wi];
          const day = week.days[di];
          const wc = weekColor(week);
          return (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <button onClick={() => { setSelectedQuest(null); setQuizAnswer(null); }} style={{ background: "none", border: "none", color: COLORS.textDim, cursor: "pointer", fontFamily: "'JetBrains Mono'", fontSize: 12, textAlign: "left", padding: "4px 0" }}>{i.backToMap}</button>
              <div style={{ padding: "12px 16px", background: COLORS.bgAlt, borderRadius: 12, border: `1px solid ${wc}40`, marginBottom: 8 }}>
                <div style={{ fontWeight: 700, color: wc, fontSize: 16 }}>{t(day.title, lang)}</div>
                <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 11 }}>{t(day.desc, lang)}</div>
              </div>
              {day.quests.map((quest, qi) => {
                const done = state.completedQuests[qKey(wi, di, qi)];
                const active = !done && (qi === 0 || state.completedQuests[qKey(wi, di, qi - 1)]);
                const qAnswer = typeof quest.answer === "object" ? t(quest.answer, lang) : quest.answer;
                const qOptions = quest.options ? (Array.isArray(quest.options) ? quest.options : (quest.options[lang] || quest.options.en)) : [];
                return (
                  <div key={qi} className={shakeWrong && quizAnswer === "wrong" ? "shake" : ""} style={{
                    background: done ? `${COLORS.green}10` : active ? COLORS.bgAlt : `${COLORS.bgAlt}80`,
                    borderRadius: 10, padding: "12px 14px",
                    border: `1px solid ${done ? COLORS.green + "40" : active ? wc + "40" : COLORS.border + "40"}`,
                    opacity: done || active ? 1 : 0.5, transition: "all 0.3s",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 16 }}>{done ? "✅" : quest.type === "learn" ? "📖" : quest.type === "quiz" ? "❓" : "🎯"}</span>
                        <span style={{ fontWeight: 600, color: COLORS.text, fontSize: 13 }}>{i[quest.type]}</span>
                      </div>
                      <span style={{ fontFamily: "'JetBrains Mono'", fontSize: 11, fontWeight: 700, color: done ? COLORS.green : COLORS.amber, background: done ? `${COLORS.green}15` : `${COLORS.amber}15`, padding: "2px 8px", borderRadius: 20 }}>+{quest.xp} XP</span>
                    </div>

                    {quest.type === "learn" && (
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <code style={{ fontFamily: "'JetBrains Mono'", fontSize: 13, fontWeight: 700, color: COLORS.blue, background: `${COLORS.blue}15`, padding: "3px 8px", borderRadius: 6 }}>{quest.shortcut}</code>
                          <span style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 12, marginLeft: 10 }}>{t(quest.action, lang)}</span>
                        </div>
                        {!done && active && (
                          <button onClick={() => completeQuest(wi, di, qi, quest.xp)} style={{ background: COLORS.green, border: "none", color: COLORS.bg, padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontFamily: "'JetBrains Mono'", fontSize: 11, fontWeight: 700 }}>{i.learned}</button>
                        )}
                      </div>
                    )}

                    {quest.type === "quiz" && !done && active && (
                      <div>
                        <div style={{ color: COLORS.text, fontSize: 13, marginBottom: 10 }}>{t(quest.question, lang)}</div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                          {qOptions.map((opt, oi) => (
                            <button key={oi} onClick={() => { setQuizAnswer(null); handleQuiz(wi, di, qi, opt, qAnswer); }} style={{
                              padding: "8px 10px", border: `1px solid ${COLORS.border}`, borderRadius: 8,
                              background: quizAnswer === "correct" && opt === qAnswer ? COLORS.green : COLORS.bgAlt,
                              color: quizAnswer === "correct" && opt === qAnswer ? COLORS.bg : COLORS.text,
                              cursor: "pointer", fontFamily: "'JetBrains Mono'", fontSize: 11, transition: "all 0.2s",
                            }}>{opt}</button>
                          ))}
                        </div>
                        {quizAnswer === "wrong" && <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.red, fontSize: 11, marginTop: 8, textAlign: "center" }}>{i.tryAgain}</div>}
                      </div>
                    )}
                    {quest.type === "quiz" && done && <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.green, fontSize: 12 }}>✓ {qAnswer}</div>}

                    {quest.type === "challenge" && (
                      <div>
                        <div style={{ color: COLORS.text, fontSize: 13, marginBottom: done ? 0 : 10 }}>{t(quest.text, lang)}</div>
                        {!done && active && (
                          <button onClick={() => completeQuest(wi, di, qi, quest.xp)} style={{
                            background: `linear-gradient(135deg, ${COLORS.amber}, ${COLORS.red})`,
                            border: "none", color: "#fff", padding: "8px 16px", borderRadius: 8,
                            cursor: "pointer", fontFamily: "'JetBrains Mono'", fontSize: 12, fontWeight: 700, width: "100%",
                          }}>{i.challengeDone}</button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })()}

        {/* Badges view */}
        {view === "badges" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {BADGES.map(badge => {
              const earned = state.badges.includes(badge.id);
              return (
                <div key={badge.id} style={{
                  background: earned ? `${COLORS.amber}10` : COLORS.bgAlt,
                  border: `1px solid ${earned ? COLORS.amber + "40" : COLORS.border}`,
                  borderRadius: 12, padding: 14, textAlign: "center", opacity: earned ? 1 : 0.4, transition: "all 0.3s",
                }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{badge.icon}</div>
                  <div style={{ fontWeight: 700, color: earned ? COLORS.amber : COLORS.textDim, fontSize: 12 }}>{t(badge.name, lang)}</div>
                  <div style={{ fontFamily: "'JetBrains Mono'", color: COLORS.textDim, fontSize: 10 }}>{t(badge.desc, lang)}</div>
                </div>
              );
            })}
          </div>
        )}

        {/* Reset */}
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button onClick={() => { if (confirm(i.resetConfirm)) { setState(defaultState()); setSelectedQuest(null); setQuizAnswer(null); } }} style={{
            background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "6px 14px",
            cursor: "pointer", fontFamily: "'JetBrains Mono'", fontSize: 10, color: COLORS.textDim,
          }}>{i.reset}</button>
        </div>
      </div>
    </div>
  );
}
