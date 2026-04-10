import { Router } from "express"
import { createProxy } from "../proxy/proxy.service.ts"
import { authMiddleware } from "../middleware/auth.middleware.ts"
import { rateLimiter } from "../middleware/rateLimiter.middleware.ts"
import { loggerMiddleware } from "../middleware/logger.middleware.ts"

const router = Router()

router.use(loggerMiddleware)
router.use(authMiddleware)
router.use(rateLimiter)

router.use("/users", createProxy("users"))
router.use("/orders", createProxy("orders"))

export default router