// App instance whom will load middlewares, configurations, routes, etc..
import express from 'express'
import swaggerUi from 'swagger-ui-express';
import path from 'path';
import yaml from 'yamljs';
import UserRouter from '@routes/UserRoutes'
import RecoverPasswordRouter from '@routes/RecoverPasswordRoutes'
import { BASE_URL_API } from './constants'
import { cors } from '@middlewares/CorsValidation';

const app = express();

// Allow to parse JSON and x-www-form-urlencoded requests with a limit of 10mb
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// CORS middleware
app.use(cors);

// Rutas
app.use(`${BASE_URL_API}/users`, UserRouter);
app.use(`${BASE_URL_API}/recoverPassword`, RecoverPasswordRouter);

// Swagger
let openapiDocument: any;
try {
    openapiDocument = yaml.load(path.resolve(__dirname, '../docs/openapi.yaml'));
} catch (err) {
    console.error('Could not load openapi.yaml', err);
}

if (openapiDocument) {
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));
}

export default app;
