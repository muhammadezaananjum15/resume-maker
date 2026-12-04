// Force IPv4 DNS before any other requires
const dns = require("dns")
const path = require("path")
dns.setDefaultResultOrder("ipv4first")

// Resolve the backend's .env relative to this file, so startup works whether
// the command is run from the repository root or the Backend directory.
require("dotenv").config({ path: path.join(__dirname, ".env") })
const app = require("./src/app")
const connectToDB = require("./src/config/database")

// Start HTTP server only when running locally (not inside Vercel serverless)
if (!process.env.VERCEL && require.main === module) {
    connectToDB()
    const port = process.env.PORT || 3000
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`)
    })
}

module.exports = app
