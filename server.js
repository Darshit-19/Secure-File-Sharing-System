import express from 'express'
import { dbConnect } from './config/db.js'
import userRoutes from './routes/user.routes.js'
import fileRoutes from './routes/file.routes.js'
import shareRoutes from './routes/share.routes.js'
import auditRoutes from './routes/audit.routes.js'
import dotenv from 'dotenv'
dotenv.config()

const PORT =  process.env.PORT || 3001 
dbConnect()
const app = express()

app.use(express.json())

app.get('/',(req,res) => {
    res.send('welcome')
})

app.use('/api/auth', userRoutes)
app.use('/api/file' ,fileRoutes)
app.use('/api/share',shareRoutes)
app.use('/api/logs',auditRoutes)

app.listen(PORT, () => {
    console.log(`Server started at PORT : ${PORT}`);
    
})