# 🎉 FlowTech - Event Planning Platform

> A comprehensive, full-stack event planning and booking platform with AI-powered features - Graduation Project

[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)](https://www.mongodb.com/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-brightgreen)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

FlowTech is a modern event planning platform that combines cutting-edge technology with user-friendly design. Built as a graduation project, it demonstrates proficiency in full-stack development, AI integration, and scalable architecture.

### Key Highlights

- 🎫 **Smart Event Booking** - Seamless ticket purchasing with real-time availability
- 🔐 **Face ID Security** - AI-powered facial recognition for entry (optional feature)
- 🚪 **AI Entrance Division** - Intelligent crowd management system
- 🎟️ **White Market** - Safe and verified ticket resale marketplace
- 🍔 **Food Ordering** - In-venue food and beverage service
- 📊 **Analytics Dashboard** - Real-time insights for event creators
- 💳 **Secure Payments** - Stripe integration for safe transactions

## ✨ Features

### Core Features

- **Multi-Role System**: Support for Users, Event Creators, and Administrators
- **Event Management**: Full CRUD operations for events with rich media support
- **Booking System**: Real-time ticket booking with QR code generation
- **Payment Integration**: Secure payment processing via Stripe
- **Real-time Updates**: Live notifications using Socket.io

### Advanced Features

- **AI Recommendations**: Personalized event suggestions
- **Interactive Maps**: Digital venue maps with seat selection
- **Ticket Resale**: Verified white market for safe ticket transfers
- **Food Service**: Order food and drinks directly from your seat
- **Analytics**: Comprehensive dashboard for event creators

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time**: Socket.io
- **Payment**: Stripe
- **Security**: Helmet, bcrypt, rate limiting

### Frontend
- **Framework**: React 18 with Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Charts**: Chart.js

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas account)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/flowtech.git
cd flowtech
```

2. **Install dependencies**
```bash
# Install all dependencies (backend + frontend)
npm run install-all
```

3. **Configure environment variables**
```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and other credentials
```

4. **Start development servers**
```bash
# From root directory - starts both backend and frontend
npm run dev

# OR start separately:
# Backend (from backend directory)
npm run dev

# Frontend (from frontend directory)
npm run dev
```

5. **Open your browser**
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

### Quick Setup Guide

For detailed setup instructions, see [QUICKSTART.md](QUICKSTART.md)

## 📁 Project Structure

```
flowtech/
├── backend/              # Express API server
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   └── server.js        # Entry point
├── frontend/            # React application
│   ├── public/          # Static files
│   └── src/
│       ├── app/         # Redux store
│       ├── components/  # React components
│       ├── features/    # Redux slices
│       ├── pages/       # Page components
│       └── utils/       # Utility functions
└── docs/                # Documentation
```

## 📚 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Get up and running in 5 minutes
- **[IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)** - Detailed implementation examples
- **[DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md)** - 12-week development plan
- **[FEATURES_CHECKLIST.md](FEATURES_CHECKLIST.md)** - Feature tracking checklist
- **[API Documentation](docs/API.md)** - API endpoints reference

## 🎨 Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Event Listing
![Events](screenshots/events.png)

### Booking Flow
![Booking](screenshots/booking.png)

### Creator Dashboard
![Dashboard](screenshots/dashboard.png)

*Note: Screenshots will be added as features are completed*

## 🗺️ Roadmap

### ✅ Phase 1 - Foundation (Completed)
- [x] Project setup and architecture
- [x] Authentication system
- [x] Database models
- [x] Basic UI/UX

### 🔨 Phase 2 - Core Features (In Progress)
- [ ] Event management system
- [ ] Booking and ticketing
- [ ] Payment integration
- [ ] Creator dashboard

### 📅 Phase 3 - Advanced Features (Planned)
- [ ] White market implementation
- [ ] Food ordering system
- [ ] AI recommendations
- [ ] Face ID integration
- [ ] Interactive venue maps

### 🚀 Phase 4 - Enhancement (Future)
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Social features
- [ ] Multi-language support

## 🧪 Testing

```bash
# Run backend tests
cd backend
npm test

# Run frontend tests
cd frontend
npm test
```

## 🤝 Contributing

This is a graduation project, but contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Zeyad Boyka**
- Email: zeyadboyka6@gmail.com
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- MongoDB Atlas for database hosting
- Stripe for payment infrastructure
- All open-source libraries used in this project

## 📞 Support

For questions or support, please:
- Open an issue on GitHub
- Email: zeyadboyka6@gmail.com

---

**⭐ If you like this project, please give it a star!**

Built with ❤️ for graduation project
