export function calculateNewScore(oldScore: number, rating: number): number {
  const safeOld = Number.isFinite(oldScore) ? oldScore : 0;
  const safeRating = Number.isFinite(rating) ? rating : 0;
  const raw = safeOld + ((100 - safeOld) / 10) * (safeRating / 5);
  const clamped = Math.max(0, Math.min(100, raw));
  return Number(clamped.toFixed(2));
}

