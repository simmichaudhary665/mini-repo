const router = require("express").Router();
const optionalAuth = require("../middleware/auth");
const { createOrder } = require("../controllers/orderController");

router.post("/", optionalAuth, createOrder);

module.exports = router;
