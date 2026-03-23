const express = require("express");

const {
    createOrder,
    getOrder
} = require("../controller/orderController");

const router = express.Router();
const protect = require("../middleware/authMiddleware");
router.post("/create", protect, createOrder);
router.get("/", protect, getOrder);

module.exports = router;    