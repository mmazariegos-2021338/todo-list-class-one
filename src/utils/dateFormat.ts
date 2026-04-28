/** Convierte `YYYY-MM-DD` a `DD/MM/YYYY` para mostrar en UI. */
export function formatDueDate(isoDate: string): string {
  if (!isoDate.trim()) return '—';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [y, m, d] = parts;
  return `${d}/${m}/${y}`;
}
