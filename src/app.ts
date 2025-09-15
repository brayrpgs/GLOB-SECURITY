// App instance whom will load middlewares, configurations, routes, etc...
import 'module-alias/register'
import express from 'express'
import UserRouter from '@routes/UserRoutes'
import RecoverPasswordRouter from '@routes/RecoverPassword'
import { BASE_URL_API } from './constants'

const app = express();

app.use(express.json());
app.use(BASE_URL_API, UserRouter);
app.use(BASE_URL_API, RecoverPasswordRouter);

export default app;