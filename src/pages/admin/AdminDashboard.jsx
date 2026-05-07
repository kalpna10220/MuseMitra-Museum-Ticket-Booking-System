import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ museums: 0, bookings: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [museumsRes, bookingsRes] = await Promise.all([
          api.get('/museums'),
          api.get('/bookings/admin'),
        ]);
        setStats({ museums: museumsRes.data.count, bookings: bookingsRes.data.summary });
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { title: 'Total Museums', value: stats.museums, icon: '🏛️', color: 'amber', link: '/admin/museums' },
    { title: 'Total Bookings', value: stats.bookings?.total || 0, icon: '🎫', color: 'blue', link: '/admin/bookings' },
    { title: 'Confirmed', value: stats.bookings?.confirmed || 0, icon: '✅', color: 'green', link: '/admin/bookings' },
    { title: 'Revenue', value: `₹${stats.bookings?.totalRevenue || 0}`, icon: '💰', color: 'emerald', link: '/admin/bookings' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-400"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
      <p className="text-gray-400 mb-8">Manage museums, slots, and bookings</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map((card, i) => (
          <Link key={i} to={card.link} className="bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition-all group">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm">{card.title}</p>
                <p className="text-2xl font-bold text-white mt-1">{card.value}</p>
              </div>
              <span className="text-3xl group-hover:scale-110 transition-transform">{card.icon}</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Link to="/admin/museums" className="bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition-all flex items-center gap-4">
          <span className="text-4xl">🏛️</span>
          <div><h3 className="text-white font-semibold">Manage Museums</h3><p className="text-gray-500 text-sm">Add, edit, or remove museums</p></div>
        </Link>
        <Link to="/admin/slots" className="bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition-all flex items-center gap-4">
          <span className="text-4xl">⏰</span>
          <div><h3 className="text-white font-semibold">Manage Slots</h3><p className="text-gray-500 text-sm">Create and manage time slots</p></div>
        </Link>
        <Link to="/admin/bookings" className="bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition-all flex items-center gap-4">
          <span className="text-4xl">📋</span>
          <div><h3 className="text-white font-semibold">View Bookings</h3><p className="text-gray-500 text-sm">All bookings and reports</p></div>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
