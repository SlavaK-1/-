export function filterTasks(tasks, { subject = "", topic = "", level = 0, query = "" } = {}) {
  const q = query.trim().toLowerCase();
  return tasks.filter(t =>
    (!subject || t.subject === subject) &&
    (!topic || t.topic === topic) &&
    (!level || t.level === Number(level)) &&
    (!q || t.statement.toLowerCase().includes(q) || t.title.toLowerCase().includes(q))
  );
}

export function topicsOf(tasks) {
  return [...new Set(tasks.map(t => t.topic))].sort((a, b) => a.localeCompare(b, "ru"));
}

export function countByTopic(tasks) {
  return tasks.reduce((acc, t) => {
    acc[t.topic] = (acc[t.topic] ?? 0) + 1;
    return acc;
  }, {});
}

export function averageLevel(tasks) {
  if (!tasks.length) return 0;
  const sum = tasks.reduce((acc, t) => acc + t.level, 0);
  return Number((sum / tasks.length).toFixed(1));
}

export function sortedTasks(tasks) {
  return [...tasks].sort((a, b) => a.level - b.level || a.id - b.id);
}

export function report(tasks) {
  return Object.entries(countByTopic(tasks))
    .map(([topic, count]) => {
      const avg = averageLevel(tasks.filter(t => t.topic === topic));
      return `${topic}: ${count} шт. (ср. уровень ${avg})`;
    })
    .join("; ");
}

export function levelName(level) {
  switch (Number(level)) {
    case 1: return "базовый";
    case 2: return "средний";
    case 3: return "повышенный";
    default: return "неизвестный";
  }
}

export function grade(percent) {
  if (percent >= 90) return 10;
  else if (percent >= 80) return 9;
  else if (percent >= 70) return 8;
  else if (percent >= 60) return 7;
  else if (percent >= 50) return 6;
  else if (percent >= 40) return 5;
  else if (percent >= 30) return 4;
  else if (percent >= 20) return 3;
  else if (percent >= 10) return 2;
  else return 1;
}

