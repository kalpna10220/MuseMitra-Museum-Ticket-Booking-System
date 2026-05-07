import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ChatWidget from './components/ChatWidget';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-[#F9F8F6] text-[#2D2417]">
          <Navbar />
          <main>
            <AppRoutes />
          </main>
          <ChatWidget />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
