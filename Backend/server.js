// Force IPv4 DNS before any other requires
const dns = require("dns")
dns.setDefaultResultOrder("ipv4first")
try { dns.setServers(["8.8.8.8", "1.1.1.1"]) } catch (e) {}

require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")

connectToDB()

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})
