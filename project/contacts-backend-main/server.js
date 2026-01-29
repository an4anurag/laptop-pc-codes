const express = require('express')
const cors = require('cors');
const contactsRoute = require('./routes/contacts.route');
const errorHandler = require('./middleware/error.handler');
const connectDB = require('./config/connectdb')
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;


connectDB();
app.use(express.json());


app.use('/api/contacts',contactsRoute)
app.use(errorHandler)

app.listen(port, () =>{
    console.log(`server is running at ${port}`)
})