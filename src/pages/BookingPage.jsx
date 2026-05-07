import { Navigate } from 'react-router-dom';

// BookingPage is handled inline in MuseumDetailPage
// This component redirects to museums page
const BookingPage = () => {
  return <Navigate to="/museums" replace />;
};

export default BookingPage;
