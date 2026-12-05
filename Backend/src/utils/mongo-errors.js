function isDuplicateKeyError(error) {
    // Mongoose can wrap MongoServerError in a MongooseError (its `cause`)
    // instead of copying the MongoDB error code to the outer error object.
    for (let current = error; current; current = current.cause) {
        if (current.code === 11000 || current.errorResponse?.code === 11000) {
            return true
        }
    }
    return false
}

module.exports = { isDuplicateKeyError }
