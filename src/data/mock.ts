import type { FacilityKey, Payment, PaymentMethod, PaymentStatus, Room, Tenant, User } from '@/types';
import { currentMonthKey, lastMonths, pad2, shiftMonth } from '@/utils/format';

// ---------------------------------------------------------------------------
// Images (remote, royalty-free)
// ---------------------------------------------------------------------------

const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const ROOM_IMAGES = [
  unsplash('1522708323590-d24dbb6b0267'),
  unsplash('1505693416388-ac5ce068fe85'),
  unsplash('1540518614846-7eded433c457'),
  unsplash('1560448204-e02f11c3d0e2'),
  unsplash('1560185007-cde436f6a4d0'),
  unsplash('1586105251261-72a756497a11'),
  unsplash('1598928506311-c55ded91a20c'),
  unsplash('1616594039964-ae9021a400a0'),
  unsplash('1512918728675-ed5a9ecdebfd'),
  unsplash('1484154218962-a197022b5858'),
  unsplash('1502672260266-1c1ef2d93688'),
  unsplash('1536376072261-38c75010e6c9'),
];

export const HOUSE_IMAGE = unsplash('1600585154340-be6161a56a0c', 1200);

const avatar = (n: number) => `https://i.pravatar.cc/200?img=${n}`;

// ---------------------------------------------------------------------------
// Facilities
// ---------------------------------------------------------------------------

export const FACILITY_LABEL: Record<FacilityKey, string> = {
  bed: 'Bed',
  ac: 'AC',
  wifi: 'Wi-Fi',
  wardrobe: 'Wardrobe',
  desk: 'Desk',
  bathroom: 'Bathroom',
  tv: 'TV',
  fridge: 'Fridge',
  parking: 'Parking',
  balcony: 'Balcony',
};

const BASIC: FacilityKey[] = ['bed', 'wifi', 'wardrobe', 'desk'];
const STANDARD: FacilityKey[] = ['bed', 'ac', 'wifi', 'wardrobe', 'desk', 'bathroom'];
const PREMIUM: FacilityKey[] = ['bed', 'ac', 'wifi', 'wardrobe', 'desk', 'bathroom', 'tv', 'fridge', 'balcony'];

// ---------------------------------------------------------------------------
// Time anchors — data is generated relative to the real current month so the
// dashboard always looks "live".
// ---------------------------------------------------------------------------

export const CURRENT_MONTH = currentMonthKey();
export const REPORT_MONTHS = lastMonths(6, CURRENT_MONTH); // oldest -> newest

// ---------------------------------------------------------------------------
// Current user
// ---------------------------------------------------------------------------

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Andrew Parker',
  email: 'andrew.parker@rentsync.app',
  avatar: avatar(12),
  propertyName: 'Maple Street Residence',
  role: 'Property Owner',
};

// ---------------------------------------------------------------------------
// Tenants
// ---------------------------------------------------------------------------

interface TenantSeed {
  id: string;
  name: string;
  phone: string;
  roomId: string | null;
  avatar: number;
  /** months before the current month when they moved in */
  movedInMonthsAgo: number;
  moveInDay: number;
  occupation: string;
  status?: 'active' | 'moved_out';
}

