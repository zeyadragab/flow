import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide an event title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide event description']
  },
  category: {
    type: String,
    required: true,
    enum: ['concert', 'sports', 'conference', 'theater', 'festival', 'exhibition', 'workshop', 'other']
  },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  images: [{
    url: String,
    public_id: String
  }],
  venue: {
    name: {
      type: String,
      required: true
    },
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      zipCode: String
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    },
    capacity: {
      type: Number,
      required: true
    },
    map: {
      type: Object,
      default: null
    }
  },
  dateTime: {
    start: {
      type: Date,
      required: true
    },
    end: {
      type: Date,
      required: true
    },
    doors: Date
  },
  ticketTypes: [{
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    sold: {
      type: Number,
      default: 0
    },
    description: String,
    perks: [String]
  }],
  entrances: [{
    name: String,
    gate: String,
    capacity: Number,
    assignedTicketTypes: [String],
    currentLoad: {
      type: Number,
      default: 0
    }
  }],
  foodVendors: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FoodVendor'
  }],
  status: {
    type: String,
    enum: ['draft', 'published', 'ongoing', 'completed', 'cancelled'],
    default: 'draft'
  },
  featured: {
    type: Boolean,
    default: false
  },
  tags: [String],
  ageRestriction: {
    type: Number,
    default: 0
  },
  requiresFaceId: {
    type: Boolean,
    default: false
  },
  whiteMarketEnabled: {
    type: Boolean,
    default: true
  },
  statistics: {
    views: {
      type: Number,
      default: 0
    },
    saves: {
      type: Number,
      default: 0
    },
    shares: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

// Index for search and filtering
eventSchema.index({ title: 'text', description: 'text', tags: 'text' });
eventSchema.index({ category: 1, 'dateTime.start': 1 });
eventSchema.index({ creator: 1 });

const Event = mongoose.model('Event', eventSchema);

export default Event;
