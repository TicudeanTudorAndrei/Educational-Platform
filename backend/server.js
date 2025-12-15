require('dotenv').config()
const events = require('events')
events.EventEmitter.defaultMaxListeners = 20

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

mongoose.connect(process.env.DATABASE_URL)

const db = mongoose.connection
db.on('error', (error) => console.error(error))
db.once('open', () => console.log('Connected to Database'))

const app = express()
app.use(express.json())
app.use(cors())

app.use("/api/chat", require("./routes/chatRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/enrollments", require("./routes/enrollmentRoutes"));

app.listen(3001, () => console.log('Server Started on port 3001'))
