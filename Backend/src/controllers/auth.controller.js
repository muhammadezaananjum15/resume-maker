const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")
const { isDuplicateKeyError } = require("../utils/mongo-errors")

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @access Public
 */
async function registerUserController(req, res) {

    const username = typeof req.body?.username === "string" ? req.body.username.trim().toLowerCase() : ""
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : ""
    const password = typeof req.body?.password === "string" ? req.body.password : ""

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    if (username.length < 3 || username.length > 32) {
        return res.status(400).json({ message: "Username must be between 3 and 32 characters" })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
        return res.status(400).json({ message: "Please provide a valid email address" })
    }
    if (password.length < 8 || password.length > 128) {
        return res.status(400).json({ message: "Password must be between 8 and 128 characters" })
    }

    // Check auth configuration before creating the account. Otherwise a missing
    // JWT_SECRET leaves a saved user behind even though registration returns 500.
    if (!process.env.JWT_SECRET) {
        return res.status(503).json({
            message: "Account creation is unavailable because server authentication is not configured. Please contact the site administrator."
        })
    }

    const hash = await bcrypt.hash(password, 10)

    let user
    try {
        // The unique database indexes handle simultaneous requests safely; a
        // find-then-create check alone can race under concurrent registration.
        user = await userModel.create({ username, email, password: hash })
    } catch (err) {
        if (isDuplicateKeyError(err)) {
            return res.status(409).json({
                message: "Account already exists with this email address or username"
            })
        }
        throw err
    }

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    const isProd = Boolean(process.env.VERCEL || process.env.NODE_ENV === "production")
    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: isProd,
        maxAge: 24 * 60 * 60 * 1000
    })

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}


/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {

    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : ""
    const password = typeof req.body?.password === "string" ? req.body.password : ""

    if (!email || !password) {
        return res.status(400).json({ message: "Please provide email and password" })
    }

    if (!process.env.JWT_SECRET) {
        return res.status(503).json({
            message: "Sign in is unavailable because server authentication is not configured. Please contact the site administrator."
        })
    }

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    const isProd = Boolean(process.env.VERCEL || process.env.NODE_ENV === "production")
    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: isProd,
        maxAge: 24 * 60 * 60 * 1000
    })
    res.status(200).json({
        message: "User loggedIn successfully.",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token

    if (token) {
        await tokenBlacklistModel.create({ token })
    }

    const isProd = Boolean(process.env.VERCEL || process.env.NODE_ENV === "production")
    res.clearCookie("token", { httpOnly: true, sameSite: "lax", secure: isProd })

    res.status(200).json({
        message: "User logged out successfully"
    })
}

/**
 * @name getMeController
 * @description get the current logged in user details.
 * @access private
 */
async function getMeController(req, res) {

    const user = await userModel.findById(req.user.id)



    res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}



module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}
