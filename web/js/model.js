export function humanFlow(rho) {
  const r = Math.max(0, Math.min(1, Number(rho) || 0));
  return 4 * r * (1 - r);
}
export function antFlow(rho, k = 5) {
  const r = Math.max(0, Math.min(1, Number(rho) || 0));
  return (1 - Math.exp(-k * r)) / (1 - Math.exp(-k));
}
export function antAdvantagePct(rho, k = 5) {
  const h = humanFlow(rho), a = antFlow(rho, k);
  return h < 0.01 ? 999 : ((a - h) / h) * 100;
}
