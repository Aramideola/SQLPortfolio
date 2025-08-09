const mongoose = require('mongoose');

const updateSchema = new mongoose.Schema({
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  workDone: {
    type: String,
    required: true,
  },
  picture: {
    type: String, // URL to the picture
    required: true,
  },
  percentageOfWorkDone: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model('Update', updateSchema);
