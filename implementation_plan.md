# MuseMitra – Museum Ticket Booking System with Chatbot

A full-stack, local-first museum ticket booking system with user/admin workflows, mock payment, and a rule-based chatbot.

## Proposed Changes

The implementation follows the order specified in the masterprompt: **project structure → backend → frontend → chatbot → tests → documentation**.

---

### Phase 1: Project Structure & Configuration

#### [NEW] `backend/package.json`
Express.js server with dependencies: express, mongoose, bcryptjs, jsonwebtoken, joi, cors, dotenv, morgan.

#### [NEW] `backend/.env.example`
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/musemitra
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d
```

#### [NEW] `backend/server.js`
Entry point — connects to MongoDB, loads middleware, mounts route files.

#### [NEW] `frontend/` (Vite + React scaffold)
Created via `npx create-vite@latest ./ --template react`. Tailwind CSS v3 configured.

---

### Phase 2: Backend — Database Models (Mongoose)

#### [NEW] `backend/models/User.js`
Fields: name, email, password (hashed), role (`user`|`admin`), createdAt. Pre-save hook for bcrypt hashing.

#### [NEW] `backend/models/Museum.js`
Fields: name, description, location, imageUrl, ticketPrice, openingHours, createdAt.

#### [NEW] `backend/models/Slot.js`
Fields: museum (ref), date, startTime, endTime, totalCapacity, bookedCount. Virtual `availableCount`.

#### [NEW] `backend/models/Booking.js`
Fields: user (ref), museum (ref), slot (ref), numberOfTickets, totalAmount, status (`confirmed`|`cancelled`), paymentId (ref), createdAt.

#### [NEW] `backend/models/Payment.js`
Fields: booking (ref), user (ref), amount, status (`pending`|`success`|`failed`), method, transactionId (auto-generated), createdAt.

#### [NEW] `backend/models/ChatLog.js`
Fields: user (ref, optional), message, response, createdAt.

---

### Phase 3: Backend — Middleware, Controllers, Routes

#### [NEW] `backend/middleware/auth.js`
JWT verification middleware. Extracts user from token, attaches to `req.user`.

#### [NEW] `backend/middleware/adminAuth.js`
Checks `req.user.role === 'admin'`. Returns 403 otherwise.

#### [NEW] `backend/middleware/validate.js`
Generic Joi validation middleware factory.

#### [NEW] `backend/middleware/errorHandler.js`
Centralized error handler with structured JSON responses.

#### Auth
- `backend/controllers/authController.js` — register, login
- `backend/routes/authRoutes.js` — POST `/api/auth/register`, POST `/api/auth/login`

#### Museums
- `backend/controllers/museumController.js` — getAll, getById, create, update, delete
- `backend/routes/museumRoutes.js` — public GET routes + admin CRUD

#### Slots
- `backend/controllers/slotController.js` — getByMuseum, create, update
- `backend/routes/slotRoutes.js`

#### Bookings
- `backend/controllers/bookingController.js` — create (with duplicate check + slot availability), cancel, getMyBookings, getAllBookings (admin)
- `backend/routes/bookingRoutes.js`
- Business logic: atomic slot update with `$inc` + availability check to prevent overbooking.

#### Payment
- `backend/controllers/paymentController.js` — processPayment (mock — 90% success simulation)
- `backend/services/paymentService.js` — mock payment gateway logic

#### Chatbot
- `backend/routes/chatRoutes.js` — POST `/api/chat`
- `backend/controllers/chatController.js`

#### [NEW] `backend/config/db.js`
MongoDB connection helper using Mongoose.

#### [NEW] `backend/utils/seedData.js`
Script to seed: 1 admin user, 3 museums, time slots, sample bookings.

---

### Phase 4: Frontend — Core Setup & Auth

#### [NEW] `frontend/src/services/api.js`
Axios instance with base URL and JWT interceptor.

#### [NEW] `frontend/src/context/AuthContext.jsx`
React context for user state, login, logout, register functions. Persists token to localStorage.

#### [NEW] `frontend/src/components/Navbar.jsx`
Responsive nav with logo, museum browse, my bookings, login/register, admin link (conditional).

#### [NEW] `frontend/src/components/ProtectedRoute.jsx`
Wrapper that redirects unauthenticated users to login.

#### [NEW] `frontend/src/pages/LoginPage.jsx`
#### [NEW] `frontend/src/pages/RegisterPage.jsx`
#### [NEW] `frontend/src/pages/ProfilePage.jsx`

---

### Phase 5: Frontend — Museum Browsing & Booking Flow

#### [NEW] `frontend/src/pages/MuseumsPage.jsx`
Grid of museum cards with image, name, location, price. Search/filter bar.

#### [NEW] `frontend/src/pages/MuseumDetailPage.jsx`
Full museum info + slot availability calendar/list. "Book Now" button per slot.

#### [NEW] `frontend/src/pages/BookingPage.jsx`
Select number of tickets → mock payment step → confirmation screen.

#### [NEW] `frontend/src/pages/MyBookingsPage.jsx`
User's booking history with status badges and cancel button.

#### [NEW] `frontend/src/components/SlotCard.jsx`
Individual slot display with date, time, availability count.

#### [NEW] `frontend/src/components/PaymentModal.jsx`
Mock payment form (card number field — no real processing). Simulates success/failure.

---

### Phase 6: Frontend — Admin Panel

#### [NEW] `frontend/src/pages/admin/AdminDashboard.jsx`
Overview cards: total museums, total bookings, revenue summary.

#### [NEW] `frontend/src/pages/admin/ManageMuseums.jsx`
CRUD table for museums with add/edit modals.

#### [NEW] `frontend/src/pages/admin/ManageSlots.jsx`
Slot management per museum.

#### [NEW] `frontend/src/pages/admin/ViewBookings.jsx`
All bookings table with filters by status, museum, date.

---

### Phase 7: Chatbot Module

#### [NEW] `chatbot/intents/intents.json`
JSON file with intent patterns and responses for: greeting, timings, ticket price, slot availability, booking steps, cancellation rules, contact, thanks.

#### [NEW] `chatbot/chatbotService.js`
Pattern matching engine: tokenizes user input, matches against intent keywords, returns best-match response or fallback.

#### [NEW] `frontend/src/components/ChatWidget.jsx`
Floating chat bubble (bottom-right), expandable chat window with message history, input field.

---

### Phase 8: Tests & Documentation

#### [NEW] `tests/auth.test.js`
- Successful registration
- Duplicate email registration
- Successful login
- Invalid credentials login

#### [NEW] `tests/booking.test.js`
- Successful booking
- Duplicate booking attempt
- Slot unavailability
- Booking cancellation

#### [NEW] `tests/payment.test.js`
- Payment success flow
- Payment failure rollback

#### [NEW] `tests/chatbot.test.js`
- FAQ response matching
- Unknown query fallback

#### [NEW] `tests/setup.js`
Test database connection and cleanup helpers.

#### [NEW] `README.md`
Local-only setup guide with prerequisites, install steps, seed commands, running instructions.

---

## Key Design Decisions

1. **Mock Payment**: 90% random success rate to simulate real payment behavior. On failure, booking is rolled back and slot capacity is restored.
2. **Duplicate Booking Prevention**: Before creating a booking, check if the user already has a confirmed booking for the same slot.
3. **Atomic Slot Updates**: Use MongoDB `findOneAndUpdate` with `$inc` and a condition `bookedCount < totalCapacity` to prevent race conditions.
4. **Chatbot**: Rule-based keyword matching with scored confidence. No external NLP API needed.
5. **Tailwind CSS v3**: Per masterprompt requirement. Will configure with Vite plugin.

## Open Questions

> [!IMPORTANT]
> **MongoDB**: The project requires MongoDB running locally. Do you already have MongoDB installed, or should I include Docker Compose for a containerized MongoDB instance?

> [!NOTE]
> **Image Assets**: Museum images will use placeholder URLs from Unsplash. Should I generate custom images instead?

## Verification Plan

### Automated Tests
- `npm test` in backend — runs Jest + Supertest suite against a test MongoDB database
- Manual browser testing of all user flows

### Manual Verification
1. Start MongoDB locally
2. Run `npm run seed` to populate test data
3. Run backend: `npm run dev` (port 5000)
4. Run frontend: `npm run dev` (port 5173)
5. Test: register → browse museums → book ticket → view bookings → cancel → admin CRUD → chatbot
