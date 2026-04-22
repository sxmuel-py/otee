export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatRate(price: number, unit: "day" | "week" | "month" = "day") {
  return `${formatPrice(price)}/${unit}`;
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-NG").format(value);
}
