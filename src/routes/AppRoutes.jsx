import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ProfilePage from '../pages/ProfilePage';
import MuseumsPage from '../pages/MuseumsPage';
import MuseumDetailPage from '../pages/MuseumDetailPage';
import MyBookingsPage from '../pages/MyBookingsPage';
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageMuseums from '../pages/admin/ManageMuseums';
import ManageSlots from '../pages/admin/ManageSlots';
import ViewBookings from '../pages/admin/ViewBookings';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/museums" element={<MuseumsPage />} />
    <Route path="/museums/:id" element={<MuseumDetailPage />} />

    {/* Protected user routes */}
    <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
    <Route path="/bookings" element={<ProtectedRoute><MyBookingsPage /></ProtectedRoute>} />

    {/* Protected admin routes */}
    <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
    <Route path="/admin/museums" element={<ProtectedRoute adminOnly><ManageMuseums /></ProtectedRoute>} />
    <Route path="/admin/slots" element={<ProtectedRoute adminOnly><ManageSlots /></ProtectedRoute>} />
    <Route path="/admin/bookings" element={<ProtectedRoute adminOnly><ViewBookings /></ProtectedRoute>} />
  </Routes>
);

export default AppRoutes;
