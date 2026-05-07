# Installation & Setup Guide

Follow these steps to get MuseMitra running on your local machine.

## Prerequisites
- **Node.js**: v20 or higher.
- **MongoDB**: A running local instance or a remote Atlas URI.

## Installation

### 1. Clone the repository
```bash
git clone <repository_url>
cd MuseMitra
```

### 2. Backend Setup
```bash
cd backend
npm install
# Create a .env file with:
# MONGO_URI=mongodb://localhost:27017/musemitra
# JWT_SECRET=your_super_secret_key
# PORT=5000
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
# Create a .env file with:
# VITE_API_URL=http://localhost:5000/api
```

## Running the Application

### Seed the Database
Before first run, populate the database with museums and slots:
```bash
cd backend
npm run seed
```

### Start Development Servers
Run the backend:
```bash
cd backend
npm run dev
```

Run the frontend (in a separate terminal):
```bash
cd frontend
npm run dev
```

## Default Credentials
- **Admin**: `admin@musemitra.com` / `admin123`
- **Standard User**: `user@musemitra.com` / `user123`
