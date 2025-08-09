const Update = require('../models/update');

// Get all updates for a project
exports.getUpdates = async (req, res) => {
  try {
    const updates = await Update.find({ project: req.params.projectId });
    res.send(updates);
  } catch (error) {
    res.status(500).send(error);
  }
};

// Create a new update for a project
exports.createUpdate = async (req, res) => {
  try {
    const update = new Update({
      ...req.body,
      project: req.params.projectId,
    });
    await update.save();
    res.status(201).send(update);
  } catch (error) {
    res.status(400).send(error);
  }
};
