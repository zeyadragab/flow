import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PrivateRoute from './components/common/PrivateRoute';
import RoleRoute from './components/common/RoleRoute';

// Pages
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import MyBookings from './pages/MyBookings';
import Checkout from './pages/Checkout';
import WhiteMarket from './pages/WhiteMarket';
import FoodOrder from './pages/FoodOrder';

// Creator Pages
import CreatorDashboard from './pages/creator/Dashboard';
import CreateEvent from './pages/creator/CreateEvent';
import ManageEvents from './pages/creator/ManageEvents';
import Analytics from './pages/creator/Analytics';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageAllEvents from './pages/admin/ManageAllEvents';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/white-market" element={<WhiteMarket />} />

            {/* Protected User Routes */}
            <Route path="/profile" element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            } />
            <Route path="/my-bookings" element={
              <PrivateRoute>
                <MyBookings />
              </PrivateRoute>
            } />
            <Route path="/checkout" element={
              <PrivateRoute>
                <Checkout />
              </PrivateRoute>
            } />
            <Route path="/food-order/:eventId" element={
              <PrivateRoute>
                <FoodOrder />
              </PrivateRoute>
            } />

            {/* Creator Routes */}
            <Route path="/creator/dashboard" element={
              <RoleRoute allowedRoles={['creator', 'admin']}>
                <CreatorDashboard />
              </RoleRoute>
            } />
            <Route path="/creator/create-event" element={
              <RoleRoute allowedRoles={['creator', 'admin']}>
                <CreateEvent />
              </RoleRoute>
            } />
            <Route path="/creator/manage-events" element={
              <RoleRoute allowedRoles={['creator', 'admin']}>
                <ManageEvents />
              </RoleRoute>
            } />
            <Route path="/creator/analytics" element={
              <RoleRoute allowedRoles={['creator', 'admin']}>
                <Analytics />
              </RoleRoute>
            } />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={
              <RoleRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </RoleRoute>
            } />
            <Route path="/admin/users" element={
              <RoleRoute allowedRoles={['admin']}>
                <ManageUsers />
              </RoleRoute>
            } />
            <Route path="/admin/events" element={
              <RoleRoute allowedRoles={['admin']}>
                <ManageAllEvents />
              </RoleRoute>
            } />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;