export function makeHeatTask(id) {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[randInt(0, arr.length - 1)];

  const generators = [
    // 1. Нагревание (базовый)
    () => {
      const m = randInt(1, 10);
      const dt = randInt(10, 80);
      const qKJ = (4200 * m * dt) / 1000;
      return {
        id,
        subject: "physics",
        topic: "нагревание",
        level: 1,
        title: "Нагревание воды (вариант)",
        statement: `Какое количество теплоты нужно для нагревания ${m} кг воды на ${dt} °C? c = 4200 Дж/(кг·°C). Ответ — в кДж.`,
        answer: { value: Number(qKJ.toFixed(2)), unit: "кДж", tolerance: 0.01 },
        hint: "Q = c · m · Δt / 1000",
        solution: `Q = 4200 · ${m} · ${dt} / 1000 = ${qKJ} кДж`,
      };
    },

    // 2. Плавление (базовый)
    () => {
      const substances = [
        { name: "льда", lambda: 340 },
        { name: "свинца", lambda: 25 },
        { name: "олова", lambda: 59 },
      ];
      const sub = pick(substances);
      const m = randInt(2, 12);
      const qKJ = sub.lambda * m;
      return {
        id,
        subject: "physics",
        topic: "плавление",
        level: 1,
        title: `Плавление ${sub.name} (вариант)`,
        statement: `Какое количество теплоты необходимо для плавления ${m} кг ${sub.name} при температуре плавления? λ = ${sub.lambda} кДж/кг. Ответ — в кДж.`,
        answer: { value: Number(qKJ.toFixed(2)), unit: "кДж", tolerance: 0.01 },
        hint: "Q = λ · m",
        solution: `Q = ${sub.lambda} · ${m} = ${qKJ} кДж`,
      };
    },

    // 3. Парообразование (базовый)
    () => {
      const m = randInt(1, 8);
      const L = 2300;
      const qKJ = L * m;
      return {
        id,
        subject: "physics",
        topic: "парообразование",
        level: 1,
        title: "Испарение воды (вариант)",
        statement: `Сколько теплоты потребуется, чтобы превратить в пар ${m} кг воды, взятой при температуре кипения? L = 2300 кДж/кг. Ответ — в кДж.`,
        answer: { value: Number(qKJ.toFixed(2)), unit: "кДж", tolerance: 0.01 },
        hint: "Q = L · m",
        solution: `Q = 2300 · ${m} = ${qKJ} кДж`,
      };
    },

    // 4. Конденсация (средний)
    () => {
      const m = randInt(2, 9);
      const L = 2300;
      const qMJ = (L * m) / 1000;
      return {
        id,
        subject: "physics",
        topic: "конденсация",
        level: 2,
        title: "Конденсация водяного пара (вариант)",
        statement: `Какое количество теплоты выделится при конденсации ${m} кг водяного пара при температуре 100 °C? L = 2,3 МДж/кг. Ответ — в МДж.`,
        answer: { value: Number(qMJ.toFixed(2)), unit: "МДж", tolerance: 0.01 },
        hint: "Q = L · m (при конденсации теплота выделяется)",
        solution: `Q = 2,3 · ${m} = ${qMJ.toFixed(2)} МДж`,
      };
    },

    // 5. Сгорание топлива (базовый)
    () => {
      const fuels = [
        { name: "каменного угля", q: 27 },
        { name: "бензина", q: 46 },
        { name: "природного газа", q: 44 },
        { name: "дров", q: 10 },
      ];
      const fuel = pick(fuels);
      const m = randInt(2, 15);
      const qMJ = fuel.q * m;
      return {
        id,
        subject: "physics",
        topic: "сгорание",
        level: 1,
        title: `Сгорание ${fuel.name} (вариант)`,
        statement: `Сколько теплоты выделится при полном сгорании ${m} кг ${fuel.name}? q = ${fuel.q} МДж/кг. Ответ — в МДж.`,
        answer: { value: Number(qMJ.toFixed(2)), unit: "МДж", tolerance: 0.01 },
        hint: "Q = q · m",
        solution: `Q = ${fuel.q} · ${m} = ${qMJ} МДж`,
      };
    },

    // 6. КПД нагревателя (средний)
    () => {
      const m = randInt(2, 6);
      const dt = randInt(20, 60);
      const eta = pick([40, 50, 60, 80]);
      const qUsefulKJ = (4200 * m * dt) / 1000;
      const qSpentKJ = qUsefulKJ / (eta / 100);
      return {
        id,
        subject: "physics",
        topic: "КПД",
        level: 2,
        title: "КПД нагревателя (вариант)",
        statement: `Нагреватель с КПД ${eta}% нагрел ${m} кг воды на ${dt} °C (c = 4200 Дж/(кг·°C)). Какое количество теплоты затратил нагреватель? Ответ — в кДж.`,
        answer: { value: Number(qSpentKJ.toFixed(2)), unit: "кДж", tolerance: 0.1 },
        hint: "η = (Q_полезн / Q_затрач) · 100%, откуда Q_затрач = (c · m · Δt) / η",
        solution: `Q_полезн = 4,2 · ${m} · ${dt} = ${qUsefulKJ.toFixed(2)} кДж; Q_затрач = ${qUsefulKJ.toFixed(2)} / ${(eta / 100)} = ${qSpentKJ.toFixed(2)} кДж`,
      };
    },

    // 7. Тепловой баланс (повышенный)
    () => {
      const m1 = randInt(2, 6);
      const m2 = randInt(2, 6);
      const t1 = randInt(10, 30);
      const t2 = randInt(60, 90);
      const tMix = (m1 * t1 + m2 * t2) / (m1 + m2);
      return {
        id,
        subject: "physics",
        topic: "баланс",
        level: 3,
        title: "Смешивание холодной и горячей воды (вариант)",
        statement: `Смешали ${m1} кг воды при температуре ${t1} °C и ${m2} кг воды при температуре ${t2} °C. Найдите установившуюся температуру смеси (потерями пренебречь). Ответ — в °C.`,
        answer: { value: Number(tMix.toFixed(2)), unit: "°C", tolerance: 0.05 },
        hint: "c·m₁·(t − t₁) = c·m₂·(t₂ − t), откуда t = (m₁·t₁ + m₂·t₂) / (m₁ + m₂)",
        solution: `t = (${m1}·${t1} + ${m2}·${t2}) / (${m1} + ${m2}) = ${tMix.toFixed(2)} °C`,
      };
    },
  ];

  return pick(generators)();
}
