const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Save game progress
router.post('/progress', async (req, res) => {
  try {
    const { userId, gameType, score, completed } = req.body;
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (gameType === 'wasteSorting') {
      user.progress.wasteSorting = { completed, score };
    } else if (gameType === 'renewableEnergy') {
      user.progress.renewableEnergy = { completed, score };
    }

    user.score = user.progress.wasteSorting.score + user.progress.renewableEnergy.score;
    await user.save();

    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;



