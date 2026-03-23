const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {

    let token;

    if (req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")) {

        token = req.headers.authorization.split(" ")[1];

        try {
            console.log("HEADER:", req.headers.authorization);
            console.log("TOKEN:", token);
            const decoded = jwt.verify(token, "accesssecret");
            console.log("DECODED:", decoded);
            req.user = decoded;

            next();

        } catch (error) {

            return res.status(401).json({
                success: false,
                message: "Not authorized"
            });

        }

    } else {

        return res.status(401).json({
            success: false,
            message: "No token"
        });

    }

};

module.exports = protect;