const razorpay = require('../config/razorpay');
const Cart = require('../model/Cart');
const crypto = require('crypto');


exports.createPaymentOrder = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
        let totalAmount = 0;
        cart.items.forEach(item => {
            totalAmount += item.productId.price * item.quantity;
        })
        const options = {
            amount: totalAmount * 100,
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        }
        const orders = await razorpay.orders.create(options)
        res.json({
            success: true,
            data: orders
        })
    } catch (error) {
        res.status(500).json({ message: "Error creating payment order" });
    }
}

exports.verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(body)
        .digest('hex');

    if (expectedSignature === razorpay_signature) {
        res.json({ success: true, message: "Payment verified successfully" });
    } else {
        res.status(400).json({ success: false, message: "Payment verification failed" });
    }
}