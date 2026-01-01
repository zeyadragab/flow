import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  tickets: [{
    ticketType: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true
    }
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['stripe', 'paypal', 'other'],
    required: true
  },
  paymentIntent: String,
  transactionId: String,
  bookingStatus: {
    type: String,
    enum: ['confirmed', 'cancelled', 'attended', 'no-show'],
    default: 'confirmed'
  },
  qrCode: String,
  faceIdVerified: {
    type: Boolean,
    default: false
  },
  checkInTime: Date,
  assignedEntrance: String,
  metadata: {
    type: Object,
    default: {}
  }
}, {
  timestamps: true
});

// Index for quick lookups
bookingSchema.index({ user: 1, event: 1 });
bookingSchema.index({ 'tickets.ticketType': 1 });

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
