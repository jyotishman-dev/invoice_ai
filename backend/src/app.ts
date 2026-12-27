import express from "express"
import cors from "cors"
import OrderRouter from "./routes/OrderRoutes"

export const app = express()

app.use(express.json())

app.use(cors())

app.use('/api/v1', OrderRouter)