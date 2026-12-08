export const todayISO = () => new Date().toISOString().slice(0, 10);

export function nightsBetween(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const days = (new Date(checkOut) - new Date(checkIn)) / 86400000;
  return days > 0 ? Math.round(days) : 0;
}

export const egp = (n) =>
  new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 }).format(n);
