import { useState } from "react";
import MathFormula from "../components/MathFormula";

const MINDMAP_DATA = [
  {
    id: "energy",
    title: "Внутренняя энергия (U)",
    color: "#ea580c",
    x: 170,
    y: 75,
    summary: "Сумма кинетической энергии теплового движения всех молекул тела и потенциальной энергии их взаимодействия.",
    formula: "U = E_{\\text{к}} + E_{\\text{п}}",
    children: [
      {
        id: "energy-temp",
        title: "Зависимость от T",
        detail: "При повышении температуры скорость движения молекул возрастает, следовательно, внутренняя энергия тела увеличивается.",
      },
      {
        id: "energy-work",
        title: "Совершение работы",
        detail: "Если над телом совершают работу (трение, сжатие), его внутренняя энергия растёт. Если само тело совершает работу (расширение газа) — уменьшается.",
      },
      {
        id: "energy-heat",
        title: "Теплопередача",
        detail: "Процесс изменения внутренней энергии без совершения работы над телом или самим телом (от более нагретого к менее нагретому).",
      },
    ],
  },
  {
    id: "transfer",
    title: "Виды теплопередачи",
    color: "#dc2626",
    x: 630,
    y: 75,
    summary: "Три физических способа передачи тепловой энергии от тел с более высокой температурой к телам с более низкой.",
    formula: "Q > 0 \\text{ (нагрев)} \\quad | \\quad Q < 0 \\text{ (охлаждение)}",
    children: [
      {
        id: "tr-cond",
        title: "Теплопроводность",
        detail: "Передача энергии при взаимодействии частиц без переноса самого вещества. Максимальна у металлов, минимальна у газов и вакуума.",
      },
      {
        id: "tr-conv",
        title: "Конвекция",
        detail: "Перенос энергии самими струями жидкости или газа (тёплые слои поднимаются вверх, холодные опускаются вниз). Невозможна в твёрдых телах.",
      },
      {
        id: "tr-rad",
        title: "Излучение",
        detail: "Передача энергии электромагнитными волнами. Единственный способ, работающий в полном вакууме (тепло от Солнца).",
      },
    ],
  },
  {
    id: "states",
    title: "Агрегатные состояния",
    color: "#0284c7",
    x: 150,
    y: 325,
    summary: "Три основных состояния вещества, различающихся расположением, характером движения и силой взаимодействия молекул.",
    formula: "t_{\\text{пл}} = t_{\\text{крист}} \\quad | \\quad t_{\\text{кип}} = \\text{const}",
    children: [
      {
        id: "st-melt",
        title: "Плавление / Кристаллизация",
        detail: "Переход твёрдое тело ↔ жидкость. Происходит при постоянной температуре плавления (tпл) за счёт разрушения или построения кристаллической решётки.",
      },
      {
        id: "st-vap",
        title: "Парообразование / Конденсация",
        detail: "Переход жидкость ↔ газ. Испарение идёт с поверхности при любой температуре, а кипение — по всему объёму при температуре кипения.",
      },
    ],
  },
  {
    id: "formulas",
    title: "Количество теплоты (Q)",
    color: "#16a34a",
    x: 650,
    y: 325,
    summary: "Энергия, которую тело получает или отдаёт при теплопередаче. Измеряется в Джоулях (Дж).",
    formula: "Q_{\\text{отд}} + Q_{\\text{пол}} = 0",
    children: [
      {
        id: "f-heat",
        title: "Нагревание: Q = c·m·Δt",
        detail: "c — удельная теплоёмкость вещества (Дж/(кг·°С)), m — масса (кг), Δt = t₂ − t₁ — изменение температуры.",
      },
      {
        id: "f-phase",
        title: "Фазовые: Q = λ·m и Q = L·m",
        detail: "λ — удельная теплота плавления (Дж/кг), L — удельная теплота парообразования (Дж/кг).",
      },
      {
        id: "f-fuel",
        title: "Сгорание: Q = q·m",
        detail: "q — удельная теплота сгорания топлива (Дж/кг), показывающая, сколько теплоты выделится при полном сгорании 1 кг топлива.",
      },
    ],
  },
  {
    id: "engines",
    title: "Тепловые двигатели",
    color: "#7c3aed",
    x: 400,
    y: 365,
    summary: "Устройства, превращающие внутреннюю энергию топлива в механическую энергию (ДВС, паровая турбина, реактивный двигатель).",
    formula: "\\eta = \\frac{A_{\\text{п}}}{Q_1} \\cdot 100\\% = \\frac{Q_1 - Q_2}{Q_1} \\cdot 100\\%",
    children: [
      {
        id: "eng-parts",
        title: "3 обязательные части",
        detail: "Любой тепловой двигатель состоит из нагревателя (Q₁), рабочего тела (газ или пар) и холодильника (Q₂).",
      },
      {
        id: "eng-eff",
        title: "КПД двигателя (η)",
        detail: "Показывает, какая доля полученной от нагревателя энергии пошла на полезную работу. Всегда меньше 100%.",
      },
    ],
  },
];

