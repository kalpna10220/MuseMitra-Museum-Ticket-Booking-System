# MuseMitra – Museum Ticket Booking System with Chatbot

A full-stack, local-first museum ticket booking system built with **React + Vite + Tailwind CSS** (frontend) and **Node.js + Express + MongoDB** (backend). Includes admin panel, mock payment, and rule-based chatbot.

---

## Prerequisites

Before running this project, make sure you have the following installed on your machine:

| Tool       | Version | Download Link                                                  |
| ---------- | ------- | -------------------------------------------------------------- |
| **Node.js** | >= 18.x | [https://nodejs.org/](https://nodejs.org/)                     |
| **npm**     | >= 9.x  | Comes with Node.js                                             |
| **MongoDB** | >= 6.x  | [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community) |

### Verify installations

```bash
node --version    # Should show v18.x or higher
npm --version     # Should show 9.x or higher
mongod --version  # Should show 6.x or higher
```

> **Note:** If you don't want to install MongoDB locally, you can use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free tier and update the `MONGO_URI` in your `.env` file. Or you can use Docker (see below).

---

## Project Structure

```
MuseMitra/
├── frontend/                    # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── SlotCard.jsx
│   │   │   ├── PaymentModal.jsx
│   │   │   └── ChatWidget.jsx
│   │   ├── pages/               # Page-level components
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── MuseumsPage.jsx
│   │   │   ├── MuseumDetailPage.jsx
│   │   │   ├── BookingPage.jsx
│   │   │   ├── MyBookingsPage.jsx
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── ManageMuseums.jsx
│   │   │       ├── ManageSlots.jsx
│   │   │       └── ViewBookings.jsx
│   │   ├── services/            # API client (Axios)
│   │   │   └── api.js
│   │   ├── routes/              # React Router config
│   │   │   └── AppRoutes.jsx
│   │   ├── context/             # React Context (Auth state)
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env                     # Frontend env (VITE_API_URL)
│   ├── .env.example
│   ├── vite.config.js
│   └── package.json
│
├── backend/                     # Node.js + Express
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── models/                  # Mongoose schemas
│   │   ├── User.js
│   │   ├── Museum.js
│   │   ├── Slot.js
│   │   ├── Booking.js
│   │   ├── Payment.js
│   │   └── ChatLog.js
│   ├── controllers/             # Request handlers
│   │   ├── authController.js
│   │   ├── museumController.js
│   │   ├── slotController.js
│   │   ├── bookingController.js
│   │   ├── paymentController.js
│   │   └── chatController.js
│   ├── routes/                  # Express route definitions
│   │   ├── authRoutes.js
│   │   ├── museumRoutes.js
│   │   ├── slotRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── chatRoutes.js
│   ├── middleware/              # Auth, validation, errors
│   │   ├── auth.js
│   │   ├── adminAuth.js
│   │   ├── validate.js
│   │   └── errorHandler.js
│   ├── services/
│   │   └── paymentService.js    # Mock payment gateway
│   ├── utils/
│   │   └── seedData.js          # Database seeder script
│   ├── server.js                # Entry point
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── chatbot/                     # Rule-based chatbot engine
│   ├── intents/
│   │   └── intents.json         # Intent patterns & responses
│   ├── responses/
│   │   └── responses.json       # Fallback responses
│   └── chatbotService.js        # Pattern matching engine
│
├── tests/                       # Jest + Supertest tests
│   ├── setup.js
│   ├── auth.test.js
│   ├── booking.test.js
│   ├── payment.test.js
│   └── chatbot.test.js
│
├── .gitignore
├── masterprompt.md
└── README.md                    # ← You are here
```

---

## Environment Setup

### Step 1: Clone / Open the project

```bash
cd d:\MuseMitra
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd ..\frontend
npm install
```

### Step 4: Configure Environment Variables

Both `.env` files are pre-configured with local defaults. Review and update if needed:

**Backend** (`backend/.env`):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/musemitra
JWT_SECRET=musemitra_dev_secret_key_2024
JWT_EXPIRE=7d
NODE_ENV=development
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

> **Important:** Change `JWT_SECRET` to a strong random string before any real use.

### Step 5: Start MongoDB

Make sure MongoDB is running locally:

```bash
# Windows (if installed as service, it auto-starts)
# Otherwise, run:
mongod

# Or if using MongoDB as a background service:
net start MongoDB
```

---

## Running the Application

### Start Backend (Terminal 1)

```bash
cd d:\MuseMitra\backend
npm run dev
```

The API server will start on **http://localhost:5000**

### Start Frontend (Terminal 2)

```bash
cd d:\MuseMitra\frontend
npm run dev
```

The frontend will start on **http://localhost:5173**

> The Vite dev server proxies `/api` requests to the backend automatically.

---

## Seeding the Database

After implementation is complete, populate the database with sample data:

```bash
cd d:\MuseMitra\backend
npm run seed
```

This will create:
- 1 admin user (`admin@musemitra.com` / `admin123`)
- 1 regular user (`user@musemitra.com` / `user123`)
- 3 sample museums with images
- Multiple time slots per museum
- Sample bookings

---

## Running Tests

```bash
cd d:\MuseMitra\backend
npm test
```

---

## API Endpoints Overview

| Method | Endpoint                  | Auth     | Description                |
| ------ | ------------------------- | -------- | -------------------------- |
| POST   | `/api/auth/register`      | No       | Register new user          |
| POST   | `/api/auth/login`         | No       | Login & get JWT token      |
| GET    | `/api/museums`            | No       | List all museums           |
| GET    | `/api/museums/:id`        | No       | Get museum details         |
| GET    | `/api/slots/:museumId`    | No       | Get available slots        |
| POST   | `/api/bookings`           | User     | Create a booking           |
| DELETE | `/api/bookings/:id`       | User     | Cancel a booking           |
| GET    | `/api/bookings/me`        | User     | Get user's bookings        |
| POST   | `/api/admin/museums`      | Admin    | Add a museum               |
| PUT    | `/api/admin/museums/:id`  | Admin    | Update a museum            |
| DELETE | `/api/admin/museums/:id`  | Admin    | Delete a museum            |
| POST   | `/api/admin/slots`        | Admin    | Create a time slot         |
| PUT    | `/api/admin/slots/:id`    | Admin    | Update a time slot         |
| GET    | `/api/admin/bookings`     | Admin    | View all bookings          |
| POST   | `/api/chat`               | Optional | Send message to chatbot    |

---

## Tech Stack

| Layer          | Technology                          |
| -------------- | ----------------------------------- |
| Frontend       | React 19, Vite, Tailwind CSS v4     |
| HTTP Client    | Axios                               |
| Routing        | React Router DOM v7                 |
| Backend        | Node.js, Express.js                 |
| Database       | MongoDB, Mongoose                   |
| Auth           | JWT, bcryptjs                       |
| Validation     | Joi                                 |
| Chatbot        | Rule-based keyword matching         |
| Testing        | Jest, Supertest                     |

---

## Docker Alternative (Optional)

If you prefer Docker for MongoDB instead of a local install:

```bash
docker run -d --name musemitra-mongo -p 27017:27017 mongo:7
```

No other Docker configuration is needed. The backend and frontend run natively via Node.js.

---

## Important Notes

- This project is designed for **local development and testing only**
- No cloud deployment, hosting, or production config is included
- The payment system uses a **mock flow** (no real payment processing)
- All files currently contain placeholder comments — implementation will follow
