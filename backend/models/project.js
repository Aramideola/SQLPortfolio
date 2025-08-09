const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  ministryName: {
    type: String,
    required: true,
  },
  projectName: {
    type: String,
    required: true,
  },
  consultant: {
    type: String,
  },
  contractSum: {
    type: Number,
    required: true,
  },
  variationContractSum: {
    type: Number,
    default: 0,
  },
  totalContractSum: {
    type: Number,
    required: true,
  },
  amountPaid: {
    type: Number,
    default: 0,
  },
  dateOfAward: {
    type: Date,
    required: true,
  },
  commencementDate: {
    type: Date,
    required: true,
  },
  expectedCompletionDate: {
    type: Date,
    required: true,
  },
  percentageOfDisbursement: {
    type: Number,
    default: 0,
  },
  percentageOfWorkDone: {
    type: Number,
    default: 0,
  },
  scopeOfWork: [
    {
      task: String,
      completed: Boolean,
    },
  ],
  variation: {
    reason: String,
    scopeOfWork: String,
  },
  contractor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  weeklyUpdates: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Update',
    },
  ],
});

module.exports = mongoose.model('Project', projectSchema);
