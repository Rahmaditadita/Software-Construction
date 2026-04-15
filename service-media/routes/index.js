const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('API jalan 🚀');
});

module.exports = router;