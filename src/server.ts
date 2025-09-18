// Creates the server instance that will be started when running the project
import 'module-alias/register';
import app from './app'
import EnvConfig from '@config/EnvironmentConfig'

app.listen(EnvConfig.serverPort, () => {
    console.log(`App started on port ${EnvConfig.serverPort}`)
})