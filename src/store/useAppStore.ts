import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { CURRENT_MONTH, MOCK_PAYMENTS, MOCK_ROOMS, MOCK_TENANTS, REPORT_MONTHS } from '@/data/mock';
import type { NewPaymentInput, Payment, PaymentStatus, Room, RoomStatus, Tenant } from '@/types';

interface AppState {
  rooms: Room[];
  tenants: Tenant[];
  payments: Payment[];

  addPayment: (input: NewPaymentInput) => Payment;
  markPaymentPaid: (paymentId: string, date: string) => void;
  setRoomStatus: (roomId: string, status: RoomStatus) => void;
  resetDemoData: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      rooms: MOCK_ROOMS,
      tenants: MOCK_TENANTS,
      payments: MOCK_PAYMENTS,

      addPayment: (input) => {
        const tenant = get().tenants.find((t) => t.id === input.tenantId);
        const roomId = tenant?.roomId ?? 'N/A';
        const payment: Payment = {
          id: `p${Date.now()}`,
          tenantId: input.tenantId,
          roomId,
          period: input.period,
          amount: input.amount,
          date: input.date,
          method: input.method,
          status: 'paid',
          notes: input.notes?.trim() || undefined,
        };
        set((s) => {
          // If there was an open (pending/overdue) bill for the same tenant + period, replace it.
          const remaining = s.payments.filter(
            (p) => !(p.tenantId === input.tenantId && p.period === input.period && p.status !== 'paid'),
          );
          return { payments: [payment, ...remaining] };
        });
        return payment;
      },

      markPaymentPaid: (paymentId, date) =>
        set((s) => ({
          payments: s.payments.map((p) => (p.id === paymentId ? { ...p, status: 'paid', date } : p)),
        })),

      setRoomStatus: (roomId, status) =>
        set((s) => ({
          rooms: s.rooms.map((r) =>
            r.id === roomId ? { ...r, status, tenantId: status === 'vacant' ? null : r.tenantId } : r,
          ),
        })),

      resetDemoData: () => set({ rooms: MOCK_ROOMS, tenants: MOCK_TENANTS, payments: MOCK_PAYMENTS }),
    }),
    {
      name: 'rentsync-data',
      // Bump when the mock dataset shape changes so stale persisted data is discarded.
      version: 2,
      storage: createJSONStorage(() => AsyncStorage),
      migrate: () => ({ rooms: MOCK_ROOMS, tenants: MOCK_TENANTS, payments: MOCK_PAYMENTS }),
    },
  ),
);

// ---------------------------------------------------------------------------
// Selectors (pure helpers, usable inside components with useAppStore((s) => ...))
// ---------------------------------------------------------------------------

export const selectRoomById = (id: string | undefined) => (s: AppState) =>
  s.rooms.find((r) => r.id === id);

export const selectTenantById = (id: string | null | undefined) => (s: AppState) =>
  s.tenants.find((t) => t.id === id);

export const selectTenantForRoom = (roomId: string | undefined) => (s: AppState) =>
  s.tenants.find((t) => t.roomId === roomId && t.status === 'active');

export function roomSummary(rooms: Room[]) {
  const total = rooms.length;
  const occupied = rooms.filter((r) => r.status === 'occupied').length;
  return { total, occupied, vacant: total - occupied, occupancyRate: total ? Math.round((occupied / total) * 100) : 0 };
}

export function paymentsForMonth(payments: Payment[], month: string) {
  return payments.filter((p) => p.period === month);
}

export function monthTotals(payments: Payment[], month: string) {
  const list = paymentsForMonth(payments, month);
  const by = (status: PaymentStatus) => list.filter((p) => p.status === status);
  const income = by('paid').reduce((sum, p) => sum + p.amount, 0);
  return {
    income,
    paidCount: by('paid').length,
    pendingCount: by('pending').length,
    overdueCount: by('overdue').length,
    pendingAmount: by('pending').reduce((sum, p) => sum + p.amount, 0),
    overdueAmount: by('overdue').reduce((sum, p) => sum + p.amount, 0),
  };
}

export function incomeSeries(payments: Payment[], months: string[] = REPORT_MONTHS) {
  return months.map((m) => ({ month: m, income: monthTotals(payments, m).income }));
}

export { CURRENT_MONTH, REPORT_MONTHS };
