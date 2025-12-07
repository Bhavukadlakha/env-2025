const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  school: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    default: 0
  },
  progress: {
    wasteSorting: {
      completed: { type: Boolean, default: false },
      score: { type: Number, default: 0 }
    },
    renewableEnergy: {
      completed: { type: Boolean, default: false },
      score: { type: Number, default: 0 }
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);