const TENANT_SEEDS: TenantSeed[] = [
  { id: 't1', name: 'Daniel Carter', phone: '(415) 555-0132', roomId: 'A-01', avatar: 11, movedInMonthsAgo: 10, moveInDay: 1, occupation: 'Software Engineer' },
  { id: 't2', name: 'Sarah Mitchell', phone: '(415) 555-0147', roomId: 'A-02', avatar: 5, movedInMonthsAgo: 7, moveInDay: 5, occupation: 'Graphic Designer' },
  { id: 't3', name: 'Michael Brooks', phone: '(628) 555-0119', roomId: 'A-03', avatar: 13, movedInMonthsAgo: 14, moveInDay: 12, occupation: 'Nurse' },
  { id: 't4', name: 'Emily Johnson', phone: '(510) 555-0163', roomId: 'A-05', avatar: 9, movedInMonthsAgo: 4, moveInDay: 3, occupation: 'Graduate Student' },
  { id: 't5', name: 'James Anderson', phone: '(415) 555-0178', roomId: 'A-06', avatar: 14, movedInMonthsAgo: 9, moveInDay: 20, occupation: 'Accountant' },
  { id: 't6', name: 'Olivia Martinez', phone: '(650) 555-0105', roomId: 'A-08', avatar: 16, movedInMonthsAgo: 2, moveInDay: 8, occupation: 'Marketing Specialist' },
  { id: 't7', name: 'William Turner', phone: '(415) 555-0191', roomId: 'B-01', avatar: 15, movedInMonthsAgo: 12, moveInDay: 15, occupation: 'Chef' },
  { id: 't8', name: 'Sophia Nguyen', phone: '(408) 555-0124', roomId: 'B-02', avatar: 20, movedInMonthsAgo: 6, moveInDay: 10, occupation: 'Data Analyst' },
  { id: 't9', name: 'Benjamin Reed', phone: '(510) 555-0156', roomId: 'B-03', avatar: 17, movedInMonthsAgo: 5, moveInDay: 2, occupation: 'Teacher' },
  { id: 't10', name: 'Ava Patel', phone: '(650) 555-0188', roomId: 'B-04', avatar: 24, movedInMonthsAgo: 8, moveInDay: 18, occupation: 'Pharmacist' },
  { id: 't11', name: 'Lucas Bennett', phone: '(415) 555-0142', roomId: 'B-06', avatar: 33, movedInMonthsAgo: 3, moveInDay: 6, occupation: 'Photographer' },
  { id: 't12', name: 'Mia Thompson', phone: '(628) 555-0170', roomId: 'B-07', avatar: 26, movedInMonthsAgo: 11, moveInDay: 25, occupation: 'UX Researcher' },
  { id: 't13', name: 'Ethan Walker', phone: '(415) 555-0113', roomId: 'C-01', avatar: 52, movedInMonthsAgo: 13, moveInDay: 1, occupation: 'Architect' },
  { id: 't14', name: 'Isabella Garcia', phone: '(510) 555-0199', roomId: 'C-02', avatar: 44, movedInMonthsAgo: 1, moveInDay: 14, occupation: 'Product Manager' },
  { id: 't15', name: 'Noah Harris', phone: '(650) 555-0137', roomId: 'C-03', avatar: 59, movedInMonthsAgo: 6, moveInDay: 9, occupation: 'Mechanical Engineer' },
  { id: 't16', name: 'Charlotte Lewis', phone: '(408) 555-0151', roomId: 'C-05', avatar: 47, movedInMonthsAgo: 4, moveInDay: 22, occupation: 'Dental Hygienist' },
  { id: 't17', name: 'Liam Robinson', phone: '(415) 555-0166', roomId: 'C-06', avatar: 60, movedInMonthsAgo: 15, moveInDay: 11, occupation: 'Sales Executive' },
  { id: 't18', name: 'Amelia Clark', phone: '(628) 555-0184', roomId: 'C-08', avatar: 49, movedInMonthsAgo: 2, moveInDay: 4, occupation: 'Copywriter' },
  { id: 't19', name: 'Henry Scott', phone: '(510) 555-0108', roomId: null, avatar: 56, movedInMonthsAgo: 16, moveInDay: 7, occupation: 'Journalist', status: 'moved_out' },
  { id: 't20', name: 'Grace Foster', phone: '(650) 555-0129', roomId: null, avatar: 32, movedInMonthsAgo: 9, moveInDay: 19, occupation: 'Lab Technician', status: 'moved_out' },
];

const emailFor = (name: string) =>
  `${name.toLowerCase().replace(/[^a-z ]/g, '').replace(/ /g, '.')}@example.com`;

export const MOCK_TENANTS: Tenant[] = TENANT_SEEDS.map((s) => {
  const moveInMonth = shiftMonth(CURRENT_MONTH, -s.movedInMonthsAgo);
  const moveIn = `${moveInMonth}-${pad2(s.moveInDay)}`;
  const due =
    s.status === 'moved_out'
      ? `${shiftMonth(CURRENT_MONTH, -1)}-${pad2(s.moveInDay)}`
      : `${shiftMonth(CURRENT_MONTH, 1)}-${pad2(s.moveInDay)}`;
  return {
    id: s.id,
    name: s.name,
    phone: s.phone,
    email: emailFor(s.name),
    avatar: avatar(s.avatar),
    roomId: s.roomId,
    moveInDate: moveIn,
    dueDate: due,
    status: s.status ?? 'active',
    occupation: s.occupation,
  };
});

