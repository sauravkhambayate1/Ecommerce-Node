const Order = require('../model/Order');
const Cart = require('../model/Cart');
const Product = require('../model/Product');

exports.createOrder = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user.id })
            .populate('items.productId');

        if (!cart || !cart.items || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        let totalAmount = 0;
        const orderItems = [];
        for (const item of cart.items) {
            const product = await Product.findById(item.productId)
            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    message: "Product out of stock"
                });
            }

            totalAmount += product.price * item.quantity;
            orderItems.push({
                productId: product._id,
                quantity: item.quantity,
                price: product.price
            });
        }

        const newOrder = await Order.create({
            userId: req.user.id,
            items: orderItems,
            totalAmount
        });

        // Reduce stock
        for (const item of cart.items) {
            const product = await Product.findById(item.productId);
            product.stock -= item.quantity;
            await product.save();
        }

        cart.items = [];
        await cart.save();

        res.status(201).json({ success: true, data: newOrder });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getOrder = async (req, res) => {
    try {
        const orders = await Order.findOne({ userId: req.user.id }).populate('items.productId');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders" });
    }
};