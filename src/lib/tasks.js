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
  const m = Math.floor(Math.random() * 10) + 1;
  const dt = Math.floor(Math.random() * 71) + 10;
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
    solution: `Q = 4200 · ${m} · ${dt} / 1000 = ${qKJ} кДж`
  };
}
