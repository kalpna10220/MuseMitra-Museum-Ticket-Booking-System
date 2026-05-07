import { useState, useEffect } from 'react';
import api from '../../services/api';

const ViewBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => { fetchBookings(); }, [statusFilter]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      const { data } = await api.get('/bookings/admin', { params });
      setBookings(data.data);
      setSummary(data.summary);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const statusBadge = (status) => {
    const styles = { confirmed: 'bg-green-500/20 text-green-400', cancelled: 'bg-red-500/20 text-red-400', pending: 'bg-yellow-500/20 text-yellow-400' };
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${styles[status] || ''}`}>{status}</span>;
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-950"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-400"></div></div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-2">All Bookings</h1>
      <p className="text-gray-400 mb-8">View and manage all customer bookings</p>

      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total', value: summary.total, color: 'text-white' },
            { label: 'Confirmed', value: summary.confirmed, color: 'text-green-400' },
            { label: 'Pending', value: summary.pending, color: 'text-yellow-400' },
            { label: 'Cancelled', value: summary.cancelled, color: 'text-red-400' },
            { label: 'Revenue', value: `₹${summary.totalRevenue}`, color: 'text-amber-400' },
          ].map((s, i) => (
            <div key={i} className="bg-gray-900 border border-white/10 rounded-xl p-4">
              <p className="text-gray-500 text-xs">{s.label}</p>
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {['', 'confirmed', 'pending', 'cancelled'].map((s) => (
          <button key={s} onClick={() => setStatusFilter(s)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${statusFilter === s ? 'bg-amber-500/20 text-amber-400 border border-amber-500' : 'bg-gray-900 text-gray-400 border border-white/10 hover:border-gray-600'}`}>
            {s || 'All'}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-gray-900 border border-white/10 rounded-2xl">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 text-gray-400 font-medium">User</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium">Museum</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium">Date/Time</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium">Tickets</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium">Amount</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium">TXN ID</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-3 px-4"><p className="text-white">{b.user?.name}</p><p className="text-gray-500 text-xs">{b.user?.email}</p></td>
                <td className="py-3 px-4 text-white">{b.museum?.name}</td>
                <td className="py-3 px-4 text-gray-400 text-xs">{b.slot ? `${new Date(b.slot.date).toLocaleDateString('en-IN')} ${b.slot.startTime}–${b.slot.endTime}` : '—'}</td>
                <td className="py-3 px-4 text-white">{b.numberOfTickets}</td>
                <td className="py-3 px-4 text-amber-400 font-medium">₹{b.totalAmount}</td>
                <td className="py-3 px-4">{statusBadge(b.status)}</td>
                <td className="py-3 px-4 text-gray-500 text-xs font-mono">{b.paymentId?.transactionId || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && <p className="text-gray-500 text-center py-8">No bookings found.</p>}
      </div>
    </div>
  );
};

export default ViewBookings;