// ---------------------------------------------------------------------------
// Rooms — 24 rooms across 3 floors (A, B, C)
// ---------------------------------------------------------------------------

const tenantByRoom = new Map(
  MOCK_TENANTS.filter((t) => t.roomId && t.status === 'active').map((t) => [t.roomId as string, t.id]),
);

const FLOOR_CONFIG = [
  { letter: 'A', floor: 1, basePrice: 420, facilities: BASIC, size: '3 x 3 m', tier: 'Standard' },
  { letter: 'B', floor: 2, basePrice: 480, facilities: STANDARD, size: '3 x 4 m', tier: 'Comfort' },
  { letter: 'C', floor: 3, basePrice: 560, facilities: PREMIUM, size: '4 x 4 m', tier: 'Premium' },
] as const;

export const MOCK_ROOMS: Room[] = FLOOR_CONFIG.flatMap((cfg, floorIdx) =>
  Array.from({ length: 8 }, (_, i) => {
    const n = i + 1;
    const id = `${cfg.letter}-${pad2(n)}`;
    const tenantId = tenantByRoom.get(id) ?? null;
    const priceBump = (n % 3) * 20 + (n > 6 ? 30 : 0);
    const imgStart = (floorIdx * 8 + i) % ROOM_IMAGES.length;
    const images = [0, 1, 2].map((k) => ROOM_IMAGES[(imgStart + k) % ROOM_IMAGES.length]!);
    return {
      id,
      name: `Room ${id}`,
      floor: cfg.floor,
      price: cfg.basePrice + priceBump,
      status: tenantId ? 'occupied' : 'vacant',
      tenantId,
      images,
      facilities: [...cfg.facilities],
      size: cfg.size,
      description: `${cfg.tier} room on floor ${cfg.floor} with natural light, shared kitchen access and weekly cleaning included.`,
    } satisfies Room;
  }),
);

// ---------------------------------------------------------------------------
// Payments — generated for the last 6 months for every tenant who lived here
// ---------------------------------------------------------------------------

const METHODS: PaymentMethod[] = ['bank_transfer', 'cash', 'e_wallet', 'bank_transfer'];

function pickStatus(tenantIdx: number, monthIdx: number, isCurrent: boolean): PaymentStatus {
  if (isCurrent) {
    if (tenantIdx % 4 === 1) return 'pending';
    if (tenantIdx % 7 === 3) return 'overdue';
    return 'paid';
  }
  // previous month: one straggler still overdue
  if (monthIdx === REPORT_MONTHS.length - 2 && tenantIdx % 9 === 5) return 'overdue';
  return 'paid';
}

export const MOCK_PAYMENTS: Payment[] = (() => {
  const out: Payment[] = [];
  const roomPrice = new Map(MOCK_ROOMS.map((r) => [r.id, r.price]));
  let seq = 1;

  TENANT_SEEDS.forEach((seed, tenantIdx) => {
    const moveInMonth = shiftMonth(CURRENT_MONTH, -seed.movedInMonthsAgo);
    const formerRoom = seed.id === 't19' ? 'A-04' : seed.id === 't20' ? 'B-05' : null;
    const roomId = seed.roomId ?? formerRoom;
    if (!roomId) return;
    const price = roomPrice.get(roomId) ?? 450;

    REPORT_MONTHS.forEach((month, monthIdx) => {
      if (month < moveInMonth) return;
      // moved-out tenants stop paying 2 months before now
      if (seed.status === 'moved_out' && monthIdx >= REPORT_MONTHS.length - 2) return;

      const isCurrent = month === CURRENT_MONTH;
      const status = pickStatus(tenantIdx, monthIdx, isCurrent);
      const day = Math.min(seed.moveInDay + (status === 'paid' ? (tenantIdx % 3) : 0), 28);
      out.push({
        id: `p${seq++}`,
        tenantId: seed.id,
        roomId,
        period: month,
        amount: price,
        date: `${month}-${pad2(day)}`,
        method: METHODS[(tenantIdx + monthIdx) % METHODS.length]!,
        status,
        notes: status === 'paid' && monthIdx % 5 === 0 ? 'Paid in full' : undefined,
      });
    });
  });

  // newest first
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
})();
