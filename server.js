const express = require('express');
const connectDB = require('./config/db')
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes')
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');
const wishListRoutes = require('./routes/wishlistRoutes')
const paymentRoutes = require('./routes/paymentRoutes');
const cookiesParser = require('cookie-parser');
require('dotenv').config();
const app = express();

connectDB();

app.use(cors())
app.use(express.json());
app.get("/check", (req, res) => {
    console.log("SERVER ROUTE HIT");
    res.send("server working");
});

app.use('/api/products', productRoutes)

app.get("/", (req, res) => {
    res.send("Ecommerce API Running");
});

app.use('/api/cart', cartRoutes);
app.use('/api/users', userRoutes);
app.use('/api/wishlist', wishListRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use(cookiesParser());

const PORT = process.env.PORT || 3500;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});