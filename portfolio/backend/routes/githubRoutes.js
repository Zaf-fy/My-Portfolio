const express = require('express');
const router = express.Router();
const { getGitHubContributions } = require('../controllers/githubController');

router.get('/contributions/:username', getGitHubContributions);

module.exports = router;
