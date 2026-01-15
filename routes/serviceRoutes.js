const router = require("express").Router();
const ctrl = require("../controllers/ServiceController");

router.get("/", ctrl.getAllServices);

module.exports = router;
