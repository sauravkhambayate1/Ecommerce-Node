const express = require("express");

const {
    addTocart,
    getCart,
    removecartitem,
    updateQuantity
} = require("../controller/cartController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", protect, addTocart);

router.get("/", protect, getCart);

router.put("/update", protect, updateQuantity);

router.delete("/remove", protect, removecartitem);

module.exports = router;