import { useState, useEffect } from 'react';
import api from '../../services/api';

const ManageMuseums = () => {
  const [museums, setMuseums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', location: '', ticketPrice: '', imageUrl: '', category: 'other' });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchMuseums(); }, []);

  const fetchMuseums = async () => {
    try {
      const { data } = await api.get('/museums');
      setMuseums(data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const resetForm = () => {
    setForm({ name: '', description: '', location: '', ticketPrice: '', imageUrl: '', category: 'other' });
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (museum) => {
    setForm({ name: museum.name, description: museum.description, location: museum.location, ticketPrice: museum.ticketPrice, imageUrl: museum.imageUrl || '', category: museum.category });
    setEditing(museum._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this museum?')) return;
    try { await api.delete(`/museums/${id}`); fetchMuseums(); }
    catch (err) { alert(err.response?.data?.message || 'Delete failed'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, ticketPrice: Number(form.ticketPrice) };
      if (editing) {
        await api.put(`/museums/${editing}`, payload);
      } else {
        await api.post('/museums', payload);
      }
      resetForm();
      fetchMuseums();
    } catch (err) { alert(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-950"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-400"></div></div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Manage Museums</h1>
          <p className="text-gray-400 mt-1">{museums.length} museums</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(!showForm); }} className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all">
          {showForm ? 'Cancel' : '+ Add Museum'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-900 border border-white/10 rounded-2xl p-6 mb-8 grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Location</label>
            <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Ticket Price (₹)</label>
            <input type="number" value={form.ticketPrice} onChange={(e) => setForm({ ...form, ticketPrice: e.target.value })} required className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500">
              {['art','history','science','natural','cultural','other'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-300 mb-1">Image URL</label>
            <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-300 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={3} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-amber-500" />
          </div>
          <div className="md:col-span-2">
            <button type="submit" disabled={saving} className="px-6 py-2 bg-amber-500 text-white font-semibold rounded-xl hover:bg-amber-600 transition-colors disabled:opacity-50">
              {saving ? 'Saving...' : editing ? 'Update Museum' : 'Create Museum'}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {museums.map((museum) => (
          <div key={museum._id} className="bg-gray-900 border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="w-20 h-16 rounded-xl overflow-hidden flex-shrink-0">
              <img src={museum.imageUrl} alt={museum.name} className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=200'; }} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold">{museum.name}</h3>
              <p className="text-gray-400 text-sm">{museum.location} • ₹{museum.ticketPrice} • {museum.category}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(museum)} className="px-3 py-1.5 text-sm text-amber-400 border border-amber-500/30 rounded-lg hover:bg-amber-500/10 transition-colors">Edit</button>
              <button onClick={() => handleDelete(museum._id)} className="px-3 py-1.5 text-sm text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-colors">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageMuseums;
