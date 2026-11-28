const mongoose = require("mongoose")
const templateModel = require("../models/template.model")
const { INITIAL_TEMPLATES } = require("../services/templates.data")

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000,
            family: 4
        })
        console.log("Connected to MongoDB Database: resume-001")

        // Seed 10 CV templates if not present in database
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
        } else {
            console.log(`${count} CV templates already in MongoDB.`)
        }

    } catch (err) {
        console.error("Database connection error:", err.message)
        process.exit(1)
    }
}

module.exports = connectToDB
