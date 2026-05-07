import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import SlotCard from '../components/SlotCard';
import PaymentModal from '../components/PaymentModal';

const MuseumDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [museum, setMuseum] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [tickets, setTickets] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showPayment, setShowPayment] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [museumRes, slotsRes] = await Promise.all([
          api.get(`/museums/${id}`),
          api.get(`/slots/${id}`),
        ]);
        setMuseum(museumRes.data.data);
        setSlots(slotsRes.data.data);
      } catch {
        navigate('/museums');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  const handleBooking = async (paymentMethod) => {
    if (!user) { navigate('/login'); return; }
    setBookingLoading(true);
    setMessage(null);
    try {
      const { data } = await api.post('/bookings', {
        slotId: selectedSlot._id,
        numberOfTickets: tickets,
        paymentMethod,
      });
      setMessage({ type: 'success', text: data.message });
      setShowPayment(false);
      setSelectedSlot(null);
      // Refresh slots
      const slotsRes = await api.get(`/slots/${id}`);
      setSlots(slotsRes.data.data);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Booking failed' });
      setShowPayment(false);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-400"></div>
      </div>
    );
  }

  if (!museum) return null;

  const totalAmount = museum.ticketPrice * tickets;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {message && (
        <div className={`mb-6 px-4 py-3 rounded-xl text-sm ${message.type === 'success' ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'}`}>
          {message.text}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Museum Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative rounded-2xl overflow-hidden h-72 sm:h-96">
            <img src={museum.imageUrl} alt={museum.name} className="w-full h-full object-cover"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=800'; }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="px-3 py-1 bg-amber-500/90 text-white text-xs font-semibold rounded-full capitalize">{museum.category}</span>
              <h1 className="text-3xl font-bold text-white mt-2">{museum.name}</h1>
              <p className="text-gray-300 flex items-center gap-1 mt-1">📍 {museum.location}</p>
            </div>
          </div>

          <div className="bg-gray-900 border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-3">About</h2>
            <p className="text-gray-400 leading-relaxed">{museum.description}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-400">
              <span>🕐 {museum.openingHours?.open} – {museum.openingHours?.close}</span>
              <span>💰 ₹{museum.ticketPrice} per ticket</span>
            </div>
          </div>

          {/* Slots */}
          <div className="bg-gray-900 border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-4">Available Time Slots</h2>
            {slots.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No slots available at this time.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {slots.map((slot) => (
                  <SlotCard key={slot._id} slot={slot} onSelect={setSelectedSlot} selected={selectedSlot} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-gray-900 border border-white/10 rounded-2xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-white">Book Tickets</h3>

            {selectedSlot ? (
              <>
                <div className="bg-gray-800/50 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-400">Slot</span><span className="text-white">{new Date(selectedSlot.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} • {selectedSlot.startTime}–{selectedSlot.endTime}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Available</span><span className="text-green-400">{selectedSlot.totalCapacity - selectedSlot.bookedCount} tickets</span></div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Number of Tickets</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setTickets(Math.max(1, tickets - 1))} className="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700 text-white hover:bg-gray-700 flex items-center justify-center text-lg">−</button>
                    <span className="text-white font-bold text-xl w-8 text-center">{tickets}</span>
                    <button onClick={() => setTickets(Math.min(10, tickets + 1))} className="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700 text-white hover:bg-gray-700 flex items-center justify-center text-lg">+</button>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-gray-400">Price per ticket</span><span className="text-white">₹{museum.ticketPrice}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-400">Quantity</span><span className="text-white">× {tickets}</span></div>
                  <div className="flex justify-between text-lg font-bold border-t border-white/10 pt-2"><span className="text-white">Total</span><span className="text-amber-400">₹{totalAmount}</span></div>
                </div>

                <button
                  onClick={() => { if (!user) { navigate('/login'); return; } setShowPayment(true); }}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all shadow-lg shadow-amber-500/20"
                >
                  Proceed to Payment
                </button>
              </>
            ) : (
              <p className="text-gray-500 text-sm text-center py-4">Select a time slot to begin booking</p>
            )}
          </div>
        </div>
      </div>

      <PaymentModal isOpen={showPayment} onClose={() => setShowPayment(false)} onPay={handleBooking} amount={totalAmount} loading={bookingLoading} />
    </div>
  );
};

export default MuseumDetailPage;
