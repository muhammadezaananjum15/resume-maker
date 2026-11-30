// Force IPv4 DNS before any other requires
const dns = require("dns")
dns.setDefaultResultOrder("ipv4first")
try { dns.setServers(["8.8.8.8", "1.1.1.1"]) } catch (e) {}

require("dotenv").config()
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
