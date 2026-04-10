import type { Request, Response } from "express"
import { analyticsService } from "../analytics/analytics.service.ts"

export async function getAnalytics(req: Request, res: Response) {

 const data = await analyticsService.getAnalytics()

 res.json(data)
}