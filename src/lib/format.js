export function formatTime(seconds) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

export function calcAccuracy(attempts) {
  if (!attempts.length) return 0;
  const okCount = attempts.filter((a) => a.ok).length;
  return Math.round((okCount / attempts.length) * 100);
}
