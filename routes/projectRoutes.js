const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('Projects Router Working');
});

module.exports = router;
