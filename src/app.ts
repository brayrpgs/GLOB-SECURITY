// App instance whom will load middlewares, configurations, routes, etc...
import express from 'express'
import swaggerUi from 'swagger-ui-express';
import path from 'path';
import yaml from 'yamljs';
import UserRouter from '@routes/UserRoutes'
import RecoverPasswordRouter from '@routes/RecoverPasswordRoutes'
import { BASE_URL_API } from './constants'
import { cors } from '@middlewares/CorsValidation';

const app = express();

app.use(express.json());
app.use(cors);
app.use(`${BASE_URL_API}/users`, UserRouter);
app.use(`${BASE_URL_API}/recoverPassword`, RecoverPasswordRouter);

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