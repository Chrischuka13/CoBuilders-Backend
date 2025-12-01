require("dotenv").config()
const cors = require('cors')
const express = require("express")
const app = express()
const PORT = process.env.PORT || 4500
const mongoose = require('mongoose')
const authRoutes = require("./routes/auth")
const { protect } = require("./middleware/authmiddleware")
const bookingRoutes = require('./routes/bookings')

app.use(cors())
app.use(express.json())
app.use('/api/bookings', bookingRoutes)
app.use('/api/auth/me', protect, (req, res)=>{
    req.json({user: req.user})
})

app.use('/api/auth', authRoutes)

app.get('/', (req, res)=>{
    res.send('Server running')
})
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        app.listen(PORT, ()=>{
            console.log(`server is working on port ${PORT}`);
        })
        
    } catch (error) {
        console.log(error);
        
    }
}

startServer()