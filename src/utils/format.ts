import type { PaymentMethod, PaymentStatus } from '@/types';

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];
const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function formatCurrency(value: number, opts: { compact?: boolean } = {}): string {
  if (opts.compact && Math.abs(value) >= 1000) {
    const k = value / 1000;
    return `$${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}k`;
  }
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** 'YYYY-MM' for a Date */
export function monthKey(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
}

/** 'YYYY-MM-DD' for a Date (local time) */
export function dateKey(d: Date): string {
  return `${monthKey(d)}-${pad2(d.getDate())}`;
}

export function todayKey(): string {
  return dateKey(new Date());
}

export function currentMonthKey(): string {
  return monthKey(new Date());
}

/** Shift a 'YYYY-MM' key by n months */
export function shiftMonth(key: string, n: number): string {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1 + n, 1);
  return monthKey(d);
}

/** Last `count` month keys ending at `end` (inclusive), oldest first */
export function lastMonths(count: number, end: string = currentMonthKey()): string[] {
  const out: string[] = [];
  for (let i = count - 1; i >= 0; i--) out.push(shiftMonth(end, -i));
  return out;
}

/** 'June 2026' */
export function monthLabel(key: string, short = false): string {
  const [y, m] = key.split('-').map(Number);
  return `${(short ? MONTHS_SHORT : MONTHS_LONG)[m - 1]} ${y}`;
}

/** 'Jun' */
export function monthShort(key: string): string {
  const m = Number(key.split('-')[1]);
  return MONTHS_SHORT[m - 1];
}

/** 'Jun 10, 2026' from 'YYYY-MM-DD' */
export function formatDate(key: string): string {
  if (!key) return '-';
  const [y, m, d] = key.split('-').map(Number);
  return `${MONTHS_SHORT[m - 1]} ${d}, ${y}`;
}

export function daysInMonth(key: string): number {
  const [y, m] = key.split('-').map(Number);
  return new Date(y, m, 0).getDate();
}

export const PAYMENT_STATUS_LABEL: Record<PaymentStatus, string> = {
  paid: 'Paid',
  pending: 'Pending',
  overdue: 'Overdue',
};

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  cash: 'Cash',
  bank_transfer: 'Bank Transfer',
  e_wallet: 'E-Wallet',
};

export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}
