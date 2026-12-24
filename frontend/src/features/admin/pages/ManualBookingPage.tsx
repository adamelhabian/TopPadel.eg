import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  User, 
  Calendar as CalendarIcon, 
  MapPin, 
  CheckCircle, 
  ArrowRight, 
  Phone,
  ShieldCheck,
  MessageCircle,
  DollarSign
} from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  phone: string;
  tier?: string;
}

const DUMMY_CUSTOMERS: Customer[] = [
  { id: '1', name: 'أحمد محمود', phone: '01015678901', tier: 'VIP' },
  { id: '2', name: 'محمد علي', phone: '01234567890', tier: 'Regular' },
  { id: '3', name: 'محمود حسن', phone: '01123456789', tier: 'Gold' },
  { id: '4', name: 'كريم إبراهيم', phone: '01098765432', tier: 'Regular' },
];

const TIME_SLOTS = [
  { time: '14:00 – 15:00', available: true },
  { time: '15:00 – 16:00', available: true },
  { time: '16:00 – 17:00', available: false },
  { time: '17:00 – 18:00', available: true },
  { time: '18:00 – 19:00', available: true },
  { time: '19:00 – 20:00', available: true },
  { time: '20:00 – 21:00', available: true },
  { time: '21:00 – 22:00', available: false },
];

