import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const ticketSchema = new mongoose.Schema({
  ticketNumber: {
    type: String,
    unique: true,
    default: () => `TKT-${uuidv4().substring(0, 8).toUpperCase()}`
  },
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  originalOwner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  ticketType: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'used', 'cancelled', 'resale', 'transferred'],
    default: 'active'
  },
  qrCode: {
    type: String,
    required: true,
    unique: true
  },
  barcode: String,
  seatNumber: String,
  section: String,
  entrance: String,
  isResellable: {
    type: Boolean,
    default: true
  },
  resaleHistory: [{
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    price: Number,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  checkIn: {
    time: Date,
    method: {
      type: String,
      enum: ['qr', 'faceid', 'manual']
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  metadata: {
    type: Object,
    default: {}
  }
}, {
  timestamps: true
});

// Index for quick lookups
ticketSchema.index({ owner: 1, event: 1 });
ticketSchema.index({ qrCode: 1 });
ticketSchema.index({ status: 1 });

const Ticket = mongoose.model('Ticket', ticketSchema);

export default Ticket;
