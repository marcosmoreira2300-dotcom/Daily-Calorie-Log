export function getDateKey(date: Date = new Date()): string {
  return date.toISOString().split("T")[0];
}

export function getDateFromKey(key: string): Date {
  return new Date(key + "T12:00:00");
}

export function formatDateLabel(dateKey: string): string {
  const today = getDateKey();
  const yesterday = getDateKey(new Date(Date.now() - 86400000));
  if (dateKey === today) return "Hoje";
  if (dateKey === yesterday) return "Ontem";
  const d = getDateFromKey(dateKey);
  return d.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
}

export function formatDateFull(dateKey: string): string {
  const d = getDateFromKey(dateKey);
  return d.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatTime(isoString: string): string {
  const d = new Date(isoString);
  return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

export function getLastNDays(n: number): string[] {
  const days: string[] = [];
  for (let i = 0; i < n; i++) {
    days.push(getDateKey(new Date(Date.now() - i * 86400000)));
  }
  return days;
}

export function offsetDateKey(dateKey: string, days: number): string {
  const d = getDateFromKey(dateKey);
  d.setDate(d.getDate() + days);
  return getDateKey(d);
}
