const bcrypt = require('bcryptjs');
const User = require('../model/userModal');
const jwt = require('jsonwebtoken');

// const generateToken = require('../utils/generateToken');

exports.register = async (req, res, next) => {
    try {
        console.log('authController.register called', req.method, req.path);
        console.log('body:', req.body);
        const { name, email, password } = req.body;

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })
        console.log("user created:", user);
        const token = jwt.sign(
            { id: user._id },
            "secretkey",
            { expiresIn: "1d" }
        );

        console.log("token generated:", token);

        res.status(201).json({
            success: true,
            data: user,
            token
        })
    } catch (error) {
        next(error)
    }
}

exports.login = async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    console.log(user, "user found for email:", email);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        });
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })
    }

    const accessToken = jwt.sign(
        { id: user._id },
        "accesssecret",
        { expiresIn: "15min" }
    )

    const refreshToken = jwt.sign(
        { id: user._id },
        "refreshsecret",
        { expiresIn: "7d" }
    )

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true
    })

    res.json({
        accessToken
    })

    // const token = jwt.sign(
    //     { id: user._id },
    //     "secretkey",
    //     { expiresIn: "1d" }
    // );

    // res.json({
    //     success: true,
    //     token
    // });

};

exports.refreshToken = (req, res) => {
    const token = req.cookies.refreshToken;
    console.log("Refresh token received:", token);

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "No refresh token provided"
        })
    }

    try {
        const decoded = jwt.verify(token, "refreshsecret");
        const accessToken = jwt.sign(
            { id: decoded.id },
            "accesssecret",
            { expiresIn: "15min" }
        );
        res.json({ accessToken });
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Invalid refresh token"
        });
    }
}

exports.logout = (req, res) => {

    res.clearCookie("refreshToken");

    res.json({
        message: "Logged out successfully"
    });

};