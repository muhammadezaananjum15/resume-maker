const mongoose = require("mongoose")
const templateModel = require("../models/template.model")
const { INITIAL_TEMPLATES } = require("../services/templates.data")

let connectionPromise = null
let seedPromise = null

// Mongoose may reconnect automatically, but the promise returned by the first
// connect() call does not. Clear it whenever the connection drops so the next
// request can start a fresh connection attempt after an Atlas pause/restart.
mongoose.connection.on("disconnected", () => {
    connectionPromise = null
    seedPromise = null
})
mongoose.connection.on("close", () => {
    connectionPromise = null
    seedPromise = null
})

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

async function connectToDB() {
    if (mongoose.connection.readyState === 1) {
        return
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not configured")
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: Number(process.env.MONGO_SERVER_SELECTION_TIMEOUT_MS) || 30000,
            connectTimeoutMS: Number(process.env.MONGO_CONNECT_TIMEOUT_MS) || 20000,
            socketTimeoutMS: Number(process.env.MONGO_SOCKET_TIMEOUT_MS) || 45000,
            maxPoolSize: Number(process.env.MONGO_MAX_POOL_SIZE) || 10,
            family: 4
        }).then(async () => {
            console.log("Connected to MongoDB")
            await seedTemplates()
        }).catch((err) => {
            connectionPromise = null
            console.error("Database connection error:", err.message)
            throw err
        })
    }

    return connectionPromise
}

module.exports = connectToDB
