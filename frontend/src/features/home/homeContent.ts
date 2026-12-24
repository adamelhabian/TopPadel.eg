import type { Language } from '../../context/language'

export interface HomeCopy {
  navCourt: string
  navPricing: string
  navHow: string
  navMyBookings: string
  ctaBook: string
  menuAriaLabel: string
  navMainAriaLabel: string
  navMobileAriaLabel: string
  heroBadge: string
  heroTitle: string
  heroSubtitle: string
  ctaBookNow: string
  ctaHow: string
  heroImageAlt: string
  learnHeading: string
  learnDesc: string
  learnCta: string
  learnImageAlt: string
  learnPageTitle: string
  learnPageSubtitle: string
  learnVideoAriaLabel: string
  learnBelowVideoCopy: string
  learnCtaBookCourt: string
  venueHeading: string
  venueSubheading: string
  locTitle: string
  locValue: string
  locAction: string
  hoursTitle: string
  hoursValue: string
  hoursNote: string
  courtTitle: string
  courtValue: string
  courtNote: string
  pricingHeading: string
  pricingSubheading: string
  offPeakTitle: string
  offPeakTime: string
  offPeakPrice: string
  offPeakDesc: string
  peakTitle: string
  peakTime: string
  peakPrice: string
  peakDesc: string
  howHeading: string
  howSubheading: string
  steps: Array<{
    number: number
    title: string
    description: string
  }>
  footerTagline: string
  contactTitle: string
  phoneLabel: string
  phoneValue: string
  emailLabel: string
  emailValue: string
  linksTitle: string
  privacyLink: string
  pageTitle: string
}

