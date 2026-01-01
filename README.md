# FlowTech - Event Planning Platform

A comprehensive, full-stack event planning and booking platform with AI-powered features for your graduation project.

## 🚀 Features

### Core Features
- **Event Booking System**: Browse and purchase tickets for concerts, sports, conferences, and more
- **Multi-Role System**: Support for Users, Event Creators, and Administrators
- **Face ID Detection**: AI-powered facial recognition for secure, contactless event entry
- **AI Entrance Division**: Smart crowd management system that optimizes entrance flow
- **White Market**: Safe and secure ticket resale marketplace
- **Food & Beverage Service**: In-venue food ordering with pickup/delivery options
- **Real-time Updates**: Socket.io powered live notifications and updates

### Advanced Features
- **AI-Powered Recommendations**: Personalized event suggestions based on user preferences
- **Interactive Venue Maps**: Digital maps for large venues
- **Real-time Analytics**: Comprehensive dashboard for event creators
- **Payment Integration**: Secure payment processing with Stripe
- **QR Code Ticketing**: Digital tickets with QR codes

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time**: Socket.io
- **AI/ML**: Face-api.js for facial recognition
- **Payment**: Stripe
- **File Upload**: Cloudinary
- **Security**: Helmet, bcrypt, rate limiting

### Frontend
- **Framework**: React 18 with Vite
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **UI Components**: Framer Motion for animations
- **Forms**: Formik with Yup validation
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Charts**: Chart.js with react-chartjs-2
- **Maps**: React Leaflet
- **Real-time**: Socket.io Client

## 📁 Project Structure

```
flowtech/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── rateLimiter.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── Booking.js
│   │   ├── Ticket.js
│   │   ├── WhiteMarket.js
│   │   ├── FoodVendor.js
│   │   └── FoodOrder.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── ... (other routes)
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   └── store.js
│   │   ├── components/
│   │   │   ├── common/
│   │   │   └── layout/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── events/
│   │   │   ├── bookings/
│   │   │   ├── whiteMarket/
│   │   │   └── food/
│   │   ├── pages/
│   │   │   ├── creator/
│   │   │   ├── admin/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── ... (other pages)
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
NODE_ENV=development
PORT=5000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/flowtech
# Or use MongoDB Atlas:
mongodb+srv://zeyadboyka6_db_user:Ragab5993@flowtech.5iafc26.mongodb.net/?appName=flowtech
# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=30d

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe Payment
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

5. Start the backend server:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### Database Setup

#### Option 1: Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service
3. Use the connection string: `mongodb://localhost:27017/flowtech`

#### Option 2: MongoDB Atlas (Recommended)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Replace the MONGODB_URI in your `.env` file

## 🔑 Default User Roles

After starting the application, you can register users with different roles:
- **User**: Regular event attendee (default)
- **Creator**: Can create and manage events
- **Admin**: Full platform access (manually set in database)

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Change password

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Creator/Admin)
- `PUT /api/events/:id` - Update event (Creator/Admin)
- `DELETE /api/events/:id` - Delete event (Creator/Admin)

### Bookings
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:id` - Get booking details

### White Market
- `GET /api/white-market` - Get ticket listings
- `POST /api/white-market` - List ticket for resale
- `PUT /api/white-market/:id` - Update listing

### Food Orders
- `GET /api/food` - Get food vendors
- `POST /api/food/order` - Place food order
- `GET /api/food/orders` - Get user orders

## 🎨 Features Implementation Guide

### 1. Event Booking Flow
1. User browses events on `/events`
2. Selects an event to view details
3. Chooses ticket type and quantity
4. Proceeds to checkout
5. Completes payment via Stripe
6. Receives digital ticket with QR code

### 2. Face ID Entry System
- User uploads face data during registration (optional)
- At event entry, face is scanned and verified
- System grants access if match is found
- Fallback to QR code scanning if Face ID not registered

### 3. AI Entrance Division
- System analyzes ticket types and entrance capacities
- Assigns optimal entrance to each ticket holder
- Monitors real-time crowd flow
- Dynamically adjusts entrance assignments

### 4. White Market
- Users can list unwanted tickets
- Listings are verified and secured
- Other users can purchase resold tickets
- Secure transfer of ticket ownership

### 5. Food Ordering
- Users view available vendors at their event
- Browse menus and add items to cart
- Choose pickup or seat delivery
- Track order status in real-time

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS protection
- Helmet.js security headers
- Secure payment processing

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🧪 Testing

```bash
# Run backend tests
cd backend
npm test

# Run frontend tests
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment (e.g., Heroku, Railway, Render)
1. Set environment variables on your hosting platform
2. Connect your repository
3. Deploy

### Frontend Deployment (e.g., Vercel, Netlify)
1. Build the frontend:
```bash
cd frontend
npm run build
```
2. Deploy the `dist` folder

## 📝 Development Notes

### Adding New Features

1. **Backend**:
   - Create model in `models/`
   - Create controller in `controllers/`
   - Add routes in `routes/`
   - Update `server.js` to include routes

2. **Frontend**:
   - Create slice in `features/`
   - Add components in `components/`
   - Create pages in `pages/`
   - Update routes in `App.jsx`

### Code Style
- Use ES6+ features
- Follow consistent naming conventions
- Add comments for complex logic
- Use async/await for promises

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Check if MongoDB is running
- Verify connection string in `.env`
- Check network connectivity for Atlas

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
npx kill-port 5000

# Kill process on port 3000 (frontend)
npx kill-port 3000
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 🤝 Contributing

This is a graduation project. For improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is created for educational purposes as a graduation project.

## 👥 Team

Graduation Project - Event Planning Platform

## 📞 Support

For questions or issues, please create an issue in the repository.

---

**Built with ❤️ for graduation project**
