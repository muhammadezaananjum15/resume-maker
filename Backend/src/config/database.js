const mongoose = require("mongoose")
const { Resolver } = require("dns").promises
const templateModel = require("../models/template.model")
const { INITIAL_TEMPLATES } = require("../services/templates.data")

let connectionPromise = null
let seedPromise = null
let keepAliveTimer = null

// Clear cached promises whenever the connection drops so the next request or
// keepalive tick initiates a fresh connection after an Atlas pause or restart.
mongoose.connection.on("disconnected", () => {
    connectionPromise = null
    seedPromise = null
})
mongoose.connection.on("close", () => {
    connectionPromise = null
    seedPromise = null
})
mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error event:", err.message)
    if (mongoose.connection.readyState !== 1) {
        connectionPromise = null
    }
})

/**
 * Resolve a mongodb+srv:// URI to a direct mongodb:// seedlist URI using public DNS
 * if the OS DNS resolver times out on SRV/TXT lookups.
 */
async function resolveSrvFallback(rawUri) {
    const parsed = new URL(rawUri)
    const resolver = new Resolver()
    resolver.setServers(["8.8.8.8", "1.1.1.1"])

    const srvRecords = await resolver.resolveSrv(`_mongodb._tcp.${parsed.hostname}`)
    const hosts = srvRecords.map((r) => `${r.name}:${r.port}`).join(",")

    let txtParams = new URLSearchParams()
    try {
        const txtChunks = await resolver.resolveTxt(parsed.hostname)
        const txtJoined = txtChunks.flat().join("&")
        txtParams = new URLSearchParams(txtJoined)
    } catch {
        // TXT record is optional
    }

    const mergedParams = new URLSearchParams(txtParams)
    for (const [k, v] of parsed.searchParams.entries()) {
        mergedParams.set(k, v)
    }
    if (!mergedParams.has("tls") && !mergedParams.has("ssl")) {
        mergedParams.set("tls", "true")
    }

    const auth = parsed.username
        ? `${parsed.username}:${parsed.password}@`
        : ""
    const dbPath = parsed.pathname || "/"
    return `mongodb://${auth}${hosts}${dbPath}?${mergedParams.toString()}`
}

async function seedTemplates() {
    if (!seedPromise) {
        seedPromise = (async () => {
            const count = await templateModel.countDocuments()
            if (count < INITIAL_TEMPLATES.length) {
                console.log(`Seeding/updating ${INITIAL_TEMPLATES.length} CV templates in MongoDB...`)
                for (const tmpl of INITIAL_TEMPLATES) {
                    await templateModel.findOneAndUpdate(
                        { id: tmpl.id },
                        { $set: tmpl },
                        { upsert: true }
                    )
                }
                console.log("All CV templates seeded in MongoDB")
            }
        })().catch((err) => {
            seedPromise = null
            throw err
        })
    }
    return seedPromise
}

function getConnectOptions() {
    return {
        serverSelectionTimeoutMS: Number(process.env.MONGO_SERVER_SELECTION_TIMEOUT_MS) || 30000,
        connectTimeoutMS: Number(process.env.MONGO_CONNECT_TIMEOUT_MS) || 20000,
        socketTimeoutMS: Number(process.env.MONGO_SOCKET_TIMEOUT_MS) || 45000,
        heartbeatFrequencyMS: 10000,
        maxPoolSize: Number(process.env.MONGO_MAX_POOL_SIZE) || 10,
        minPoolSize: process.env.VERCEL ? 0 : 1,
        retryWrites: true,
        retryReads: true,
        family: 4
    }
}

async function connectToDB() {
    if (mongoose.connection.readyState === 1) {
        return
    }

    const rawUri = process.env.MONGO_URI
    if (!rawUri) {
        throw new Error("MONGO_URI is not configured")
    }

    if (!connectionPromise) {
        const options = getConnectOptions()
        connectionPromise = (async () => {
            try {
                await mongoose.connect(rawUri, options)
            } catch (err) {
                const isSrvDnsError =
                    rawUri.startsWith("mongodb+srv://") &&
                    (err.message.includes("ETIMEOUT") || err.message.includes("querySrv") || err.message.includes("queryTxt"))
                if (!isSrvDnsError) {
                    throw err
                }
                console.warn("SRV DNS lookup timed out; retrying via public DNS seedlist...")
                const directUri = await resolveSrvFallback(rawUri)
                await mongoose.connect(directUri, options)
            }
            console.log("Connected to MongoDB")
            await seedTemplates()
        })().catch((err) => {
            connectionPromise = null
            console.error("Database connection error:", err.message)
            throw err
        })
    }

    return connectionPromise
}

/**
 * Periodically ping MongoDB in long-running server processes so NAT/firewalls
 * do not silently drop idle sockets over multi-day uptimes.
 */
function startKeepAlive(intervalMs = 4 * 60 * 1000) {
    if (keepAliveTimer || process.env.VERCEL) return

    keepAliveTimer = setInterval(async () => {
        try {
            if (mongoose.connection.readyState === 1 && mongoose.connection.db) {
                await mongoose.connection.db.admin().ping()
            } else {
                await connectToDB()
            }
        } catch (err) {
            console.warn("MongoDB keepalive ping failed:", err.message)
            connectionPromise = null
        }
    }, intervalMs)

    if (typeof keepAliveTimer.unref === "function") {
        keepAliveTimer.unref()
    }
}

function stopKeepAlive() {
    if (keepAliveTimer) {
        clearInterval(keepAliveTimer)
        keepAliveTimer = null
    }
}

module.exports = connectToDB
module.exports.startKeepAlive = startKeepAlive
module.exports.stopKeepAlive = stopKeepAlive
