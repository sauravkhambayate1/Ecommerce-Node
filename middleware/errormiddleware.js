const errorhandleMiddleware = (err, req, res, next) => {
    res.status(res.statusCode || 500).json({
        success: false,
        message: err.message
    })
}

// const authMiddleware = (req, res, next) => {
//     const token = req.headers.authorization;
//     if (!token) {
//         return res.status(401).json({
//             success: false,
//             message: "No token provided"
//         })
//     }

//     next();
// }

module.exports = { errorhandleMiddleware };