import { useState, useEffect } from 'react';
import api from '../../services/api';

const ManageSlots = () => {
  const [museums, setMuseums] = useState([]);
  const [selectedMuseum, setSelectedMuseum] = useState('');
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ date: '', startTime: '', endTime: '', totalCapacity: 50 });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/museums').then(({ data }) => setMuseums(data.data)).catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedMuseum) fetchSlots();
  }, [selectedMuseum]);

  const fetchSlots = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/slots/${selectedMuseum}`);
      setSlots(data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!selectedMuseum) { alert('Select a museum first'); return; }
    setSaving(true);
    try {
      await api.post('/slots', { museum: selectedMuseum, ...form, totalCapacity: Number(form.totalCapacity) });
      fetchSlots();
      setForm({ date: '', startTime: '', endTime: '', totalCapacity: 50 });
    } catch (err) { alert(err.response?.data?.message || 'Failed to create slot'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this slot?')) return;
    try { await api.delete(`/slots/${id}`); fetchSlots(); }
    catch (err) { alert(err.response?.data?.message || 'Delete failed'); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-2">Manage Slots</h1>
      <p className="text-gray-400 mb-8">Create and manage time slots per museum</p>

      {/* Museum selector */}
      <div className="mb-6">
        <label className="block text-sm text-gray-300 mb-1">Select Museum</label>
        <select value={selectedMuseum} onChange={(e) => setSelectedMuseum(e.target.value)} className="w-full max-w-md px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500">
          <option value="">-- Choose a museum --</option>
          {museums.map((m) => <option key={m._id} value={m._id}>{m.name}</option>)}
        </select>
      </div>

      {selectedMuseum && (
        <>
          {/* Create Slot Form */}
          <form onSubmit={handleCreate} className="bg-gray-900 border border-white/10 rounded-2xl p-6 mb-8 grid sm:grid-cols-2 md:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Start Time</label>
              <input type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} required className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">End Time</label>
              <input type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} required className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Capacity</label>
              <input type="number" value={form.totalCapacity} onChange={(e) => setForm({ ...form, totalCapacity: e.target.value })} required min={1} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500" />
            </div>
            <button type="submit" disabled={saving} className="px-4 py-2 bg-amber-500 text-white font-semibold rounded-xl hover:bg-amber-600 transition-colors disabled:opacity-50">
              {saving ? 'Creating...' : 'Add Slot'}
            </button>
          </form>

          {/* Slots List */}
          {loading ? (
            <div className="text-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-amber-400 mx-auto"></div></div>
          ) : slots.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No slots found for this museum.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Date</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Time</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Capacity</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Booked</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Available</th>
                    <th className="text-right py-3 px-4 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {slots.map((slot) => (
                    <tr key={slot._id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-3 px-4 text-white">{new Date(slot.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                      <td className="py-3 px-4 text-white">{slot.startTime} – {slot.endTime}</td>
                      <td className="py-3 px-4 text-white">{slot.totalCapacity}</td>
                      <td className="py-3 px-4 text-white">{slot.bookedCount}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${slot.availableCount > 5 ? 'bg-green-500/20 text-green-400' : slot.availableCount > 0 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                          {slot.availableCount}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button onClick={() => handleDelete(slot._id)} className="text-red-400 hover:text-red-300 text-xs">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ManageSlots;
