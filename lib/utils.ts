export { cn } from "cn"

export function getFormattedToday(date:Date): string {

  return date
    .toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
    .toUpperCase()
    .replace(",", ",");
}