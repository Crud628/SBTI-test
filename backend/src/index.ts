import { createApp } from './app'
import { env } from './config/env'
import { logger } from './config/logger'

const startServer = async () => {
  try {
    const app = createApp()

    app.listen(env.PORT, () => {
      if (env.NODE_ENV === 'development') {
        console.log(`Server running on http://localhost:${env.PORT}${env.API_PREFIX}`)
      }
    })
  } catch (error) {
    logger.error({ err: error }, 'Failed to start server')
    process.exit(1)
  }
}

process.on('SIGTERM', () => process.exit(0))
process.on('SIGINT', () => process.exit(0))

startServer()
