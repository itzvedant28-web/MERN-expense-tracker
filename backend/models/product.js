const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  displayName: {
    type: String,
    required: true,
    trim: true,
  },
  defaultCost: {
    type: Number,
    required: true,
    min: 0,
  },
});

module.exports = mongoose.model('Product', productSchema);