export default function MindMapPage() {
  const [selectedBranchId, setSelectedBranchId] = useState("energy");
  const [selectedChildId, setSelectedChildId] = useState(null);

  const activeBranch =
    MINDMAP_DATA.find((b) => b.id === selectedBranchId) || MINDMAP_DATA[0];
  const activeChild = activeBranch.children.find((c) => c.id === selectedChildId);

  const handleSelectBranch = (branchId) => {
    setSelectedBranchId(branchId);
    setSelectedChildId(null);
  };

  return (
    <section aria-labelledby="mindmap-heading">
      <div className="formulas-intro">
        <h2 id="mindmap-heading" style={{ marginTop: 0 }}>
          Ментальная карта «Тепловые явления»
        </h2>
        <p style={{ marginBottom: 0 }}>
          Нажимайте на главные ветви схемы или кнопки подветвей, чтобы раскрыть определения, законы и формулы.
        </p>
      </div>

      <div className="card" style={{ marginBottom: "1.25rem", padding: ".8rem" }}>
        <svg
          viewBox="0 0 800 410"
          style={{
            width: "100%",
            height: "auto",
            background: "var(--amber-50)",
            borderRadius: "6px",
            border: "1px solid var(--line)",
          }}
        >
          {MINDMAP_DATA.map((branch) => {
            const isSelected = branch.id === selectedBranchId;
            return (
              <path
                key={branch.id}
                d={`M 400 200 Q ${(400 + branch.x) / 2} 200, ${branch.x} ${branch.y}`}
                fill="none"
                stroke={branch.color}
                strokeWidth={isSelected ? "4" : "2"}
                opacity={isSelected ? 1 : 0.45}
              />
            );
          })}

          <g>
            <rect
              x="295"
              y="172"
              width="210"
              height="56"
              rx="28"
              fill="var(--orange-600)"
              stroke="#fff"
              strokeWidth="3"
            />
            <text
              x="400"
              y="197"
              textAnchor="middle"
              fill="#fff"
              fontWeight="700"
              fontSize="14"
              fontFamily="system-ui, sans-serif"
            >
              ТЕПЛОВЫЕ ЯВЛЕНИЯ
            </text>
            <text
              x="400"
              y="215"
              textAnchor="middle"
              fill="#fef3c7"
              fontSize="11"
              fontFamily="system-ui, sans-serif"
            >
              Физика · 8 класс
            </text>
          </g>

          {MINDMAP_DATA.map((branch) => {
            const isSelected = branch.id === selectedBranchId;
            return (
              <g
                key={branch.id}
                style={{ cursor: "pointer" }}
                onClick={() => handleSelectBranch(branch.id)}
              >
                <rect
                  x={branch.x - 115}
                  y={branch.y - 22}
                  width="230"
                  height="44"
                  rx="10"
                  fill={isSelected ? branch.color : "var(--card)"}
                  stroke={branch.color}
                  strokeWidth={isSelected ? "3" : "2"}
                />
                <text
                  x={branch.x}
                  y={branch.y + 5}
                  textAnchor="middle"
                  fill={isSelected ? "#fff" : "var(--fg)"}
                  fontWeight="700"
                  fontSize="13"
                  fontFamily="system-ui, sans-serif"
                >
                  {branch.title}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="card" style={{ borderLeftColor: activeBranch.color }}>
        <div className="card-head">
          <span className="topic" style={{ color: activeBranch.color }}>
            Выбранный раздел
          </span>
        </div>
        <h3>{activeBranch.title}</h3>
        <p className="statement">{activeBranch.summary}</p>
        <MathFormula block tex={activeBranch.formula} />

        <h4 style={{ marginTop: "1rem", marginBottom: ".5rem" }}>
          Подветви раздела (нажмите для просмотра):
        </h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem", marginBottom: "1rem" }}>
          {activeBranch.children.map((child) => (
            <button
              key={child.id}
              type="button"
              className={`btn ${selectedChildId === child.id ? "btn-primary" : "btn-ghost"}`}
              onClick={() => setSelectedChildId(child.id)}
            >
              {child.title}
            </button>
          ))}
        </div>

        {activeChild && (
          <div className="formulas-intro" style={{ marginBottom: 0, borderLeftColor: activeBranch.color }}>
            <h4 style={{ marginTop: 0 }}>{activeChild.title}</h4>
            <p style={{ marginBottom: 0 }}>{activeChild.detail}</p>
          </div>
        )}
      </div>
    </section>
  );
}
