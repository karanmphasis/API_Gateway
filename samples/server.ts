import express from "express"
import type { Request, Response, NextFunction } from "express"
import dotenv from "dotenv"
import cors from "cors"
import morgan from "morgan"
import jwt from "jsonwebtoken"

// Load env variables
dotenv.config()

// Create app
const app = express()

// Port
const PORT = process.env.PORT || 5000

// ======================
// 🔹 GLOBAL MIDDLEWARES
// ======================

// Parse JSON
app.use(express.json())

// Enable CORS
app.use(cors())

// Logger
app.use(morgan("dev"))

// ======================
// 🔹 CUSTOM MIDDLEWARE
// ======================

function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1]

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET as string)
    next()
  } catch {
    res.status(401).json({ message: "Invalid token" })
  }
}

// ======================
// 🔹 ROUTES
// ======================

// Health check
app.get("/",(req:Request, res:Response) =>{
  res.send("Hello World")
})


// Public route
app.get("/public",(req:Request,res:Response)=>{
  res.json({message:"This is public route response"})
})



// Protected route
app.get("/protected", authMiddleware, (req: Request, res: Response) => {
  res.json({ message: "Protected data accessed ✅" })
})

// Example POST route
app.post("/login", (req: Request, res: Response) => {
  const { username } = req.body

  // Fake auth
  const token = jwt.sign({ username }, process.env.JWT_SECRET as string, {
    expiresIn: "1h",
  })

  res.json({ token })
})

// ======================
// 🔹 ERROR HANDLER
// ======================

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err)
  res.status(500).json({ message: "Something went wrong" })
})

// ======================
// 🔹 404 HANDLER
// ======================

app.use((req: Request, res: Response) => {
  res.status(404).json({ message: "Route not found" })
})

// ======================
// 🔹 START SERVER
// ======================

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})