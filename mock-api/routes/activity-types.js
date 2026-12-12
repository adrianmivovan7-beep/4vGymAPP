const express = require('express');
const types = require('../mock-data/activity-types.json');

const router = express.Router();

router.get('/activity-types', (req, res) => res.json(types));

module.exports = router;
