const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const connectToDB = require("./config/database")
const { isDuplicateKeyError } = require("./utils/mongo-errors")

const app = express()
app.set("trust proxy", 1)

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

// Liveness endpoint remains reachable while MongoDB is restarting, so a
// hosting platform can tell the API process itself is still serving traffic.
app.get("/api/health", (req, res) => {
    const databaseReady = require("mongoose").connection.readyState === 1
    res.status(200).json({
        status: "ok",
        database: databaseReady ? "connected" : "unavailable"
    })
})

// Ensure MongoDB is connected on serverless cold starts
app.use(async (req, res, next) => {
    try {
        await connectToDB()
        next()
    } catch (err) {
        console.error("Database connection failed:", err.message)
        res.status(503).json({
            message: "The database is temporarily unavailable. Please try again shortly.",
            code: "DATABASE_UNAVAILABLE"
        })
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

// Express 5 forwards rejected async handlers here. Keep server errors in a
// predictable JSON shape and avoid returning database/provider details.
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)

    console.error("Unhandled request error:", err.name || "Error", err.code || "")
    const status = isDuplicateKeyError(err) ? 409 : 500
    const message = status === 409
        ? "A record with those details already exists."
        : "An unexpected server error occurred. Please try again."
    res.status(status).json({ message })
})

module.exports = app
