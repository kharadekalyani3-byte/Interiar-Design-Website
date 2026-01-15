const express = require("express");
const router = express.Router();
const pageCtrl = require("../controllers/PageController");

router.get("/:page", pageCtrl.getPage);

module.exports = router;
