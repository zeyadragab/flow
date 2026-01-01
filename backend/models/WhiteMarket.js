import mongoose from 'mongoose';

const whiteMarketSchema = new mongoose.Schema({
  ticket: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ticket',
    required: true,
    unique: true
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  originalPrice: {
    type: Number,
    required: true
  },
  listingPrice: {
    type: Number,
    required: true
  },
  priceType: {
    type: String,
    enum: ['fixed', 'negotiable'],
    default: 'fixed'
  },
  status: {
    type: String,
    enum: ['active', 'sold', 'cancelled', 'expired'],
    default: 'active'
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  soldAt: Date,
  expiresAt: {
    type: Date,
    required: true
  },
  description: String,
  verified: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  offers: [{
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    amount: Number,
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Index for search and filtering
whiteMarketSchema.index({ event: 1, status: 1 });
whiteMarketSchema.index({ seller: 1 });
whiteMarketSchema.index({ expiresAt: 1 });

const WhiteMarket = mongoose.model('WhiteMarket', whiteMarketSchema);

export default WhiteMarket;
