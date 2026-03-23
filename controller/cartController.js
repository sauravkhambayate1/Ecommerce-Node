const Cart = require('../model/Cart');

function getUserId(req) {
    return req.user?.id || req.user?._id;
}

exports.addTocart = async (req, res) => {
    const userId = getUserId(req);
    const { productId, quantity = 1 } = req.body;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    if (!productId) return res.status(400).json({ message: 'productId is required' });

    try {
        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = await Cart.create({
                userId,
                items: [{ productId, quantity }]
            });

            return res.status(200).json({ success: true, data: cart });
        }

        const itemIndex = cart.items.findIndex(
            item => item.productId && item.productId.toString() === String(productId)
        );

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += Number(quantity);
        } else {
            cart.items.push({ productId, quantity: Number(quantity) });
        }

        await cart.save();
        res.json(cart);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getCart = async (req, res) => {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    try {
        const cart = await Cart.findOne({ userId }).populate('items.productId');
        res.json(cart || { items: [] });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.removecartitem = async (req, res) => {
    const userId = getUserId(req);
    const { productId } = req.body;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    if (!productId) return res.status(400).json({ message: 'productId is required' });

    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        cart.items = cart.items.filter(
            item => !(item.productId && item.productId.toString() === String(productId))
        );
        await cart.save();
        res.json(cart);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateQuantity = async (req, res) => {
    const userId = getUserId(req);
    const { productId, quantity } = req.body;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    if (!productId) return res.status(400).json({ message: 'productId is required' });

    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        const item = cart.items.find(
            i => i.productId && i.productId.toString() === String(productId)
        );
        if (item) item.quantity = Number(quantity);

        await cart.save();
        res.json(cart);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};