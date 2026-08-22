import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getPaymentDayForMonth(paymentDay: number, year: number, month: number) {
  if (paymentDay !== 31) return paymentDay;

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return Math.min(paymentDay, daysInMonth);
}
