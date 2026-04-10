import express from "express" // Used to create an express server
import dotenv from "dotenv" // for loading the environment variables
import gatewayRoutes from "./routes/gateway.routes.ts" // Custom API
import analyticsRoutes from "./routes/analytics.routes.ts" // Custom API
import { errorMiddleware } from "./middleware/error.middleware.ts" // Global error handling
import { collectDefaultMetrics, register } from "prom-client" // Used for collecting matrices like CPU, Memory and Requests

dotenv.config() // It reads an values form .env

const app = express() // It create an express server object 

collectDefaultMetrics() // Automatically collects system metrics

app.use(express.json()) // Coverts incoming request body to JSON

app.use("/api", gatewayRoutes) // All the Api routes in the gatewayRoutes starts with /api
app.use("/analytics", analyticsRoutes)

app.get("/metrics", async (req, res) => {
 res.set("Content-Type", register.contentType)
 res.end(await register.metrics())
})

app.use(errorMiddleware)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
 console.log(`API Gateway running on port ${PORT}`)
})