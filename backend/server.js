import express from 'express'
import main from './config/db.js';
import cors from 'cors'
import 'dotenv/config'
import router from './routes/tasks.js';


const app = express()

app.use(express.json())
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}))
app.use('/api/tasks', router)

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Task Tracker API is running'
    })
})

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: err.message
    })
})

const PORT = process.env.PORT || 5000;

main()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server connected successfully`)
        })
    }).catch((err) => {
        console.log(err.message)
    });