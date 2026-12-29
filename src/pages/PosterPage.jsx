import { useState, useEffect } from "react";
import MathFormula from "../components/MathFormula";

const TRANSFER_MODES = [
  {
    id: "conduction",
    title: "Теплопроводность",
    medium: "Твёрдые тела",
    massTransfer: "Не происходит",
    mechanism: "Колебания частиц",
    desc: "Энергия передаётся от нагретого конца стержня к холодному за счёт взаимодействия колеблющихся частиц. Само вещество не перемещается.",
  },
  {
    id: "convection",
    title: "Конвекция",
    medium: "Жидкости и газы",
    massTransfer: "Происходит (струями)",
    mechanism: "Перемешивание слоёв",
    desc: "Тёплые, менее плотные слои жидкости или газа поднимаются вверх, а холодные опускаются вниз к источнику тепла.",
  },
  {
    id: "radiation",
    title: "Излучение",
    medium: "Любая среда и вакуум",
    massTransfer: "Не происходит",
    mechanism: "Электромагнитные волны",
    desc: "Передача тепловой энергии невидимыми инфракрасными лучами. Единственный способ, которым тепло доходит от Солнца до Земли.",
  },
];

function getGraphPoint(q) {
  if (q <= 42) {
    const t = -20 + (q / 42) * 20;
    const x = 40 + (q / 42) * 30;
    const y = 215 - ((t + 20) / 20) * 25;
    return { x, y, t, state: "Твёрдое тело (лёд)", formula: "Q = c_1 \\cdot m \\cdot \\Delta t" };
  }
  if (q <= 382) {
    const x = 70 + ((q - 42) / 340) * 90;
    return { x, y: 190, t: 0, state: "Плавление (лёд + вода)", formula: "Q = \\lambda \\cdot m" };
  }
  if (q <= 802) {
    const t = ((q - 382) / 420) * 100;
    const x = 160 + ((q - 382) / 420) * 100;
    const y = 190 - (t / 100) * 130;
    return { x, y, t, state: "Жидкость (вода)", formula: "Q = c_2 \\cdot m \\cdot \\Delta t" };
  }
  if (q <= 3062) {
    const x = 260 + ((q - 802) / 2260) * 280;
    return { x, y: 60, t: 100, state: "Кипение (вода + пар)", formula: "Q = L \\cdot m" };
  }
  const t = 100 + ((q - 3062) / 48) * 20;
  const x = 540 + ((q - 3062) / 48) * 25;
  const y = 60 - ((t - 100) / 20) * 25;
  return { x, y, t, state: "Газ (водяной пар)", formula: "Q = c_3 \\cdot m \\cdot \\Delta t" };
}

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "1. Каким способом энергия передаётся от Солнца к Земле?",
    options: ["Теплопроводностью", "Конвекцией", "Излучением"],
    correctIndex: 2,
  },
  {
    id: 2,
    question: "2. Как изменяется температура чистого кристаллического вещества во время плавления?",
    options: ["Постоянно растёт", "Остаётся неизменной", "Сначала падает, потом растёт"],
    correctIndex: 1,
  },
  {
    id: 3,
    question: "3. По какой формуле вычисляется количество теплоты при полном сгорании топлива?",
    options: ["Q = q · m", "Q = λ · m", "Q = c · m · Δt"],
    correctIndex: 0,
  },
];

