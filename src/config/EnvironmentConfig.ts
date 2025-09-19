// Load .env configuration
import dotenv from 'dotenv'

dotenv.config()

// Interface with needed resources coming from .env
interface EnvironmentConfiguration {
    serverPort: number
    currentEnv: string
}

const EnvironmentConfig: EnvironmentConfiguration = {
    serverPort: Number(process.env.AUTH_API_PORT) || 3000,
    currentEnv: process.env.NODE_ENV || 'development'
}

export default EnvironmentConfig