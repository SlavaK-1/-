export function parseAnswer(input) {
  if (input === null || input === undefined) return NaN;
  const normalized = String(input)
    .trim()
    .replace(/\s+/g, "")
    .replace(",", ".");
  if (normalized === "") return NaN;
  return Number(normalized);
}

export function checkNumeric(input, expected, tolerance = 0.01) {
  const value = parseAnswer(input);
  if (Number.isNaN(value)) return { ok: false, reason: "not-a-number", value };
  const limit = expected === 0 ? tolerance : Math.abs(expected) * tolerance;
  const ok = Math.abs(value - expected) <= limit;
  return { ok, reason: ok ? "correct" : "wrong", value };
}

export function checkText(input, expected) {
  const norm = (s) => String(s).trim().toLowerCase().replace(/\s+/g, " ");
  const ok = norm(input) === norm(expected);
  return { ok, reason: ok ? "correct" : "wrong" };
}
