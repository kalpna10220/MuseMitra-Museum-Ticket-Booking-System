# Frontend Documentation

The MuseMitra frontend is built for visual excellence and a premium user experience.

## Design System
- **Palette**: Warm cream and beige tones to reflect cultural heritage.
  - Background: `#F9F8F6`
  - Accent/Primary: `#C9B59C`
  - Text: `#2D2417`
- **Typography**: Clean, modern sans-serif fonts.
- **Glassmorphism**: Used in the Navbar and Modals for a contemporary feel.
- **Micro-interactions**: Hover effects on cards, animated buttons, and loading skeletons.

## Page Structure
- **Home**: Landing page with hero section and feature overview.
- **Museums**: Searchable grid of available museums with category filters.
- **MuseumDetail**: Detailed view including image, description, and time-slot selection.
- **MyBookings**: Dashboard for users to view and manage their tickets.
- **Admin**: Dashboard for museum and slot management.

## Key Components
- `Navbar`: Responsive navigation with auth state handling.
- `ChatWidget`: Floating chatbot interface.
- `SlotCard`: Interactive slot selection with availability indicators.
- `PaymentModal`: Mock checkout flow.
- `ProtectedRoute`: Route guard for authenticated and admin-only access.

## State Management
- `AuthContext`: Manages user session, login/logout logic, and role persistence.
- Local State: Used for form handling and data fetching in individual pages.
