import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  category: {
    type: String,
    enum: ['food', 'beverage', 'snack', 'dessert'],
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: String,
  available: {
    type: Boolean,
    default: true
  },
  preparationTime: {
    type: Number,
    default: 10
  },
  allergens: [String],
  dietary: {
    vegetarian: Boolean,
    vegan: Boolean,
    glutenFree: Boolean,
    halal: Boolean
  }
});

const foodVendorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  logo: String,
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  location: {
    section: String,
    description: String
  },
  menu: [menuItemSchema],
  isActive: {
    type: Boolean,
    default: true
  },
  operatingHours: {
    open: String,
    close: String
  },
  rating: {
    type: Number,
    default: 0
  },
  totalOrders: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

const FoodVendor = mongoose.model('FoodVendor', foodVendorSchema);

export default FoodVendor;