export const homeContent: Record<Language, HomeCopy> = {
  ar: {
    pageTitle: 'TopPadel — الصفحة الرئيسية',
    navMainAriaLabel: 'التنقل الرئيسي',
    navMobileAriaLabel: 'قائمة الموبايل',
    menuAriaLabel: 'القائمة',
    navCourt: 'الملعب والموقع',
    navPricing: 'الأسعار',
    navHow: 'طريقة الحجز',
    navMyBookings: 'حجوزاتي',
    ctaBook: 'احجز ملعب',
    heroBadge: 'ملعب بادل احترافي • حجز أونلاين',
    heroTitle: 'احجز ملعب البادل بتاعك في ثواني',
    heroSubtitle:
      'شوف المواعيد المتاحة والأسعار بوضوح، ادفع العربون بسهولة، واستلم تأكيد حجزك فوراً من غير مكالمات أو انتظار.',
    ctaBookNow: 'احجز ملعب دلوقتي',
    ctaHow: 'إزاي الحجز بيتم؟',
    heroImageAlt: 'ملعب بادل احترافي في TopPadel',
    learnHeading: 'اتعرف على قوانين اللعبة',
    learnDesc: 'أول مرة تلعب بادل؟ اتفرج على الفيديو واتعرف على قوانين اللعبة وطريقة اللعب.',
    learnCta: 'اتعلم أكتر',
    learnImageAlt: 'فيديو تعريفي لقوانين لعبة البادل',
    learnPageTitle: 'TopPadel — اتعرف على قوانين اللعبة',
    learnPageSubtitle: 'كل اللي محتاج تعرفه عن قوانين البادل وطريقة اللعب قبل ما تنزل الملعب.',
    learnVideoAriaLabel: 'مشاهدة فيديو قوانين البادل على يوتيوب',
    learnBelowVideoCopy: 'كده بقيت جاهز تبدأ! اتعرف على اللعبة، جهز مضربك، واستمتع بأول ماتش بادل ليك.',
    learnCtaBookCourt: 'احجز ملعبك',
    venueHeading: 'تفاصيل النادي والملعب',
    venueSubheading: 'كل المعلومات الأساسية اللي محتاج تعرفها قبل ما تحجز معادك.',
    locTitle: 'الموقع',
    locValue: '[عنوان النادي بالكامل — اسم الشارع، الحي، المدينة]',
    locAction: '[فتح الموقع على الخريطة]',
    hoursTitle: 'مواعيد العمل',
    hoursValue: '[أيام العمل وساعات الفتح والإغلاق — مثال: يومياً من XX:XX صباحاً إلى XX:XX مساءً]',
    hoursNote: 'الحجز متاح أونلاين على مدار الساعة',
    courtTitle: 'مواصفات الملعب',
    courtValue:
      '[اسم الملعب: Court 1 — ملعب بانورامي خارجي، إضاءة ليلية، وتأجير مضارب وكور عند الطلب]',
    courtNote: 'مناسب لمباريات الفردي والزوجي (4 لاعبين)',
    pricingHeading: 'الأسعار ونظام الدفع',
    pricingSubheading:
      'الأسعار واضحة قبل تأكيد الحجز، مع تقسيم واضح بين العربون والمبلغ المتبقي في النادي.',
    offPeakTitle: 'أوقات النهار (Off-Peak)',
    offPeakTime: '[من XX إلى XX]',
    offPeakPrice: '[XXX EGP / hr]',
    offPeakDesc:
      'السعر الإجمالي للساعة يظهر لك قبل الدفع، وتدفع عربون الحجز فقط لتأكيد المعاد.',
    peakTitle: 'أوقات الذروة والمساء (Peak)',
    peakTime: '[من XX إلى XX]',
    peakPrice: '[XXX EGP / hr]',
    peakDesc: '[قيمة أو نسبة العربون: XX% أو XXX ج.م] والباقي يُدفع في النادي عند الحضور.',
    howHeading: 'إزاي تحجز ملعبك في 3 خطوات؟',
    howSubheading: 'خطوات بسيطة وسريعة من اختيار المعاد لحد استلام التأكيد.',
    steps: [
      {
        number: 1,
        title: 'اختار اليوم والمعاد',
        description:
          'استعرض المواعيد المتاحة للملعب وشوف السعر الإجمالي وقيمة العربون بوضوح.',
      },
      {
        number: 2,
        title: 'ادفع العربون وارفع الإيصال',
        description:
          'انسخ بيانات الدفع بضغطة واحدة وحوّل العربون، وبعدها ارفع صورة إثبات الدفع.',
      },
      {
        number: 3,
        title: 'اتأكد حجزك وابدأ اللعب',
        description:
          'هتلاقي حالة الحجز والرصيد المتبقي في صفحة حجوزاتك، وتقدر تتابعها في أي وقت.',
      },
    ],
    footerTagline: 'منصة حجز ملاعب البادل — تجربة سريعة وواضحة من الموبايل والكمبيوتر.',
    contactTitle: 'تواصل معانا',
    phoneLabel: 'الموبايل / واتساب:',
    phoneValue: '[+20 10 XXXX XXXX]',
    emailLabel: 'البريد الإلكتروني:',
    emailValue: '[contact@toppadel.placeholder]',
    linksTitle: 'روابط مهمة',
    privacyLink: 'سياسة الخصوصية والشروط',
  },
  en: {
    pageTitle: 'TopPadel — Home',
    navMainAriaLabel: 'Main navigation',
    navMobileAriaLabel: 'Mobile menu',
    menuAriaLabel: 'Menu',
    navCourt: 'Venue & Court',
    navPricing: 'Pricing',
    navHow: 'How It Works',
    navMyBookings: 'My Bookings',
    ctaBook: 'Book a Court',
    heroBadge: 'Pro Padel Court • Online Booking',
    heroTitle: 'Book your padel court in seconds',
    heroSubtitle:
      'Check live availability and clear pricing, pay your deposit easily, and get instant confirmation without calls or waiting.',
    ctaBookNow: 'Book a Court',
    ctaHow: 'How booking works',
    heroImageAlt: 'Professional padel court at TopPadel',
    learnHeading: 'Learn How to Play Padel',
    learnDesc: 'New to padel? Learn the rules and discover how to play before your first match.',
    learnCta: 'Learn the Basics',
    learnImageAlt: 'Introductory video explaining padel rules',
    learnPageTitle: 'TopPadel — Learn How to Play Padel',
    learnPageSubtitle:
      'Everything you need to know about padel rules and how to play before stepping onto the court.',
    learnVideoAriaLabel: 'Watch padel rules video on YouTube',
    learnBelowVideoCopy:
      "Now you're ready to get started! Learn the basics, grab your racket, and enjoy your first padel match.",
    learnCtaBookCourt: 'Book Your Court',
    venueHeading: 'Venue & Court Details',
    venueSubheading: 'Everything you need to know before picking your time slot.',
    locTitle: 'Location',
    locValue: '[Full Venue Address — Street, District, City Placeholder]',
    locAction: '[Open in Google Maps]',
    hoursTitle: 'Opening Hours',
    hoursValue: '[Operating days & hours — e.g. Daily from XX:XX AM to XX:XX PM]',
    hoursNote: 'Online booking is open 24/7',
    courtTitle: 'Court Information',
    courtValue:
      '[Court 1 — Outdoor panoramic court, LED floodlights, racket & ball rental available]',
    courtNote: 'Suitable for singles and doubles (4 players)',
    pricingHeading: 'Pricing & Deposit Guidance',
    pricingSubheading:
      'Clear hourly rates before you commit, with transparent deposit and remaining balance details.',
    offPeakTitle: 'Off-Peak Hours',
    offPeakTime: '[XX to XX]',
    offPeakPrice: '[XXX EGP / hr]',
    offPeakDesc:
      'Total hourly rate is shown upfront; pay only the booking deposit online to lock your slot.',
    peakTitle: 'Peak & Evening Hours',
    peakTime: '[XX to XX]',
    peakPrice: '[XXX EGP / hr]',
    peakDesc:
      '[Deposit amount or %: XX% or XXX EGP], with the remaining balance paid at the venue.',
    howHeading: 'Book your court in 3 simple steps',
    howSubheading: 'A fast, clear flow from picking a slot to stepping onto the court.',
    steps: [
      {
        number: 1,
        title: 'Pick a date & time slot',
        description:
          'Browse open court slots and review the full price and deposit breakdown.',
      },
      {
        number: 2,
        title: 'Pay deposit & upload proof',
        description:
          'Copy the payment account details in one tap, transfer the deposit, and upload your receipt.',
      },
      {
        number: 3,
        title: 'Get confirmed & play',
        description:
          'Track your booking status and remaining balance anytime in My Bookings.',
      },
    ],
    footerTagline:
      'Padel court booking platform — fast, clear experience on mobile and desktop.',
    contactTitle: 'Contact Us',
    phoneLabel: 'Phone / WhatsApp:',
    phoneValue: '[+20 10 XXXX XXXX]',
    emailLabel: 'Email:',
    emailValue: '[contact@toppadel.placeholder]',
    linksTitle: 'Quick Links',
    privacyLink: 'Privacy Policy & Terms',
  },
}