export const ManualBookingPage: React.FC = () => {
  const navigate = useNavigate();

  // Mode: 'existing' or 'new'
  const [customerMode, setCustomerMode] = useState<'existing' | 'new'>('existing');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('1');

  // Form Fields
  const [custName, setCustName] = useState('أحمد محمود');
  const [custPhone, setCustPhone] = useState('01015678901');
  const [bookingSource, setBookingSource] = useState<'Walk-in' | 'Phone' | 'WhatsApp' | 'Admin'>('Walk-in');
  const [bookingDate, setBookingDate] = useState('2026-12-16');
  const [selectedCourt, setSelectedCourt] = useState('Court 1');
  const [durationHours, setDurationHours] = useState<number>(1);
  const [selectedSlot, setSelectedSlot] = useState('19:00 – 20:00');
  
  // Payment
  const [paidAmount, setPaidAmount] = useState<number>(250);
  const [payMethod, setPayMethod] = useState('Cash');
  const [payStatus, setPayStatus] = useState('deposit');

  // Success state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [assignedReference, setAssignedReference] = useState('');

  // Filter customers based on search
  const filteredCustomers = useMemo(() => {
    return DUMMY_CUSTOMERS.filter(c => 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      c.phone.includes(searchQuery)
    );
  }, [searchQuery]);

  // Handle customer selection
  const handleSelectCustomer = (cust: Customer) => {
    setSelectedCustomerId(cust.id);
    setCustName(cust.name);
    setCustPhone(cust.phone);
  };

  // Pricing calculations
  const hourlyRate = selectedCourt === 'Court 2' ? 550 : 500;
  const totalPrice = hourlyRate * durationHours;
  const requiredDeposit = Math.round(totalPrice * 0.5);
  const remainingBalance = Math.max(0, totalPrice - paidAmount);

  // Quick payment chips
  const handleQuickPay = (type: 'deposit' | 'full' | 'zero') => {
    if (type === 'deposit') {
      setPaidAmount(requiredDeposit);
      setPayStatus('deposit');
    } else if (type === 'full') {
      setPaidAmount(totalPrice);
      setPayStatus('paid_full');
    } else {
      setPaidAmount(0);
      setPayStatus('unpaid');
    }
  };

  // Form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomRef = `#TP-${Math.floor(1000 + Math.random() * 9000)}`;
    setAssignedReference(randomRef);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex-1 min-w-0 flex flex-col bg-[#F8FAFC] min-h-screen text-slate-800" dir="rtl">
      
      {/* Top Header */}
      <header className="sticky top-0 z-35 w-full bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="flex flex-col min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 font-sans">إنشاء حجز يدوي</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                  بيانات تجريبية • DEMO DATA
                </span>
              </div>
              <span className="text-xs text-slate-500">الأربعاء، 16 ديسمبر 2026 • Court 1 & Court 2</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
              <div className="w-6 h-6 rounded-full bg-[#1A53D4] text-white flex items-center justify-center text-xs font-bold">م</div>
              <span className="text-xs font-medium text-slate-700">المالك</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-24 flex flex-col gap-6">
        
        {/* Breadcrumb & Intro */}
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => navigate('/owner/bookings')}
            className="inline-flex items-center gap-1.5 text-[#1A53D4] hover:underline text-sm font-medium w-fit"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى إدارة الحجوزات</span>
          </button>
          <h2 className="text-2xl font-bold text-slate-900">إنشاء حجز يدوي جديد</h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            يمكن لمدير النادي تسجيل حجز يدوي للعملاء عبر الهاتف، واتساب، أو الحضور المباشر مع التحقق الفوري من التوافر وحساب التكلفة.
          </p>
        </div>

        {/* Success Banner */}
        {isSubmitted && (
          <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <span className="font-bold text-base">تم تأكيد الحجز اليدوي بنجاح!</span>
                <span className="text-sm text-emerald-700">
                  تم تسجيل الحجز برقم مرجعي {assignedReference} وحفظ تفاصيل الدفع في النظام.
                </span>
              </div>
            </div>
            <button
              onClick={() => navigate('/owner/bookings')}
              className="px-5 py-2.5 rounded-lg bg-[#1A53D4] hover:bg-[#1542ab] text-white text-sm font-medium transition-colors"
            >
              عرض في جدول الحجوزات
            </button>
          </div>
        )}

        {/* Form Grid */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (Main Form - 8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">

            {/* 1. Customer Card */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1A53D4] flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">بيانات العميل</h3>
                    <p className="text-xs text-slate-500">اختر عميلاً مسجلاً أو أدخل بيانات عميل جديد</p>
                  </div>
                </div>

                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setCustomerMode('existing')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      customerMode === 'existing' 
                        ? 'bg-[#1A53D4] text-white shadow-sm' 
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    عميل حالي
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomerMode('new')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      customerMode === 'new' 
                        ? 'bg-[#1A53D4] text-white shadow-sm' 
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    إضافة عميل جديد
                  </button>
                </div>
              </div>

              {customerMode === 'existing' && (
                <div className="flex flex-col gap-3">
                  <div className="relative">
                    <Search className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="ابحث بالاسم أو رقم الموبايل..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pr-10 pl-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:border-[#1A53D4] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto">
                    {filteredCustomers.map((cust) => {
                      const isSelected = selectedCustomerId === cust.id;
                      return (
                        <div
                          key={cust.id}
                          onClick={() => handleSelectCustomer(cust)}
                          className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                            isSelected 
                              ? 'border-[#1A53D4] bg-blue-50/40 ring-1 ring-[#1A53D4]' 
                              : 'border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-900">{cust.name}</span>
                            <span className="text-xs text-slate-500 font-mono" dir="ltr">{cust.phone}</span>
                          </div>
                          {isSelected ? (
                            <span className="w-5 h-5 rounded-full bg-[#1A53D4] text-white flex items-center justify-center text-xs">✓</span>
                          ) : (
                            <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600">{cust.tier}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">الاسم بالكامل</label>
                  <input
                    type="text"
                    required
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    placeholder="مثال: أحمد محمود"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1A53D4]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">رقم الموبايل</label>
                  <input
                    type="tel"
                    required
                    maxLength={11}
                    dir="ltr"
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    placeholder="01015678901"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm font-mono text-right focus:outline-none focus:border-[#1A53D4]"
                  />
                </div>
              </div>
            </section>

            {/* 2. Booking Details Card */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-5">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1A53D4] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">تفاصيل الحجز</h3>
                  <p className="text-xs text-slate-500">حدد مصدر الحجز، الملعب، التاريخ، والمواعيد المتاحة</p>
                </div>
              </div>

              {/* Source selection */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-700">مصدر الحجز</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'Walk-in', label: 'حضور مباشر', Icon: MapPin },
                    { id: 'Phone', label: 'هاتف', Icon: Phone },
                    { id: 'WhatsApp', label: 'WhatsApp', Icon: MessageCircle },
                    { id: 'Admin', label: 'إدارة', Icon: ShieldCheck },
                  ].map((src) => {
                    const active = bookingSource === src.id;
                    const Icon = src.Icon;
                    return (
                      <button
                        key={src.id}
                        type="button"
                        onClick={() => setBookingSource(src.id as any)}
                        className={`flex items-center justify-center gap-2 p-3 rounded-lg border text-xs font-medium transition-all ${
                          active 
                            ? 'border-[#1A53D4] bg-blue-50 text-[#1A53D4] font-bold shadow-sm' 
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{src.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">تاريخ الحجز</label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    dir="ltr"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm font-mono text-right focus:outline-none focus:border-[#1A53D4]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">الملعب</label>
                  <select
                    value={selectedCourt}
                    onChange={(e) => setSelectedCourt(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1A53D4] bg-white"
                  >
                    <option value="Court 1">Court 1 — بانورامي (500 ج.م/ساعة)</option>
                    <option value="Court 2">Court 2 — VIP (550 ج.م/ساعة)</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">المدة</label>
                  <select
                    value={durationHours}
                    onChange={(e) => setDurationHours(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1A53D4] bg-white"
                  >
                    <option value={1}>ساعة واحدة (60 دقيقة)</option>
                    <option value={2}>ساعتان (120 دقيقة)</option>
                    <option value={3}>3 ساعات (180 دقيقة)</option>
                  </select>
                </div>
              </div>

              {/* Time Slots Grid */}
              <div className="flex flex-col gap-2 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">وقت البداية والتوافر</label>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#1A53D4]"></span>متاح</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>محجوز</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`p-3 rounded-lg border text-xs font-mono transition-all flex flex-col items-center justify-center gap-1 ${
                          !slot.available
                            ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed line-through'
                            : isSelected
                            ? 'border-[#1A53D4] bg-blue-50 text-[#1A53D4] font-bold ring-1 ring-[#1A53D4]'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{slot.time}</span>
                        <span className="text-[10px] font-sans">
                          {slot.available ? 'متاح' : 'محجوز'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 3. Payment Details Card */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-5">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1A53D4] flex items-center justify-center shrink-0">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">تفاصيل الدفع</h3>
                  <p className="text-xs text-slate-500">حساب تلقائي للسعر الإجمالي والعربون والمبلغ المتبقي</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col gap-1">
                  <span className="text-xs text-slate-500">السعر الإجمالي</span>
                  <span className="text-lg font-bold font-mono text-slate-900" dir="ltr">{totalPrice} EGP</span>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col gap-1">
                  <span className="text-xs text-slate-500">العربون المطلوب (50%)</span>
                  <span className="text-lg font-bold font-mono text-[#1A53D4]" dir="ltr">{requiredDeposit} EGP</span>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col gap-1">
                  <span className="text-xs text-slate-500">المبلغ المدفوع</span>
                  <span className="text-lg font-bold font-mono text-emerald-600" dir="ltr">{paidAmount} EGP</span>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col gap-1">
                  <span className="text-xs text-slate-500">المتبقي عند الحضور</span>
                  <span className="text-lg font-bold font-mono text-slate-900" dir="ltr">{remainingBalance} EGP</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">المبلغ المدفوع بالفعل (EGP)</label>
                  <input
                    type="number"
                    min={0}
                    value={paidAmount}
                    onChange={(e) => setPaidAmount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm font-mono text-left focus:outline-none focus:border-[#1A53D4]"
                    dir="ltr"
                  />
                  <div className="flex gap-2 pt-1">
                    <button type="button" onClick={() => handleQuickPay('deposit')} className="px-2 py-1 rounded bg-blue-50 text-[#1A53D4] text-xs font-medium">العربون</button>
                    <button type="button" onClick={() => handleQuickPay('full')} className="px-2 py-1 rounded bg-slate-100 text-slate-700 text-xs font-medium">بالكامل</button>
                    <button type="button" onClick={() => handleQuickPay('zero')} className="px-2 py-1 rounded bg-slate-100 text-slate-700 text-xs font-medium">0 ج.م</button>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">طريقة الدفع</label>
                  <select
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1A53D4] bg-white"
                  >
                    <option value="Cash">نقدي في النادي (Cash)</option>
                    <option value="InstaPay">InstaPay</option>
                    <option value="Vodafone Cash">محفظة إلكترونية (Vodafone Cash)</option>
                    <option value="Bank Transfer">تحويل بنكي</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">حالة الدفع</label>
                  <select
                    value={payStatus}
                    onChange={(e) => setPayStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1A53D4] bg-white"
                  >
                    <option value="deposit">عربون مدفوع</option>
                    <option value="paid_full">مدفوع بالكامل</option>
                    <option value="unpaid">غير مدفوع (عند الحضور)</option>
                    <option value="review">بانتظار التأكيد</option>
                  </select>
                </div>
              </div>
            </section>

          </div>

          {/* Right Column (Sticky Summary & Actions - 4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-6">
            <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">ملخص الحجز</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1A53D4] text-xs font-medium">
                  {bookingSource}
                </span>
              </div>

              <div className="flex flex-col gap-3 text-sm">
                <div className="flex items-start justify-between">
                  <span className="text-slate-500">العميل</span>
                  <div className="text-left">
                    <div className="font-bold text-slate-900">{custName || '—'}</div>
                    <div className="text-xs font-mono text-slate-500" dir="ltr">{custPhone || '—'}</div>
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <span className="text-slate-500">الملعب والتاريخ</span>
                  <div className="text-left">
                    <div className="font-medium text-slate-900">{selectedCourt}</div>
                    <div className="text-xs font-mono text-slate-500" dir="ltr">{bookingDate}</div>
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <span className="text-slate-500">التوقيت والمدة</span>
                  <div className="text-left">
                    <div className="font-mono font-medium text-slate-900" dir="ltr">{selectedSlot}</div>
                    <div className="text-xs text-slate-500">{durationHours} ساعة</div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col gap-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">السعر الإجمالي</span>
                  <span className="font-mono font-semibold text-slate-900" dir="ltr">{totalPrice} EGP</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">العربون المطلوب</span>
                  <span className="font-mono text-slate-900" dir="ltr">{requiredDeposit} EGP</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">المبلغ المدفوع</span>
                  <span className="font-mono font-semibold text-emerald-600" dir="ltr">{paidAmount} EGP</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-slate-900">المتبقي عند الحضور</span>
                  <span className="font-mono font-bold text-lg text-[#1A53D4]" dir="ltr">{remainingBalance} EGP</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#1A53D4] hover:bg-[#1542ab] text-white font-medium text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>تأكيد الحجز اليدوي</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/owner/bookings')}
                  className="w-full py-2.5 px-6 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </section>
          </aside>

        </form>
      </main>
    </div>
  );
};
