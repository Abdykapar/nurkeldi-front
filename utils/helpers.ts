/* eslint-disable @typescript-eslint/no-explicit-any */
export function ObjectToQueryString(obj: Record<string, any>): string {
  const str = Object.keys(obj)
    .map((key) => {
      if (Array.isArray(obj[key])) {
        return obj[key]
          .map((item: any) => encodeURIComponent(key) + "=" + encodeURIComponent(item))
          .join("&");
      } else if (obj[key] !== undefined && obj[key] !== null) {
        return encodeURIComponent(key) + "=" + encodeURIComponent(obj[key]);
      } else {
        return "";
      }
    })
    .filter((part) => part.length > 0)
    .join("&");
  return str ? `?${str}` : "";
}

export const formatDate = (date: string): string => {
  const dateObj = new Date(date);
  return dateObj.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
};

export function FormatNumberWithSpaces(amount?: number | string): string {
  if (amount === null || amount === undefined) return "";

  const [integerPart, decimalPart] = String(amount).replace(/\s+/g, "").split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  return decimalPart ? `${formattedInteger}.${decimalPart}` : formattedInteger;
}

export function paymentAmount(amount?: number) {
  return amount ? `${FormatNumberWithSpaces(amount)} сом` : "0 сом";
}