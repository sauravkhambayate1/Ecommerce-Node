const Product = require('../model/Product');

exports.createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json({
            success: true,
            data: product
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

exports.getProducts = async (req, res) => {

    try {

        const {
            search,
            category,
            minPrice,
            maxPrice,
            page = 1,
            limit = 5,
            sort
        } = req.query;

        let query = {};

        // 🔍 Search
        if (search) {
            query.name = {
                $regex: search,
                $options: "i"
            };
        }

        // 📂 Category filter
        if (category) {
            query.category = category;
        }

        // 💰 Price filter
        if (minPrice || maxPrice) {
            query.price = {};

            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        // 📄 Pagination
        const skip = (page - 1) * limit;

        let productsQuery = Product.find(query)
            .skip(skip)
            .limit(Number(limit));

        // 🔄 Sorting
        if (sort === "price") {
            productsQuery = productsQuery.sort({ price: 1 });
        } else if (sort === "-price") {
            productsQuery = productsQuery.sort({ price: -1 });
        } else {
            productsQuery = productsQuery.sort({ createdAt: -1 });
        }

        const products = await productsQuery;

        const total = await Product.countDocuments(query);

        res.json({
            success: true,
            total,
            page: Number(page),
            pages: Math.ceil(total / limit),
            data: products
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
        res.status(200).json({
            success: true,
            data: product
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}