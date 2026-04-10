import { Router } from "express"
import { getAnalytics } from "../controllers/analytics.controller.ts"

const router = Router()

router.get("/", getAnalytics)

export default router