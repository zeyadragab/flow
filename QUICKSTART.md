# FlowTech - Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (v16+) installed: `node --version`
- ✅ MongoDB installed locally OR MongoDB Atlas account
- ✅ Git installed (optional)

## 🚀 Quick Installation

### Option 1: Automatic Setup (Recommended)

```bash
# 1. Navigate to the project directory
cd flowtech

# 2. Install all dependencies (both backend and frontend)
npm run install-all

# This will install dependencies for both backend and frontend
```

### Option 2: Manual Setup

```bash
# Backend
cd backend
npm install

# Frontend (open new terminal)
cd frontend
npm install
```

## ⚙️ Configuration

### 1. Backend Configuration

Create `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

**Minimal `.env` configuration** for quick start:

```env
NODE_ENV=development
PORT=5000

# MongoDB (choose one)
# Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/flowtech

# Option B: MongoDB Atlas (recommended)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/flowtech

# JWT Secret (change this!)
JWT_SECRET=my-super-secret-jwt-key-12345

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

**Note**: For a quick start, you can use the above configuration. For full features (Stripe, Cloudinary, Email), see README.md.

### 2. MongoDB Setup

#### Option A: Local MongoDB
```bash
# Make sure MongoDB is running
# Windows: MongoDB should be running as a service
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Recommended - Free)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a free cluster
3. Get your connection string
4. Replace `MONGODB_URI` in `.env`

## 🏃 Running the Application

### Option 1: Run Both Servers Concurrently

```bash
# From the root directory
npm run dev
```

This will start:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:3000`

### Option 2: Run Servers Separately

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## ✅ Verification

1. Open your browser to `http://localhost:3000`
2. You should see the FlowTech homepage
3. Click "Sign Up" to create an account
4. Try logging in

## 🎯 First Steps

### 1. Create Your First User

1. Go to `http://localhost:3000/register`
2. Fill in the form:
   - Name: Your Name
   - Email: your@email.com
   - Password: password123
   - Role: Choose "Attend Events" (User) or "Create Events" (Creator)
3. Click "Create Account"

### 2. Test the Application

**As a User:**
- Browse events at `/events`
- View event details
- Check out the White Market

**As a Creator:**
- Go to Creator Dashboard
- Create your first event
- Manage your events

**As Admin:**
- Manually set role to 'admin' in MongoDB
- Access admin dashboard
- Manage all users and events

## 🔧 Troubleshooting

### Port Already in Use

**Backend (5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

**Frontend (3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### MongoDB Connection Error

**Issue**: Cannot connect to MongoDB

**Solutions**:
1. Check if MongoDB is running: `mongosh` or `mongo`
2. Verify `MONGODB_URI` in `.env`
3. For Atlas: Check network access and database user credentials

### Module Not Found

```bash
# Delete node_modules and reinstall
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors

- Make sure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Default should be `http://localhost:3000`

## 📱 Testing API with Postman

Download the Postman collection (coming soon) or test manually:

### Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

## 🎨 Next Steps

Once your application is running:

1. **Explore the codebase**:
   - Backend: `backend/models`, `backend/controllers`, `backend/routes`
   - Frontend: `frontend/src/pages`, `frontend/src/components`

2. **Implement features**:
   - Follow the [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)
   - Complete the event booking flow
   - Add Face ID features
   - Integrate Stripe payments

3. **Customize**:
   - Update colors in `tailwind.config.js`
   - Add your own images and branding
   - Modify the database schemas as needed

## 🆘 Need Help?

- Check [README.md](README.md) for full documentation
- Review [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) for feature implementation
- Look at existing code examples in the project

## 🎓 Project Structure Overview

```
flowtech/
├── backend/          # Express API server
│   ├── models/       # MongoDB schemas
│   ├── controllers/  # Route handlers
│   ├── routes/       # API routes
│   ├── middleware/   # Auth, error handling
│   └── server.js     # Entry point
├── frontend/         # React application
│   ├── src/
│   │   ├── pages/    # Route pages
│   │   ├── components/   # Reusable components
│   │   ├── features/ # Redux slices
│   │   └── App.jsx   # Main app component
│   └── index.html
└── package.json      # Root package for scripts
```

---

**You're all set! Happy coding! 🚀**

For detailed implementation of specific features, refer to [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md).
