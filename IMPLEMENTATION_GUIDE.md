# FlowTech Implementation Guide

This guide provides detailed implementation steps for all features of the FlowTech event planning platform.

## Table of Contents
1. [Backend Implementation](#backend-implementation)
2. [Frontend Implementation](#frontend-implementation)
3. [AI Features](#ai-features)
4. [Payment Integration](#payment-integration)
5. [Advanced Features](#advanced-features)

---

## Backend Implementation

### 1. Event Management Controllers

Create `backend/controllers/eventController.js`:

```javascript
import Event from '../models/Event.js';
import { AppError } from '../middleware/errorHandler.js';

// Get all events with filtering and pagination
export const getEvents = async (req, res, next) => {
  try {
    const {
      category,
      search,
      startDate,
      endDate,
      page = 1,
      limit = 12
    } = req.query;

    const query = { status: 'published' };

    if (category) query.category = category;
    if (search) {
      query.$text = { $search: search };
    }
    if (startDate || endDate) {
      query['dateTime.start'] = {};
      if (startDate) query['dateTime.start'].$gte = new Date(startDate);
      if (endDate) query['dateTime.start'].$lte = new Date(endDate);
    }

    const events = await Event.find(query)
      .populate('creator', 'name avatar')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ 'dateTime.start': 1 });

    const count = await Event.countDocuments(query);

    res.json({
      success: true,
      data: events,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    });
  } catch (error) {
    next(error);
  }
};

// Create new event
export const createEvent = async (req, res, next) => {
  try {
    req.body.creator = req.user._id;

    // AI-powered entrance assignment
    if (req.body.entrances && req.body.ticketTypes) {
      req.body.entrances = assignEntrancesToTickets(
        req.body.entrances,
        req.body.ticketTypes
      );
    }

    const event = await Event.create(req.body);

    res.status(201).json({
      success: true,
      data: event
    });
  } catch (error) {
    next(error);
  }
};

// AI-powered entrance assignment algorithm
function assignEntrancesToTickets(entrances, ticketTypes) {
  // Simple distribution algorithm
  // In production, use more sophisticated AI
  const totalCapacity = entrances.reduce((sum, e) => sum + e.capacity, 0);
  const totalTickets = ticketTypes.reduce((sum, t) => sum + t.quantity, 0);

  return entrances.map((entrance, index) => {
    const proportion = entrance.capacity / totalCapacity;
    const assignedTypes = ticketTypes
      .slice(
        Math.floor(index * ticketTypes.length / entrances.length),
        Math.floor((index + 1) * ticketTypes.length / entrances.length)
      )
      .map(t => t.name);

    return {
      ...entrance,
      assignedTicketTypes: assignedTypes
    };
  });
}
```

### 2. Booking System Controller

Create `backend/controllers/bookingController.js`:

```javascript
import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import Ticket from '../models/Ticket.js';
import QRCode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';

export const createBooking = async (req, res, next) => {
  try {
    const { eventId, tickets } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return next(new AppError('Event not found', 404));
    }

    // Calculate total amount
    let totalAmount = 0;
    for (const ticket of tickets) {
      const ticketType = event.ticketTypes.find(
        t => t.name === ticket.ticketType
      );

      if (!ticketType) {
        return next(new AppError('Invalid ticket type', 400));
      }

      if (ticketType.sold + ticket.quantity > ticketType.quantity) {
        return next(new AppError('Not enough tickets available', 400));
      }

      totalAmount += ticketType.price * ticket.quantity;
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      event: eventId,
      tickets,
      totalAmount,
      paymentMethod: 'stripe',
      paymentStatus: 'pending'
    });

    res.status(201).json({
      success: true,
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

export const confirmBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return next(new AppError('Booking not found', 404));
    }

    // Update booking status
    booking.paymentStatus = 'completed';
    booking.bookingStatus = 'confirmed';
    await booking.save();

    // Create individual tickets
    const ticketsToCreate = [];
    for (const ticketInfo of booking.tickets) {
      for (let i = 0; i < ticketInfo.quantity; i++) {
        const qrData = `${booking._id}-${uuidv4()}`;
        const qrCode = await QRCode.toDataURL(qrData);

        ticketsToCreate.push({
          booking: booking._id,
          event: booking.event,
          owner: booking.user,
          originalOwner: booking.user,
          ticketType: ticketInfo.ticketType,
          price: ticketInfo.price,
          qrCode
        });
      }
    }

    const tickets = await Ticket.insertMany(ticketsToCreate);

    // Update event ticket sales
    const event = await Event.findById(booking.event);
    for (const ticketInfo of booking.tickets) {
      const ticketType = event.ticketTypes.find(
        t => t.name === ticketInfo.ticketType
      );
      ticketType.sold += ticketInfo.quantity;
    }
    await event.save();

    res.json({
      success: true,
      data: { booking, tickets }
    });
  } catch (error) {
    next(error);
  }
};
```

### 3. White Market Controller

Create `backend/controllers/whiteMarketController.js`:

```javascript
import WhiteMarket from '../models/WhiteMarket.js';
import Ticket from '../models/Ticket.js';
import Event from '../models/Event.js';

export const listTicketForResale = async (req, res, next) => {
  try {
    const { ticketId, listingPrice, priceType, description } = req.body;

    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      return next(new AppError('Ticket not found', 404));
    }

    if (ticket.owner.toString() !== req.user._id.toString()) {
      return next(new AppError('You do not own this ticket', 403));
    }

    if (ticket.status !== 'active') {
      return next(new AppError('Ticket is not available for resale', 400));
    }

    const event = await Event.findById(ticket.event);
    if (!event.whiteMarketEnabled) {
      return next(new AppError('Resale not allowed for this event', 400));
    }

    // Create listing
    const listing = await WhiteMarket.create({
      ticket: ticketId,
      seller: req.user._id,
      event: ticket.event,
      originalPrice: ticket.price,
      listingPrice,
      priceType,
      description,
      expiresAt: event.dateTime.start
    });

    // Update ticket status
    ticket.status = 'resale';
    await ticket.save();

    res.status(201).json({
      success: true,
      data: listing
    });
  } catch (error) {
    next(error);
  }
};

export const purchaseResaleTicket = async (req, res, next) => {
  try {
    const listing = await WhiteMarket.findById(req.params.id);

    if (!listing || listing.status !== 'active') {
      return next(new AppError('Listing not available', 404));
    }

    // Process payment (integrate with Stripe)
    // ...

    // Transfer ticket ownership
    const ticket = await Ticket.findById(listing.ticket);
    ticket.owner = req.user._id;
    ticket.status = 'active';
    ticket.resaleHistory.push({
      from: listing.seller,
      to: req.user._id,
      price: listing.listingPrice,
      date: new Date()
    });
    await ticket.save();

    // Update listing
    listing.status = 'sold';
    listing.buyer = req.user._id;
    listing.soldAt = new Date();
    await listing.save();

    res.json({
      success: true,
      data: { listing, ticket }
    });
  } catch (error) {
    next(error);
  }
};
```

---

## Frontend Implementation

### 1. Events Page with Advanced Filtering

Create `frontend/src/pages/Events.jsx`:

```javascript
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEvents } from '../features/events/eventSlice';
import EventCard from '../components/events/EventCard';
import FilterSidebar from '../components/events/FilterSidebar';
import { motion } from 'framer-motion';

const Events = () => {
  const dispatch = useDispatch();
  const { events, loading } = useSelector((state) => state.events);

  const [filters, setFilters] = useState({
    category: '',
    search: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    dispatch(fetchEvents(filters));
  }, [dispatch, filters]);

  return (
    <div className="container-custom py-10">
      <h1 className="text-4xl font-bold mb-8">Discover Events</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters */}
        <aside className="lg:col-span-1">
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </aside>

        {/* Events Grid */}
        <main className="lg:col-span-3">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="loader"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {events.map((event, index) => (
                <motion.div
                  key={event._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <EventCard event={event} />
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Events;
```

### 2. Event Card Component

Create `frontend/src/components/events/EventCard.jsx`:

```javascript
import { Link } from 'react-router-dom';
import { FiCalendar, FiMapPin, FiTag } from 'react-icons/fi';
import { format } from 'date-fns';

const EventCard = ({ event }) => {
  const minPrice = Math.min(...event.ticketTypes.map(t => t.price));

  return (
    <Link to={`/events/${event._id}`} className="card group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.images[0]?.url || 'https://via.placeholder.com/400x300'}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {event.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {event.title}
        </h3>

        <div className="space-y-2 text-gray-600 mb-4">
          <div className="flex items-center">
            <FiCalendar className="mr-2 flex-shrink-0" />
            <span className="text-sm">
              {format(new Date(event.dateTime.start), 'MMM dd, yyyy • hh:mm a')}
            </span>
          </div>

          <div className="flex items-center">
            <FiMapPin className="mr-2 flex-shrink-0" />
            <span className="text-sm line-clamp-1">{event.venue.name}</span>
          </div>

          <div className="flex items-center">
            <FiTag className="mr-2 flex-shrink-0" />
            <span className="text-sm font-semibold text-primary-600">
              From ${minPrice}
            </span>
          </div>
        </div>

        <button className="w-full btn-primary py-2 text-sm">
          View Details
        </button>
      </div>
    </Link>
  );
};

export default EventCard;
```

---

## AI Features

### 1. Face ID Detection

Create `backend/controllers/faceIdController.js`:

```javascript
import * as faceapi from 'face-api.js';
import canvas from 'canvas';
import User from '../models/User.js';
import Ticket from '../models/Ticket.js';

// Setup face-api
const { Canvas, Image, ImageData } = canvas;
faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

export const registerFaceData = async (req, res, next) => {
  try {
    const { imageData } = req.body;

    // Load image and detect face
    const img = await canvas.loadImage(imageData);
    const detection = await faceapi
      .detectSingleFace(img)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) {
      return next(new AppError('No face detected', 400));
    }

    // Store face descriptor
    await User.findByIdAndUpdate(req.user._id, {
      faceData: {
        descriptor: Array.from(detection.descriptor),
        registered: new Date()
      }
    });

    res.json({
      success: true,
      message: 'Face data registered successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const verifyFaceForEntry = async (req, res, next) => {
  try {
    const { ticketId, imageData } = req.body;

    const ticket = await Ticket.findById(ticketId).populate('owner');

    if (!ticket) {
      return next(new AppError('Ticket not found', 404));
    }

    if (!ticket.owner.faceData) {
      return next(new AppError('Face data not registered', 400));
    }

    // Detect face in provided image
    const img = await canvas.loadImage(imageData);
    const detection = await faceapi
      .detectSingleFace(img)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) {
      return next(new AppError('No face detected', 400));
    }

    // Compare with stored face descriptor
    const storedDescriptor = new Float32Array(ticket.owner.faceData.descriptor);
    const distance = faceapi.euclideanDistance(
      storedDescriptor,
      detection.descriptor
    );

    const threshold = 0.6;
    const isMatch = distance < threshold;

    if (isMatch) {
      // Update ticket check-in
      ticket.checkIn = {
        time: new Date(),
        method: 'faceid'
      };
      ticket.status = 'used';
      await ticket.save();

      res.json({
        success: true,
        verified: true,
        message: 'Entry granted'
      });
    } else {
      res.json({
        success: true,
        verified: false,
        message: 'Face verification failed'
      });
    }
  } catch (error) {
    next(error);
  }
};
```

### 2. AI Entrance Division System

Create `backend/utils/entranceDivision.js`:

```javascript
export const optimizeEntranceFlow = (event, currentTime) => {
  const { entrances, ticketTypes } = event;

  // Calculate load for each entrance
  const entranceLoads = entrances.map(entrance => {
    const assignedTickets = ticketTypes.filter(
      tt => entrance.assignedTicketTypes.includes(tt.name)
    );

    const totalAssigned = assignedTickets.reduce(
      (sum, tt) => sum + tt.sold,
      0
    );

    return {
      ...entrance,
      load: entrance.currentLoad || 0,
      projectedLoad: totalAssigned,
      utilizationRate: (entrance.currentLoad || 0) / entrance.capacity
    };
  });

  // Find optimal entrance for new arrival
  const optimalEntrance = entranceLoads.reduce((best, current) => {
    if (current.utilizationRate < best.utilizationRate) {
      return current;
    }
    return best;
  });

  // Suggest redistribution if needed
  const suggestions = [];
  entranceLoads.forEach(entrance => {
    if (entrance.utilizationRate > 0.8) {
      suggestions.push({
        entrance: entrance.name,
        action: 'high_load',
        recommendation: 'Consider opening additional lanes'
      });
    }
  });

  return {
    optimalEntrance,
    entranceLoads,
    suggestions
  };
};
```

### 3. AI Recommendations

Create `backend/controllers/recommendationController.js`:

```javascript
import Event from '../models/Event.js';
import Booking from '../models/Booking.js';

export const getRecommendations = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Get user's booking history
    const userBookings = await Booking.find({ user: userId })
      .populate('event');

    // Extract preferences
    const categories = [...new Set(
      userBookings.map(b => b.event?.category).filter(Boolean)
    )];

    const locations = [...new Set(
      userBookings.map(b => b.event?.venue?.address?.city).filter(Boolean)
    )];

    // Find similar events
    const recommendations = await Event.find({
      status: 'published',
      $or: [
        { category: { $in: categories } },
        { 'venue.address.city': { $in: locations } }
      ],
      'dateTime.start': { $gte: new Date() }
    })
      .limit(10)
      .sort({ 'statistics.views': -1 });

    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    next(error);
  }
};
```

---

## Payment Integration

### Stripe Integration

Create `backend/controllers/paymentController.js`:

```javascript
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = async (req, res, next) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return next(new AppError('Booking not found', 404));
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(booking.totalAmount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        bookingId: booking._id.toString()
      }
    });

    booking.paymentIntent = paymentIntent.id;
    await booking.save();

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret
    });
  } catch (error) {
    next(error);
  }
};

export const handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];

  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object;

      // Update booking status
      const booking = await Booking.findOne({
        paymentIntent: paymentIntent.id
      });

      if (booking) {
        booking.paymentStatus = 'completed';
        booking.transactionId = paymentIntent.id;
        await booking.save();

        // Trigger ticket generation
        // confirmBooking logic here
      }
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).send(`Webhook Error: ${error.message}`);
  }
};
```

---

## Next Steps

1. **Implement remaining controllers** for all routes
2. **Complete frontend pages** for Events, Booking, White Market, Food Order
3. **Add real-time features** using Socket.io for live updates
4. **Implement file upload** for event images and user avatars
5. **Add email notifications** for bookings and updates
6. **Create admin dashboard** with analytics and charts
7. **Add tests** for critical functionality
8. **Optimize performance** with caching and indexing

## Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Stripe API](https://stripe.com/docs/api)
- [Face-API.js](https://github.com/justadudewhohacks/face-api.js/)

---

Good luck with your graduation project!
