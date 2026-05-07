import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const MuseumsPage = () => {
  const [museums, setMuseums] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'art', label: '🎨 Art' },
    { value: 'history', label: '📜 History' },
    { value: 'science', label: '🔬 Science' },
    { value: 'natural', label: '🌿 Natural' },
    { value: 'cultural', label: '🎭 Cultural' },
  ];

  useEffect(() => { fetchMuseums(); }, [search, category]);

  const fetchMuseums = async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (category !== 'all') params.category = category;
      const { data } = await api.get('/museums', { params });
      setMuseums(data.data);
    } catch (err) { console.error('Failed to fetch museums:', err); }
    finally { setLoading(false); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#2D2417] mb-2">Explore Museums</h1>
        <p className="text-[#6B5D4F]">Discover amazing museums and book your visit</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1">
          <input type="text" placeholder="Search museums by name or location..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#D9CFC7] rounded-xl text-[#2D2417] placeholder-[#B0A89E] focus:outline-none focus:border-[#C9B59C] transition-colors" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button key={cat.value} onClick={() => setCategory(cat.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                category === cat.value
                  ? 'bg-[#C9B59C]/20 text-[#6B4C2A] border border-[#C9B59C]'
                  : 'bg-white text-[#6B5D4F] border border-[#D9CFC7] hover:border-[#C9B59C]/50'
              }`}>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-[#D9CFC7] rounded-2xl overflow-hidden animate-pulse">
              <div className="h-48 bg-[#EFE9E3]" />
              <div className="p-6 space-y-3">
                <div className="h-6 bg-[#EFE9E3] rounded w-3/4" />
                <div className="h-4 bg-[#EFE9E3] rounded w-full" />
                <div className="h-4 bg-[#EFE9E3] rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : museums.length === 0 ? (
        <div className="text-center py-16">
          <span className="text-5xl mb-4 block">🏛️</span>
          <h3 className="text-xl text-[#2D2417] font-semibold mb-2">No museums found</h3>
          <p className="text-[#6B5D4F]">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {museums.map((museum) => (
            <Link key={museum._id} to={`/museums/${museum._id}`}
              className="group bg-white border border-[#D9CFC7] rounded-2xl overflow-hidden hover:border-[#C9B59C]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#D9CFC7]/30">
              <div className="relative h-48 overflow-hidden">
                <img src={museum.imageUrl} alt={museum.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=800'; }} />
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-white/80 backdrop-blur-sm text-[#6B4C2A] text-sm font-semibold rounded-full">₹{museum.ticketPrice}</span>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-1 bg-white/80 backdrop-blur-sm text-[#4A3D30] text-xs rounded-full capitalize">{museum.category}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#2D2417] mb-1 group-hover:text-[#8B6F47] transition-colors">{museum.name}</h3>
                <p className="text-[#6B5D4F] text-sm flex items-center gap-1 mb-3">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {museum.location}
                </p>
                <p className="text-[#8B7D6F] text-sm line-clamp-2">{museum.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-[#8B7D6F]">🕐 {museum.openingHours?.open} – {museum.openingHours?.close}</span>
                  <span className="text-[#8B6F47] text-sm font-medium group-hover:translate-x-1 transition-transform">View Details →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MuseumsPage;
