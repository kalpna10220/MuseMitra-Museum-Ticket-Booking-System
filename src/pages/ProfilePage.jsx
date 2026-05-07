import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-[#2D2417] mb-8">My Profile</h1>
      <div className="bg-white border border-[#D9CFC7] rounded-2xl p-8 space-y-6 shadow-lg shadow-[#D9CFC7]/10">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#C9B59C] to-[#B09A7E] flex items-center justify-center text-2xl font-bold text-white">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2D2417]">{user.name}</h2>
            <p className="text-[#6B5D4F]">{user.email}</p>
            <span className="inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full bg-[#C9B59C]/20 text-[#6B4C2A] capitalize">{user.role}</span>
          </div>
        </div>
        <div className="border-t border-[#D9CFC7] pt-6 space-y-4">
          <div className="flex justify-between"><span className="text-[#8B7D6F]">Name</span><span className="text-[#2D2417] font-medium">{user.name}</span></div>
          <div className="flex justify-between"><span className="text-[#8B7D6F]">Email</span><span className="text-[#2D2417] font-medium">{user.email}</span></div>
          <div className="flex justify-between"><span className="text-[#8B7D6F]">Role</span><span className="text-[#2D2417] font-medium capitalize">{user.role}</span></div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
