// App instance whom will load middlewares, configurations, routes, etc...
import express from 'express'
import UserRouter from '@routes/UserRoutes'
import RecoverPasswordRouter from '@routes/RecoverPassword'
import { BASE_URL_API } from './constants'

const app = express();

app.use(express.json());
app.use(`${BASE_URL_API}/users`, UserRouter);
app.use(`${BASE_URL_API}/recoverPassword`, RecoverPasswordRouter);

export default app;