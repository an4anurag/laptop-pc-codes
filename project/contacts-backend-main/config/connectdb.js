const mongoose = require('mongoose')

const connectDB = async function () {
    try {
        const connection = await mongoose.connect(process.env.DB_CONNECTION_STRING)
        console.log(`Database is connected. @name: ${connection.connection.name} @host: ${connection.connection.host}`)
    }
    catch (err) {
        console.log(err); 
        process.exit();
    }
}

module.exports = connectDB;