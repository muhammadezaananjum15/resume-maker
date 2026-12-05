// Force IPv4 DNS before any other requires
const dns = require("dns")
const path = require("path")
dns.setDefaultResultOrder("ipv4first")

// Resolve the backend's .env relative to this file, so startup works whether
// the command is run from the repository root or the Backend directory.
require("dotenv").config({ path: path.join(__dirname, ".env") })
const mongoose = require("mongoose")
const app = require("./src/app")
const connectToDB = require("./src/config/database")

// Start HTTP server only when running locally (not inside Vercel serverless)
if (!process.env.VERCEL && require.main === module) {
    const port = process.env.PORT || 3000
    const server = app.listen(port, () => {
        console.log(`Server is running on port ${port}`)
    })

    // Warm the database connection and keep idle sockets alive across multi-day runs
    connectToDB()
        .then(() => connectToDB.startKeepAlive())
        .catch((err) => {
            console.error("Initial database connection failed; requests will retry:", err.message)
            connectToDB.startKeepAlive()
        })

    process.on("unhandledRejection", (reason) => {
        console.error("Unhandled promise rejection:", reason?.message || reason)
    })

    const shutdown = async (signal) => {
        console.log(`Received ${signal}, shutting down gracefully...`)
        connectToDB.stopKeepAlive()
        server.close(async () => {
            try {
                await mongoose.connection.close()
            } catch {
                // ignore close errors during shutdown
            }
            process.exit(0)
        })
    }

    process.on("SIGINT", () => shutdown("SIGINT"))
    process.on("SIGTERM", () => shutdown("SIGTERM"))
}

module.exports = app
