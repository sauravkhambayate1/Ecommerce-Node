const wishListModel = require('../model/Wishlist');

exports.addToWishList = async (req, res) => {
    const { productId } = req.body;
    try {
        let wishList = await wishListModel.findOne({ userId: req.user.id })
        console.log("USER:", req.user);
        if (!wishList) {
            wishList = await wishListModel.create({
                userId: req.user.id,
                products: [productId]
            })
        }

        console.log("USER:", req.user);

        if (!wishList.products.includes(productId)) {
            wishList.products.push(productId)
        }

        await wishList.save();
        res.json(wishList)
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error adding to wishlist' });
    }
}

exports.removeWishListItem = async (req, res) => {
    const { productId } = req.body;
    try {
        const wishList = await wishListModel.findOne({ userId: req.user.id })
        wishList.products = wishList.products.filter(item => item.toString() !== productId)
        await wishList.save();
        res.json(wishList)
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error removing from wishList'
        })
    }
}

exports.getWishList = async (req, res) => {
    try {
        const wishList = await wishListModel.findOne({ userId: req.user.id }).populate('products')
        res.json(wishList)
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching wishlist'
        })
    }
}