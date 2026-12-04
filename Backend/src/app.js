const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const connectToDB = require("./config/database")

const app = express()

app.use(express.json())
app.use(cookieParser())

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174"
]
const configuredFrontendOrigins = (process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)

app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true)
        if (
            allowedOrigins.includes(origin) ||
            configuredFrontendOrigins.includes(origin) ||
            origin.endsWith(".vercel.app") ||
            (process.env.VERCEL_URL && origin === `https://${process.env.VERCEL_URL}`)
        ) {
            return callback(null, true)
        }
        // Do not turn an unconfigured origin into a server error. Same-origin
        // requests need no CORS headers; cross-origin browsers will still block
        // access unless the origin is explicitly allowed above.
        return callback(null, false)
    },
    credentials: true
}))

// Ensure MongoDB is connected on serverless cold starts
app.use(async (req, res, next) => {
    try {
        await connectToDB()
        next()
    } catch (err) {
        console.error("Database connection failed:", err.message)
        res.status(500).json({ message: "Database connection failed" })
    }
})

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")
const cvRouter = require("./routes/cv.routes")

/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)
app.use("/api/cv", cvRouter)

module.exports = app
