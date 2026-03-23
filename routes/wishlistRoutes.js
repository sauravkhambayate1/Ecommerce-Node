const express = require('express');
const { getWishList, addToWishList, removeWishListItem } = require('../controller/wishlistController');
const protect = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', protect, getWishList)
router.post('/add', protect, addToWishList)
router.delete('/remove', protect, removeWishListItem)

module.exports = router;