export default function PosterPage() {
  const [activeTab, setActiveTab] = useState("transfer");
  const [modeIndex, setModeIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [tick, setTick] = useState(0);
  const [heatQ, setHeatQ] = useState(610);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    if (!isPlaying || activeTab !== "transfer") return;
    const timer = setInterval(() => setTick((t) => (t + 1) % 60), 60);
    return () => clearInterval(timer);
  }, [isPlaying, activeTab]);

  const currentMode = TRANSFER_MODES[modeIndex];
  const point = getGraphPoint(heatQ);

  const handleAnswer = (questionId, optionIndex) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const score = QUIZ_QUESTIONS.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <section aria-labelledby="poster-heading">
      <div className="formulas-intro">
        <h2 id="poster-heading" style={{ marginTop: 0 }}>
          Интерактивный плакат «Тепловые явления»
        </h2>
        <p style={{ marginBottom: 0 }}>
          Выбирайте способы теплопередачи, двигайте ползунок на графике нагревания и проверяйте себя в тесте.
        </p>
      </div>

      <div className="poster-tabs" role="tablist">
        <button
          type="button"
          className={`btn ${activeTab === "transfer" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => setActiveTab("transfer")}
        >
          1. Виды теплопередачи
        </button>
        <button
          type="button"
          className={`btn ${activeTab === "states" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => setActiveTab("states")}
        >
          2. График нагревания t(Q)
        </button>
        <button
          type="button"
          className={`btn ${activeTab === "formulas" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => setActiveTab("formulas")}
        >
          3. Формулы теплоты
        </button>
        <button
          type="button"
          className={`btn ${activeTab === "quiz" ? "btn-primary" : "btn-ghost"}`}
          onClick={() => setActiveTab("quiz")}
        >
          4. Мини-тест
        </button>
      </div>
      {activeTab === "transfer" && (
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".5rem", marginBottom: "1rem" }}>
            <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
              {TRANSFER_MODES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  className={`btn ${modeIndex === idx ? "btn-primary" : "btn-ghost"}`}
                  onClick={() => setModeIndex(idx)}
                >
                  {m.title}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-ghost" onClick={() => setIsPlaying((p) => !p)}>
              {isPlaying ? "⏸ Пауза" : "▶ Старт"}
            </button>
          </div>

          <svg viewBox="0 0 600 180" style={{ width: "100%", maxHeight: "220px", background: "var(--amber-50)", borderRadius: "6px", border: "1px solid var(--line)" }}>
            <defs>
              <linearGradient id="rodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset={`${Math.min(100, 20 + (tick % 60) * 1.3)}%`} stopColor="#f97316" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            <g opacity={modeIndex === 0 ? 1 : 0.35} style={{ cursor: "pointer" }} onClick={() => setModeIndex(0)}>
              <path d="M28,105 Q18,85 28,65 Q38,85 28,105 Z" fill="#dc2626" />
              <rect x="42" y="72" width="135" height="26" rx="13" fill="url(#rodGrad)" />
              {[0, 1, 2, 3, 4].map((i) => {
                const offset = Math.sin((tick + i * 8) * 0.4) * (4 - i * 0.6);
                return <circle key={i} cx={60 + i * 25 + offset} cy={85} r="5" fill="#fff" opacity="0.85" />;
              })}
              <circle cx="110" cy="145" r="5" fill={modeIndex === 0 ? "#ea580c" : "#9a3412"} />
            </g>

            <g opacity={modeIndex === 1 ? 1 : 0.35} style={{ cursor: "pointer" }} onClick={() => setModeIndex(1)}>
              <rect x="245" y="35" width="110" height="90" rx="8" fill="rgba(59,130,246,0.12)" stroke="#0284c7" strokeWidth="2" />
              <rect x="265" y="130" width="70" height="6" rx="3" fill="#ea580c" />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const angle = ((tick * 6 + i * 60) * Math.PI) / 180;
                const cx = 300 + Math.cos(angle) * 26;
                const cy = 80 + Math.sin(angle) * 32;
                const isHot = Math.cos(angle) < 0;
                return <circle key={i} cx={cx} cy={cy} r="4.5" fill={isHot ? "#ea580c" : "#0284c7"} />;
              })}
              <circle cx="300" cy="145" r="5" fill={modeIndex === 1 ? "#ea580c" : "#9a3412"} />
            </g>

            <g opacity={modeIndex === 2 ? 1 : 0.35} style={{ cursor: "pointer" }} onClick={() => setModeIndex(2)}>
              <circle cx="445" cy="52" r="18" fill="#f97316" />
              <rect x="525" y="88" width="24" height="38" rx="4" fill="#7c3aed" />
              {[0, 1, 2].map((line) => {
                const shift = (tick * 2) % 16;
                return (
                  <line
                    key={line}
                    x1={462 + line * 4}
                    y1={66 - line * 4}
                    x2={522 + line * 4}
                    y2={104 - line * 4}
                    stroke="#ea580c"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    strokeDashoffset={-shift}
                  />
                );
              })}
              <circle cx="495" cy="145" r="5" fill={modeIndex === 2 ? "#ea580c" : "#9a3412"} />
            </g>
          </svg>

          <div className="formula-grid" style={{ marginTop: "1rem" }}>
            <div className="f-card">
              <span className="no">Среда переноса</span>
              <h3>{currentMode.medium}</h3>
            </div>
            <div className="f-card">
              <span className="no">Перенос вещества</span>
              <h3>{currentMode.massTransfer}</h3>
            </div>
            <div className="f-card">
              <span className="no">Механизм</span>
              <h3>{currentMode.mechanism}</h3>
            </div>
          </div>

          <p className="statement" style={{ marginTop: "1rem", marginBottom: 0 }}>
            {currentMode.desc}
          </p>
        </div>
      )}

      {activeTab === "states" && (
        <div className="card">
          <h3 style={{ marginTop: 0 }}>График нагревания и изменения агрегатных состояний (для 1 кг воды)</h3>

          <svg viewBox="0 0 600 245" style={{ width: "100%", background: "var(--amber-50)", borderRadius: "6px", border: "1px solid var(--line)" }}>
            <line x1="40" y1="20" x2="40" y2="220" stroke="var(--fg-mute)" strokeWidth="1.5" />
            <line x1="40" y1="220" x2="580" y2="220" stroke="var(--fg-mute)" strokeWidth="1.5" />
            <text x="12" y="25" fontSize="12" fill="var(--fg-mute)">t, °C</text>
            <text x="535" y="238" fontSize="12" fill="var(--fg-mute)">Q, кДж</text>

            <text x="8" y="64" fontSize="11" fill="var(--fg-mute)">100°</text>
            <text x="18" y="194" fontSize="11" fill="var(--fg-mute)">0°</text>

            <polyline
              fill="none"
              stroke="#0284c7"
              strokeWidth="3"
              points="40,215 70,190 160,190 260,60"
            />
            <line x1="260" y1="60" x2="540" y2="60" stroke="#ea580c" strokeWidth="3.5" />
            <line x1="540" y1="60" x2="565" y2="35" stroke="#0284c7" strokeWidth="3" />

            <text x="82" y="182" fontSize="12" fill="var(--fg)">Плавление</text>
            <text x="370" y="50" fontSize="12" fill="var(--fg)">Кипение</text>

            <line x1={point.x} y1="20" x2={point.x} y2="220" stroke="var(--accent-2)" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx={point.x} cy={point.y} r="6" fill="var(--accent-2)" />
          </svg>

          <div style={{ margin: "1rem 0" }}>
            <label htmlFor="heat-slider" style={{ display: "block", fontWeight: 700, marginBottom: ".4rem" }}>
              Передвигайте ползунок подведённой теплоты Q: {heatQ} кДж
            </label>
            <input
              id="heat-slider"
              type="range"
              min="0"
              max="3110"
              value={heatQ}
              onChange={(e) => setHeatQ(Number(e.target.value))}
              style={{ width: "100%", maxWidth: "100%", accentColor: "var(--orange-600)" }}
            />
          </div>

          <div className="formula-grid">
            <div className="f-card">
              <span className="no">Температура</span>
              <h3>{point.t.toFixed(1).replace(".", ",")} °C</h3>
            </div>
            <div className="f-card">
              <span className="no">Состояние вещества</span>
              <h3>{point.state}</h3>
            </div>
            <div className="f-card">
              <span className="no">Формула участка</span>
              <div style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: ".3rem" }}>
                <MathFormula tex={point.formula} />
              </div>
            </div>
          </div>
        </div>
      )}
      {activeTab === "formulas" && (
        <div className="formula-grid">
          <div className="f-card">
            <span className="no">Формула №1 · Нагревание / охлаждение</span>
            <MathFormula block tex="Q = c \cdot m \cdot (t_2 - t_1)" />
            <p className="note">
              <strong>c</strong> — удельная теплоёмкость <MathFormula tex="\left(\frac{\text{Дж}}{\text{кг} \cdot ^\circ\text{C}}\right)" />, <strong>m</strong> — масса (кг), <strong>t₁, t₂</strong> — начальная и конечная температуры (°С).
            </p>
          </div>

          <div className="f-card">
            <span className="no">Формула №2 · Плавление / кристаллизация</span>
            <MathFormula block tex="Q = \lambda \cdot m" />
            <p className="note">
              <strong>λ</strong> — удельная теплота плавления <MathFormula tex="\left(\frac{\text{Дж}}{\text{кг}}\right)" />, <strong>m</strong> — масса вещества (кг). Справедлива при температуре плавления.
            </p>
          </div>

          <div className="f-card">
            <span className="no">Формула №3 · Парообразование / конденсация</span>
            <MathFormula block tex="Q = L \cdot m" />
            <p className="note">
              <strong>L</strong> — удельная теплота парообразования <MathFormula tex="\left(\frac{\text{Дж}}{\text{кг}}\right)" />, <strong>m</strong> — масса пара или жидкости (кг). Справедлива при кипении.
            </p>
          </div>

          <div className="f-card">
            <span className="no">Формула №4 · Сгорание топлива</span>
            <MathFormula block tex="Q = q \cdot m" />
            <p className="note">
              <strong>q</strong> — удельная теплота сгорания топлива <MathFormula tex="\left(\frac{\text{Дж}}{\text{кг}}\right)" />, <strong>m</strong> — масса сгоревшего топлива (кг).
            </p>
          </div>
        </div>
      )}

      {activeTab === "quiz" && (
        <div>
          <div className="cards" style={{ marginBottom: "1rem" }}>
            {QUIZ_QUESTIONS.map((q) => {
              const userAnswer = answers[q.id];
              const isAnswered = userAnswer !== undefined;
              const isCorrect = userAnswer === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className={`card ${isAnswered ? (isCorrect ? "correct" : "wrong") : ""}`}
                >
                  <h3>{q.question}</h3>
                  <div className="opts">
                    {q.options.map((opt, idx) => {
                      let badge = "";
                      if (isAnswered) {
                        if (idx === q.correctIndex) badge = " ✓";
                        else if (idx === userAnswer) badge = " ✗";
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          className="opt"
                          disabled={isAnswered}
                          onClick={() => handleAnswer(q.id, idx)}
                          style={{
                            textAlign: "left",
                            fontWeight: isAnswered && idx === q.correctIndex ? "700" : "400",
                          }}
                        >
                          {opt}
                          {badge}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className={`result ${isCorrect ? "correct" : "wrong"}`}>
                      {isCorrect
                        ? "Верно!"
                        : `Неверно. Правильный ответ: ${q.options[q.correctIndex]}`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="filters-bar" style={{ justifyContent: "space-between" }}>
            <span>
              Правильных ответов: <strong>{score}</strong> из <strong>{QUIZ_QUESTIONS.length}</strong>
            </span>
            <button type="button" className="btn btn-ghost" onClick={() => setAnswers({})}>
              Пройти заново
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
