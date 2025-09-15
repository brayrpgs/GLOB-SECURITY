// Routes that interact in some way with recoverying a password
import { Router, Request, Response } from 'express';
import pool from '@config/DatabaseConfig';
import { API_MESSAGES, Memberships, Status } from '../constants';
import { hashPassword } from '@utils/auth';
import { body } from 'express-validator';
import { validateInputData } from '@middlewares/InputValidation';

const RecoverPasswordRouter = Router();



export default RecoverPasswordRouter;