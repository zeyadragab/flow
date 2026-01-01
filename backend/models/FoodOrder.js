import mongoose from 'mongoose';

const foodOrderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },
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
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FoodVendor',
    required: true
  },
  items: [{
    menuItem: {
      name: String,
      price: Number
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    specialInstructions: String
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  deliveryType: {
    type: String,
    enum: ['pickup', 'seat-delivery'],
    required: true
  },
  deliveryLocation: {
    section: String,
    seat: String,
    description: String
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  estimatedReadyTime: Date,
  actualReadyTime: Date,
  deliveredAt: Date,
  rating: {
    score: {
      type: Number,
      min: 1,
      max: 5
    },
    review: String,
    createdAt: Date
  }
}, {
  timestamps: true
});

// Generate order number before saving
foodOrderSchema.pre('save', async function(next) {
  if (!this.orderNumber) {
    const date = new Date();
    const random = Math.floor(Math.random() * 10000);
    this.orderNumber = `FO-${date.getTime()}-${random}`;
  }
  next();
});

const FoodOrder = mongoose.model('FoodOrder', foodOrderSchema);

export default FoodOrder;
