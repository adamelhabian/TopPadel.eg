export type AdminBookingStatus =
  | 'confirmed'
  | 'review'
  | 'pending'
  | 'completed'
  | 'cancelled'
  | 'expired'
  | 'noshow'

export interface AdminBooking {
  id: string
  customerName: string
  phone: string
  court: string
  date: string
  timeRange: string
  durationHours: number
  totalEgp: number
  depositEgp: number
  remainingEgp: number
  method: 'InstaPay' | 'Vodafone Cash'
  reference: string
  status: AdminBookingStatus
}

export interface AdminCourt {
  id: string
  name: string
  type: 'Outdoor Panoramic' | 'Indoor'
  surface: string
  lighting: boolean
  status: 'active' | 'maintenance'
  hourlyOffPeak: number
  hourlyPeak: number
}

export interface AdminCustomer {
  id: string
  name: string
  phone: string
  email?: string
  totalBookings: number
  totalSpentEgp: number
  lastBookingDate: string
  status: 'active' | 'blocked'
}

export interface OptionalModuleItem {
  id: string
  titleAr: string
  titleEn: string
  descAr: string
  descEn: string
  enabled: boolean
}

export const mockBookings: AdminBooking[] = [
  {
    id: 'TP-2026-1048',
    customerName: 'أحمد محمود',
    phone: '+20 10****1234',
    court: 'Court 1',
    date: '2026-12-24',
    timeRange: '17:00 – 19:00',
    durationHours: 2,
    totalEgp: 800,
    depositEgp: 240,
    remainingEgp: 560,
    method: 'InstaPay',
    reference: 'IPN-948271',
    status: 'confirmed',
  },
  {
    id: 'TP-2026-1049',
    customerName: 'كريم حسن',
    phone: '+20 11****4521',
    court: 'Court 1',
    date: '2026-12-24',
    timeRange: '19:00 – 20:00',
    durationHours: 1,
    totalEgp: 450,
    depositEgp: 135,
    remainingEgp: 315,
    method: 'Vodafone Cash',
    reference: 'VFC-882104',
    status: 'review',
  },
  {
    id: 'TP-2026-1050',
    customerName: 'سارة علي',
    phone: '+20 12****7890',
    court: 'Court 2',
    date: '2026-12-24',
    timeRange: '20:00 – 22:00',
    durationHours: 2,
    totalEgp: 900,
    depositEgp: 270,
    remainingEgp: 630,
    method: 'InstaPay',
    reference: 'IPN-948312',
    status: 'review',
  },
  {
    id: 'TP-2026-1051',
    customerName: 'عمر خالد',
    phone: '+20 15****3310',
    court: 'Court 1',
    date: '2026-12-25',
    timeRange: '16:00 – 17:00',
    durationHours: 1,
    totalEgp: 350,
    depositEgp: 105,
    remainingEgp: 245,
    method: 'InstaPay',
    reference: 'PENDING',
    status: 'pending',
  },
  {
    id: 'TP-2026-1042',
    customerName: 'محمد طارق',
    phone: '+20 10****9982',
    court: 'Court 1',
    date: '2026-12-22',
    timeRange: '21:00 – 22:00',
    durationHours: 1,
    totalEgp: 450,
    depositEgp: 135,
    remainingEgp: 0,
    method: 'Vodafone Cash',
    reference: 'VFC-771230',
    status: 'completed',
  },
  {
    id: 'TP-2026-1039',
    customerName: 'يوسف سامي',
    phone: '+20 11****6543',
    court: 'Court 2',
    date: '2026-12-21',
    timeRange: '18:00 – 19:00',
    durationHours: 1,
    totalEgp: 400,
    depositEgp: 120,
    remainingEgp: 280,
    method: 'InstaPay',
    reference: 'IPN-901245',
    status: 'cancelled',
  },
]

export const mockCourts: AdminCourt[] = [
  {
    id: 'court-1',
    name: 'Court 1 — Panoramic',
    type: 'Outdoor Panoramic',
    surface: 'Mondo Supercourt XN',
    lighting: true,
    status: 'active',
    hourlyOffPeak: 350,
    hourlyPeak: 450,
  },
  {
    id: 'court-2',
    name: 'Court 2 — Indoor',
    type: 'Indoor',
    surface: 'Mondo Supercourt XN',
    lighting: true,
    status: 'maintenance',
    hourlyOffPeak: 400,
    hourlyPeak: 500,
  },
]

export const mockCustomers: AdminCustomer[] = [
  {
    id: 'cust-1',
    name: 'أحمد محمود',
    phone: '+20 10****1234',
    email: 'ahmed@example.com',
    totalBookings: 12,
    totalSpentEgp: 5400,
    lastBookingDate: '2026-12-24',
    status: 'active',
  },
  {
    id: 'cust-2',
    name: 'كريم حسن',
    phone: '+20 11****4521',
    totalBookings: 5,
    totalSpentEgp: 2150,
    lastBookingDate: '2026-12-24',
    status: 'active',
  },
  {
    id: 'cust-3',
    name: 'سارة علي',
    phone: '+20 12****7890',
    email: 'sara@example.com',
    totalBookings: 8,
    totalSpentEgp: 3600,
    lastBookingDate: '2026-12-24',
    status: 'active',
  },
  {
    id: 'cust-4',
    name: 'يوسف سامي',
    phone: '+20 11****6543',
    totalBookings: 2,
    totalSpentEgp: 400,
    lastBookingDate: '2026-12-21',
    status: 'blocked',
  },
]

export const mockOptionalModules: OptionalModuleItem[] = [
  {
    id: 'loyalty',
    titleAr: 'نقاط الولاء والمكافآت',
    titleEn: 'Loyalty Points & Rewards',
    descAr: 'منح العملاء نقاط عند إتمام الحجوزات واستبدالها بخصومات.',
    descEn: 'Award points on completed bookings and let customers redeem discounts.',
    enabled: false,
  },
  {
    id: 'racket-rental',
    titleAr: 'تأجير المضارب والكور',
    titleEn: 'Racket & Ball Rental',
    descAr: 'إضافة خيار تأجير معدات اللعب أثناء خطوة الحجز.',
    descEn: 'Allow customers to add racket and ball rentals during booking.',
    enabled: true,
  },
  {
    id: 'whatsapp-reminders',
    titleAr: 'تذكيرات واتساب التلقائية',
    titleEn: 'Automated WhatsApp Reminders',
    descAr: 'إرسال تذكير قبل موعد الحجز بساعتين تلقائياً.',
    descEn: 'Automatically send booking reminders 2 hours before start time.',
    enabled: false,
  },
  {
    id: 'multi-court',
    titleAr: 'وضع تعدد الملاعب',
    titleEn: 'Multi-Court Mode',
    descAr: 'إظهار خطوة اختيار الملعب للعملاء عند وجود أكثر من ملعب.',
    descEn: 'Show court selection step when more than one court is active.',
    enabled: false,
  },
]
