import { Request, Response } from 'express';
import pool from '@config/DatabaseConfig';
import { API_MESSAGES, Memberships, Status } from '../constants';
import { confirmPassworrd, hashPassword } from '@utils/auth';
import { generateJWT } from '@utils/jwt';
import { sanitizeUserData } from '@utils/sanitizeUser';

export class UserController {

    static getAccount = async (req: Request, res: Response) => {
        try {
            const {
                user_id,
                email,
                username,
                status = 1,
                plan_id,
                page = 1,
                limit = 10,
            } = req.query;

            const result = await pool.query(
                `SELECT get_account($1,$2,$3,$4,$5,$6,$7) AS data`,
                [
                    user_id ? Number(user_id) : null,
                    email || null,
                    username || null,
                    status ? Number(status) : null,
                    plan_id ? Number(plan_id) : null,
                    Number(page),
                    Number(limit),
                ]
            );

            const sanitized = sanitizeUserData(result.rows[0].data ?? []);
            return res.json(sanitized);
        } catch (err) {
            console.error("Error on GET /users/account: ", err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }

    static createAccount = async (req: Request, res: Response) => {
        try {
            const { email, username, password, avatar_url } = req.body;

            const hashed_password = await hashPassword(password);

            const status = Status.ACTIVE;
            const membership_plan_id = Memberships.REGULAR;

            const result = await pool.query(
                `SELECT post_account($1,$2,$3,$4,$5,$6) AS data`,
                [
                    email,
                    username,
                    hashed_password,
                    avatar_url,
                    status,
                    membership_plan_id ?? null,
                ]
            );

            const sanitized = sanitizeUserData(result.rows[0].data ?? []);
            return res.status(201).json(sanitized);
        } catch (err) {
            console.error("Error on POST /users:", err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }

    static updateAccount = async (req: Request, res: Response) => {
        try {
            const user_id = Number(req.params.id);
            const { email, username, password, avatar_url, status } = req.body;

            let hashed_password = null;
            if (password) {
                hashed_password = await hashPassword(password);
            }

            const result = await pool.query(
                `SELECT put_account($1,$2,$3,$4,$5,$6) AS data`,
                [
                    user_id,
                    email || null,
                    username || null,
                    hashed_password,
                    avatar_url || null,
                    status ?? Status.ACTIVE,
                ]
            );

            const sanitized = sanitizeUserData(result.rows[0].data ?? []);
            return res.status(200).json(sanitized);
        } catch (err) {
            console.error("Error on PUT /users/:id:", err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }

    static deleteAccount = async (req: Request, res: Response) => {
        try {
            const user_id = Number(req.params.id);

            const result = await pool.query(
                `SELECT delete_account($1) AS success`,
                [user_id]
            );

            const success = result.rows[0].success;
            if (!success) {
                return res.status(404).json({ error: API_MESSAGES.ACCOUNT_NOT_FOUND });
            }

            return res.status(204).json({ message: API_MESSAGES.ACCOUNT_DELETED }).send();
        } catch (err) {
            console.error('Error on DELETE /users/:id:', err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }

    static login = async (req: Request, res: Response) => {
        try {
            const { email, username, password } = req.body;
            const status = 1, page = 1, limit = 1;

            const result = await pool.query(
                `SELECT get_account($1,$2,$3,$4,$5,$6,$7) AS data`,
                [
                    null,
                    email || null,
                    username || null,
                    Number(status),
                    null,
                    Number(page),
                    Number(limit),
                ]
            );

            const resultData = result.rows[0]?.data;
            let userFound;
            if (resultData) {
                userFound = resultData[0];
            } else {
                return res.status(400).json({ error: API_MESSAGES.INVALID_CREDENTIALS });
            }

            const isPasswordValid = await confirmPassworrd(password.toString(), userFound.HASHED_PASSWORD);
            if (!isPasswordValid) {
                return res.status(400).json({ error: API_MESSAGES.INVALID_CREDENTIALS });
            }

            const token = generateJWT({ id: userFound.id });
            return res.send(token);
        } catch (err) {
            console.error('Error on POST /users/login', err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }

}
