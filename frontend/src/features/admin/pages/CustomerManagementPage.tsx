import { useState, useMemo } from 'react';
import { Search, Lock, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../../context/language';
import { AdminLayout } from '../components/AdminLayout';

interface Customer {
  id: string;
  name: string;
  phone: string;
  regDate: string;
  totalBookings: number;
  completedBookings: number;
  totalSpent: number;
  lastBookingDate: string;
  cancels: number;
  noshows: number;
  status: 'active' | 'blocked';
}

const MOCK_CUSTOMERS: Customer[] = [
  { id: '1', name: 'Ø£Ø­Ù…Ø¯ Ù…Ø­Ù…ÙˆØ¯', phone: '+20 101 *** 5678', regDate: '2026-08-14', totalBookings: 14, completedBookings: 13, totalSpent: 5600, lastBookingDate: '2026-12-16', cancels: 1, noshows: 0, status: 'active' },
  { id: '2', name: 'Ø³Ù„Ù…Ù‰ Ø­Ø³Ù†', phone: '+20 122 *** 6789', regDate: '2026-09-02', totalBookings: 9, completedBookings: 9, totalSpent: 3600, lastBookingDate: '2026-12-16', cancels: 0, noshows: 0, status: 'active' },
  { id: '3', name: 'ÙƒØ±ÙŠÙ… Ø¹Ø§Ø¯Ù„', phone: '+20 109 *** 5611', regDate: '2026-10-19', totalBookings: 5, completedBookings: 4, totalSpent: 1600, lastBookingDate: '2026-12-16', cancels: 0, noshows: 0, status: 'active' },
  { id: '4', name: 'Ø­Ø³Ø§Ù… Ø§Ù„Ø¯ÙŠÙ†', phone: '+20 111 *** 3445', regDate: '2026-11-05', totalBookings: 4, completedBookings: 2, totalSpent: 1000, lastBookingDate: '2026-12-15', cancels: 1, noshows: 1, status: 'active' },
  { id: '5', name: 'Ù…ØµØ·ÙÙ‰ Ø¹Ù„ÙŠ', phone: '+20 155 *** 8901', regDate: '2026-11-28', totalBookings: 3, completedBookings: 2, totalSpent: 800, lastBookingDate: '2026-12-16', cancels: 1, noshows: 0, status: 'active' },
  { id: '6', name: 'Ø¹Ù…Ø± ÙØ§Ø±ÙˆÙ‚', phone: '+20 100 *** 2334', regDate: '2026-07-22', totalBookings: 18, completedBookings: 18, totalSpent: 7200, lastBookingDate: '2026-12-16', cancels: 0, noshows: 0, status: 'active' }
];

export function CustomerManagementPage() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'frequent' | 'flagged'>('all');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(MOCK_CUSTOMERS[0].id);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  const filteredCustomers = useMemo(() => {
    return MOCK_CUSTOMERS.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.phone.includes(searchQuery);
      const matchesFilter =
        activeFilter === 'all' ? true :
        activeFilter === 'frequent' ? c.totalBookings >= 8 :
        activeFilter === 'flagged' ? (c.cancels + c.noshows) > 0 : true;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / perPage));
  const paginatedCustomers = filteredCustomers.slice((currentPage - 1) * perPage, currentPage * perPage);

  const selectedCustomer = MOCK_CUSTOMERS.find(c => c.id === selectedCustomerId) || MOCK_CUSTOMERS[0];

  return (
    <AdminLayout
      title={isAr ? 'Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡' : 'Customer Management'}
      subtitle={isAr ? 'Ù‚Ø§Ø¹Ø¯Ø© Ø¹Ù…Ù„Ø§Ø¡ Ø§Ù„Ù†Ø§Ø¯ÙŠ ÙˆØ³Ø¬Ù„ Ù†Ø´Ø§Ø·Ù‡Ù…' : 'Club customer base and activity logs'}
    >
      <div className="flex flex-col gap-6" dir={isAr ? 'rtl' : 'ltr'}>

        {/* Privacy Notice & Search Section */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-5 shadow-sm">
          <div className="p-3.5 rounded-lg bg-blue-50 border border-blue-100 flex items-center gap-3 text-sm text-slate-700">
            <Lock className="w-5 h-5 text-[#1A53D4] shrink-0" />
            <span>
              {isAr
                ? 'Ø§Ù„Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø­Ø³Ø§Ø³Ø© Ù„Ù„Ø¹Ù…Ù„Ø§Ø¡ Ù…Ù‚ÙŠØ¯Ø©: ÙŠØªÙ… Ø¥Ø®ÙØ§Ø¡ Ø¬Ø²Ø¡ Ù…Ù† Ø±Ù‚Ù… Ø§Ù„Ù…ÙˆØ¨Ø§ÙŠÙ„ Ø§ÙØªØ±Ø§Ø¶ÙŠØ§Ù‹ ÙˆÙ„Ø§ ØªÙØ¹Ø±Ø¶ Ø£ÙŠ Ø¨ÙŠØ§Ù†Ø§Øª Ø´Ø®ØµÙŠØ© Ø£Ùˆ Ø¨Ù†ÙƒÙŠØ© Ø¥Ø¶Ø§ÙÙŠØ©.'
                : 'Sensitive customer information is restricted: mobile numbers are partially masked by default.'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative flex-1 min-w-[280px]">
              <Search className={`absolute ${isAr ? 'right-3' : 'left-3'} top-2.5 w-4 h-4 text-slate-400`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAr ? 'Ø¨Ø­Ø« Ø¨Ø§Ù„Ø§Ø³Ù… Ø£Ùˆ Ø±Ù‚Ù… Ø§Ù„Ù…ÙˆØ¨Ø§ÙŠÙ„' : 'Search by name or phone'}
                className={`w-full ${isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#1A53D4] focus:ring-2 focus:ring-blue-100`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: isAr ? `Ø§Ù„ÙƒÙ„ (${filteredCustomers.length})` : `All (${filteredCustomers.length})` },
                { id: 'frequent', label: isAr ? 'Ù„Ø§Ø¹Ø¨ÙˆÙ† Ø¯Ø§Ø¦Ù…ÙˆÙ†' : 'Frequent Players' },
                { id: 'flagged', label: isAr ? 'Ù„Ø¯ÙŠÙ‡Ù… Ø¥Ù„ØºØ§Ø¡ / Ø¹Ø¯Ù… Ø­Ø¶ÙˆØ±' : 'Flagged (C/NS)' }
              ].map(filter => (
                <button
                  key={filter.id}
                  onClick={() => { setActiveFilter(filter.id as any); setCurrentPage(1); }}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    activeFilter === filter.id
                      ? 'bg-[#1A53D4] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Split View: Table + Profile */}
        <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-6 items-start">

          {/* Customer Table Section */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col">
            <div className="overflow-x-auto">
              <table className={`w-full text-${isAr ? 'right' : 'left'} border-collapse`}>
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">{isAr ? 'Ø§Ù„Ø¹Ù…ÙŠÙ„' : 'Customer'}</th>
                    <th className="py-3 px-4">{isAr ? 'Ø§Ù„Ù…ÙˆØ¨Ø§ÙŠÙ„' : 'Mobile'}</th>
                    <th className="py-3 px-4">{isAr ? 'Ø§Ù„Ø­Ø¬ÙˆØ²Ø§Øª / Ø§Ù„Ù…ÙƒØªÙ…Ù„' : 'Bookings / Done'}</th>
                    <th className="py-3 px-4">{isAr ? 'Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„Ù…Ø¯ÙÙˆØ¹' : 'Total Paid'}</th>
                    <th className="py-3 px-4">{isAr ? 'Ø¥Ù„ØºØ§Ø¡ / ØºÙŠØ§Ø¨' : 'C/NS'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {paginatedCustomers.map((c) => {
                    const isSelected = selectedCustomerId === c.id;
                    const totalCns = c.cancels + c.noshows;
                    return (
                      <tr
                        key={c.id}
                        onClick={() => setSelectedCustomerId(c.id)}
                        className={`cursor-pointer transition-colors ${isSelected ? 'bg-blue-50/50' : 'hover:bg-slate-50'}`}
                      >
                        <td className="py-4 px-4">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900">{c.name}</span>
                            <span className="text-[10px] text-slate-500">{c.regDate}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono text-xs text-slate-600" dir="ltr">{c.phone}</td>
                        <td className="py-4 px-4 font-mono text-slate-700" dir="ltr">{c.totalBookings} / {c.completedBookings}</td>
                        <td className="py-4 px-4 font-mono font-bold text-[#1A53D4]" dir="ltr">{c.totalSpent} EGP</td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] ${
                            totalCns > 0 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {c.cancels} / {c.noshows}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <footer className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                {isAr
                  ? `Ø¹Ø±Ø¶ ${paginatedCustomers.length} Ù…Ù† ${filteredCustomers.length} Ø¹Ù…ÙŠÙ„`
                  : `Showing ${paginatedCustomers.length} of ${filteredCustomers.length} customers`}
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="p-1.5 rounded border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>
                <span className="text-xs font-mono font-bold">{currentPage} / {totalPages}</span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="p-1.5 rounded border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>
            </footer>
          </section>

          {/* Selected Profile Section */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-6">
            <header className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#1A53D4] text-white flex items-center justify-center text-xl font-bold">
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <h2 className="text-lg font-bold text-slate-900">{selectedCustomer.name}</h2>
                  <span dir="ltr" className="text-xs font-mono text-slate-500">{selectedCustomer.phone}</span>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-blue-50 text-[#1A53D4] text-[10px] font-bold uppercase tracking-wider">
                {isAr ? 'Ù…Ù„Ù Ø§Ù„Ø¹Ù…ÙŠÙ„' : 'Profile'}
              </span>
            </header>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">{isAr ? 'ØªØ§Ø±ÙŠØ® Ø§Ù„ØªØ³Ø¬ÙŠÙ„' : 'Registered'}</span>
                <span className="text-sm font-mono font-bold text-slate-700" dir="ltr">{selectedCustomer.regDate}</span>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">{isAr ? 'Ø¢Ø®Ø± Ø­Ø¬Ø²' : 'Last Booking'}</span>
                <span className="text-sm font-mono font-bold text-slate-700" dir="ltr">{selectedCustomer.lastBookingDate}</span>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">{isAr ? 'Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„Ø­Ø¬ÙˆØ²Ø§Øª' : 'Total Bookings'}</span>
                <span className="text-sm font-bold text-slate-800">
                  {selectedCustomer.totalBookings} ({selectedCustomer.completedBookings} {isAr ? 'Ù…ÙƒØªÙ…Ù„' : 'Done'})
                </span>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">{isAr ? 'Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„Ù…Ø¯ÙÙˆØ¹' : 'Total Paid'}</span>
                <span className="text-sm font-mono font-bold text-[#1A53D4]" dir="ltr">{selectedCustomer.totalSpent} EGP</span>
              </div>
            </div>

            <div className={`p-4 rounded-lg border flex flex-col gap-2 ${
              (selectedCustomer.cancels + selectedCustomer.noshows) > 0
                ? 'bg-amber-50 border-amber-100 text-amber-900'
                : 'bg-emerald-50 border-emerald-100 text-emerald-900'
            }`}>
              <div className="flex items-center gap-2 font-bold text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{isAr ? 'Ø³Ø¬Ù„ Ø§Ù„Ø¥Ù„ØºØ§Ø¡ ÙˆØ¹Ø¯Ù… Ø§Ù„Ø­Ø¶ÙˆØ±' : 'Cancellation & No-Show History'}</span>
              </div>
              <p className="text-xs opacity-90">
                {isAr
                  ? `Ø­Ø¬ÙˆØ²Ø§Øª Ù…Ù„ØºØ§Ø©: ${selectedCustomer.cancels} â€¢ Ø¹Ø¯Ù… Ø­Ø¶ÙˆØ±: ${selectedCustomer.noshows}`
                  : `Cancelled: ${selectedCustomer.cancels} â€¢ No-Shows: ${selectedCustomer.noshows}`}
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <button className="w-full py-2.5 rounded-lg bg-[#1A53D4] hover:bg-[#1542ab] text-white text-sm font-medium transition-colors">
                {isAr ? 'ØªØ¹Ø¯ÙŠÙ„ Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø¹Ù…ÙŠÙ„' : 'Edit Customer'}
              </button>
              <button className="w-full py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors">
                {isAr ? 'Ø¹Ø±Ø¶ Ø³Ø¬Ù„ Ø§Ù„Ø­Ø¬ÙˆØ²Ø§Øª Ø§Ù„ÙƒØ§Ù…Ù„' : 'View Full Booking History'}
              </button>
            </div>
          </section>

        </div>
      </div>
    </AdminLayout>
  );
}
