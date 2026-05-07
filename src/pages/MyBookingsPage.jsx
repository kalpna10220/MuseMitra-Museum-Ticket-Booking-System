import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/bookings/me');
      setBookings(data.data);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancellingId(id);
    try {
      await api.delete(`/bookings/${id}`);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  const statusBadge = (status) => {
    const styles = {
      confirmed: 'bg-green-500/20 text-green-400',
      cancelled: 'bg-red-500/20 text-red-400',
      pending: 'bg-yellow-500/20 text-yellow-400',
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${styles[status] || 'bg-gray-700 text-gray-300'}`}>
        {status}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-400"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-2">My Bookings</h1>
      <p className="text-gray-400 mb-8">View and manage your museum bookings</p>

      {bookings.length === 0 ? (
        <div className="text-center py-16 bg-gray-900 border border-white/10 rounded-2xl">
          <span className="text-5xl mb-4 block">🎫</span>
          <h3 className="text-xl text-white font-semibold mb-2">No bookings yet</h3>
          <p className="text-gray-400 mb-6">Start exploring museums and book your first visit!</p>
          <Link to="/museums" className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all">
            Browse Museums
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking._id} className="bg-gray-900 border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              {/* Museum Image */}
              <div className="w-full sm:w-24 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img src={booking.museum?.imageUrl || 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=200'}
                  alt={booking.museum?.name} className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=200'; }} />
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-white font-semibold truncate">{booking.museum?.name || 'Museum'}</h3>
                  {statusBadge(booking.status)}
                </div>
                <p className="text-gray-400 text-sm mt-1">📍 {booking.museum?.location}</p>
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                  {booking.slot && (
                    <span>📅 {new Date(booking.slot.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} • {booking.slot.startTime}–{booking.slot.endTime}</span>
                  )}
                  <span>🎫 {booking.numberOfTickets} ticket{booking.numberOfTickets > 1 ? 's' : ''}</span>
                  <span className="text-amber-400 font-medium">₹{booking.totalAmount}</span>
                </div>
                {booking.paymentId && (
                  <p className="text-xs text-gray-600 mt-1">TXN: {booking.paymentId.transactionId}</p>
                )}
              </div>

              {/* Cancel Button */}
              {booking.status === 'confirmed' && (
                <button
                  onClick={() => handleCancel(booking._id)}
                  disabled={cancellingId === booking._id}
                  className="px-4 py-2 text-sm text-red-400 border border-red-500/30 rounded-xl hover:bg-red-500/10 transition-colors disabled:opacity-50 flex-shrink-0"
                >
                  {cancellingId === booking._id ? 'Cancelling...' : 'Cancel'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookingsPage;
