import type { Language } from '../../context/language'

export interface AdminNavItem {
  key: string
  path: string
  label: string
}

export interface AdminCopy {
  brandSubtitle: string
  openMenuAria: string
  closeMenuAria: string
  navLabel: string
  viewCustomerSite: string
  signOut: string
  ownerRole: string
  mockNotice: string
  nav: {
    overview: string
    bookings: string
    calendar: string
    payments: string
    pricing: string
    courts: string
    customers: string
    reports: string
    dailyReports: string
    modules: string
    settings: string
  }
}

export const adminContent: Record<Language, AdminCopy> = {
  ar: {
    brandSubtitle: 'لوحة إدارة النادي',
    openMenuAria: 'فتح القائمة',
    closeMenuAria: 'إغلاق القائمة',
    navLabel: 'قائمة الإدارة',
    viewCustomerSite: 'موقع العملاء',
    signOut: 'تسجيل الخروج',
    ownerRole: 'مدير النادي',
    mockNotice: 'بيانات تجريبية للواجهة الأمامية فقط (قبل ربط الـ Backend)',
    nav: {
      overview: 'النظرة العامة',
      bookings: 'إدارة الحجوزات',
      calendar: 'جدول الملعب',
      payments: 'مراجعة المدفوعات',
      pricing: 'الأسعار ومواعيد العمل',
      courts: 'إدارة الملاعب',
      customers: 'إدارة العملاء',
      reports: 'التقارير والتحليلات',
      dailyReports: 'التقارير اليومية',
      modules: 'الوحدات الاختيارية',
      settings: 'الإعدادات والأمان',
    },
  },
  en: {
    brandSubtitle: 'Owner Dashboard',
    openMenuAria: 'Open menu',
    closeMenuAria: 'Close menu',
    navLabel: 'Admin navigation',
    viewCustomerSite: 'Customer Site',
    signOut: 'Sign Out',
    ownerRole: 'Club Owner',
    mockNotice: 'Frontend mock data only (prior to backend integration)',
    nav: {
      overview: 'Overview',
      bookings: 'Bookings',
      calendar: 'Calendar',
      payments: 'Payment Review',
      pricing: 'Pricing & Hours',
      courts: 'Courts',
      customers: 'Customers',
      reports: 'Reports & Analytics',
      dailyReports: 'Daily Reports',
      modules: 'Optional Modules',
      settings: 'Settings & Security',
    },
  },
}
