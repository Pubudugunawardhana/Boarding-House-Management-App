export type RoomStatus = 'occupied' | 'vacant';
export type TenantStatus = 'active' | 'moved_out';
export type PaymentStatus = 'paid' | 'pending' | 'overdue';
export type PaymentMethod = 'cash' | 'bank_transfer' | 'e_wallet';

export type FacilityKey =
  | 'bed'
  | 'ac'
  | 'wifi'
  | 'wardrobe'
  | 'desk'
  | 'bathroom'
  | 'tv'
  | 'fridge'
  | 'parking'
  | 'balcony';

export interface Room {
  id: string;
  name: string;
  floor: number;
  price: number;
  status: RoomStatus;
  tenantId: string | null;
  images: string[];
  facilities: FacilityKey[];
  size: string;
  description: string;
}

export interface Tenant {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  roomId: string | null;
  moveInDate: string;
  dueDate: string;
  status: TenantStatus;
  occupation: string;
}

export interface Payment {
  id: string;
  tenantId: string;
  roomId: string;
  /** Billing period in YYYY-MM format */
  period: string;
  amount: number;
  /** Payment date (or due date while pending/overdue), YYYY-MM-DD */
  date: string;
  method: PaymentMethod;
  status: PaymentStatus;
  notes?: string;
}

export interface NewPaymentInput {
  tenantId: string;
  period: string;
  amount: number;
  date: string;
  method: PaymentMethod;
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  propertyName: string;
  role: string;
}
