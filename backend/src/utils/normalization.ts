export const clamp = (value: number) => {
  if (!isFinite(value)) return 0;
  return Math.min(Math.max(value, 0), 100);
};