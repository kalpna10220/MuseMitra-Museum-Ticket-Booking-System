# System Architecture

MuseMitra follows a modern MERN-like architecture (MongoDB, Express, React, Node) with a decoupled chatbot service and a dedicated test suite.

## Tech Stack

### Backend
- **Framework**: Node.js with Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (JSON Web Tokens) with `bcryptjs` for password hashing.
- **Validation**: Joi (Request body validation)
- **Logging**: Morgan (HTTP request logger)

### Frontend
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS (Custom warm-tone design system)
- **State Management**: React Context API (AuthContext)
- **API Client**: Axios (with interceptors for JWT injection)
- **Routing**: React Router 7

### Chatbot
- **Engine**: Rule-based Pattern Matching (Native JS)
- **Data**: JSON-based intents and responses.

## System Design Patterns
- **Local-First Architecture**: Designed for responsive local development and low-latency interaction.
- **Atomic Operations**: `findOneAndUpdate` with condition checks is used for booking to prevent overbooking during concurrent requests.
- **Mock Services**: Integrated `paymentService` to simulate real-world payment gateways with probabilistic success/failure outcomes.
- **Centralized Error Handling**: A global Express middleware handles all Mongoose, JWT, and custom business errors consistently.

## Data Flow
1. **Frontend** sends a request to the `/api` proxy.
2. **Backend Middleware** validates the JWT and checks role-based permissions (for admin routes).
3. **Controller** processes business logic (e.g., checking slot capacity).
4. **Mongoose Models** interact with MongoDB.
5. **Controller** responds with a standardized JSON structure.
