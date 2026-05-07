import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#C9B59C]/10 via-transparent to-[#EFE9E3]/30" />
        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-32 relative">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-6xl mb-6 block animate-bounce">🏛️</span>
            <h1 className="text-4xl sm:text-6xl font-bold text-[#2D2417] mb-6 leading-tight">
              Discover & Book{' '}
              <span className="bg-gradient-to-r from-[#8B6F47] to-[#C9B59C] bg-clip-text text-transparent">
                Museum Visits
              </span>
            </h1>
            <p className="text-lg text-[#6B5D4F] mb-10 max-w-xl mx-auto">
              Explore India's finest museums. Check slot availability, book tickets instantly, and enjoy a seamless cultural experience.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                to="/museums"
                className="px-8 py-4 bg-gradient-to-r from-[#C9B59C] to-[#B09A7E] text-white font-semibold rounded-xl hover:from-[#B09A7E] hover:to-[#9A8268] transition-all duration-200 shadow-xl shadow-[#C9B59C]/20 text-lg"
              >
                Explore Museums
              </Link>
              {!user && (
                <Link
                  to="/register"
                  className="px-8 py-4 border border-[#D9CFC7] text-[#6B5D4F] font-semibold rounded-xl hover:bg-[#EFE9E3] transition-all duration-200 text-lg"
                >
                  Create Account
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-[#2D2417] text-center mb-12">Why Choose MuseMitra?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: '🔍', title: 'Discover Museums', desc: 'Browse a curated collection of museums with detailed info, photos, and visitor reviews.' },
            { icon: '⚡', title: 'Instant Booking', desc: 'Check real-time slot availability and book tickets instantly with our seamless process.' },
            { icon: '🤖', title: 'Smart Assistant', desc: 'Our chatbot is here 24/7 to answer your questions and guide you through booking.' },
          ].map((f, i) => (
            <div key={i} className="bg-[#EFE9E3] border border-[#D9CFC7] rounded-2xl p-8 hover:border-[#C9B59C]/50 transition-all duration-300 group">
              <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">{f.icon}</span>
              <h3 className="text-xl font-bold text-[#2D2417] mb-2">{f.title}</h3>
              <p className="text-[#6B5D4F]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-[#D9CFC7] bg-[#EFE9E3]/50">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '50+', label: 'Museums' },
              { num: '10K+', label: 'Happy Visitors' },
              { num: '24/7', label: 'Chatbot Support' },
              { num: '99%', label: 'Satisfaction' },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-3xl font-bold bg-gradient-to-r from-[#8B6F47] to-[#C9B59C] bg-clip-text text-transparent">{s.num}</div>
                <div className="text-[#6B5D4F] text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#D9CFC7] py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-[#8B7D6F] text-sm">
          <p>© 2024 MuseMitra. Museum Ticket Booking System. Built for local development.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
