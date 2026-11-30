const mongoose = require("mongoose")
const templateModel = require("../models/template.model")
const { INITIAL_TEMPLATES } = require("../services/templates.data")

let connectionPromise = null
let seeded = false

async function connectToDB() {
    if (mongoose.connection.readyState === 1) {
        return
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000,
            family: 4
        }).then(async () => {
            console.log("Connected to MongoDB Database: resume-001")

            if (!seeded) {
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
                    console.log("All 10 CV templates seeded in MongoDB!")
                }
                seeded = true
            }
        }).catch((err) => {
            connectionPromise = null
            console.error("Database connection error:", err.message)
            if (!process.env.VERCEL) {
                process.exit(1)
            }
            throw err
        })
    }

    return connectionPromise
}

module.exports = connectToDB
