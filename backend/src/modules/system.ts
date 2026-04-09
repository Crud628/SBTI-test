import { Router, Request, Response } from 'express'

export const systemRouter = Router()

systemRouter.get('/', async (_req: Request, res: Response) => {
  res.json({
    message: 'SBTI API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  })
})

systemRouter.get('/health', async (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  })
})

systemRouter.get('/ping', async (_req: Request, res: Response) => {
  res.json({ message: 'pong', timestamp: new Date().toISOString() })
})
