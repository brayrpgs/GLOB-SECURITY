import { Request, Response } from 'express';
import { API_MESSAGES, EnumPaymentMethods, Memberships, Status } from '../constants';
import { confirmPassworrd, hashPassword } from '@utils/auth';
import { generateJWT } from '@utils/jwt';
import { UserRepository } from '@repository/UserRepository';
import { PaymentInfoRepository } from '@repository/PaymentInfoRepository';
import type { UserDTO } from '@schemas/User';
import type { PaymentInfoDTO } from '@schemas/PaymentInfo';
import { sanitizeUserData } from '@utils/sanitizeUser';

export class UserController {

    // Get account with filters from query params
    static getAccount = async (req: Request, res: Response) => {
        try {
            const dataToQuery: UserDTO = {
                user_id: req.query.user_id ? Number(req.query.user_id) : undefined,
                email: req.query.email ? String(req.query.email) : undefined,
                username: req.query.username ? String(req.query.username) : undefined,
                status: req.query.status ? Number(req.query.status) : undefined,
                plan_id: req.query.plan_id ? Number(req.query.plan_id) : undefined,
                page: req.query.page ? Number(req.query.page) : undefined,
                limit: req.query.limit ? Number(req.query.limit) : undefined,
            };

            const rawData = await UserRepository.GET_ACCOUNT(dataToQuery);
            const sanitized = sanitizeUserData(rawData);
            return res.json(sanitized);
        } catch (err) {
            console.error("Error on GET /users/account: ", err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }

    // Create a new user (and optionally create payment info)
    static createAccount = async (req: Request, res: Response) => {
        try {
            // Hash password before insert
            const hashed_password = await hashPassword(req.body.password);

            // Prepare data to insert user
            const dataToInsert: UserDTO = {
                email: req.body.email,
                username: req.body.username,
                password: hashed_password,
                avatar_url: req.body.avatarUrl,
                status: Status.ACTIVE,
                plan_id: Memberships.REGULAR,
            };

            const rawCreatedUser = await UserRepository.POST_ACCOUNT(dataToInsert);
            const createdUser = sanitizeUserData(rawCreatedUser);

            // If paymentInfo is provided, insert payment info for this user
            if (req.body.paymentInfo && createdUser.length > 0) {
                const paymentInfoData: PaymentInfoDTO = {
                    user_id: createdUser[0].USER_ID,
                    method: EnumPaymentMethods.findIndex(m => m === req.body.paymentInfo.method),
                    last_four_digits: req.body.paymentInfo.lastFourDigits,
                    status: req.body.paymentInfo.status ?? Status.ACTIVE,
                    next_payment_date: req.body.paymentInfo.nextPaymentDate ?? null,
                };

                await PaymentInfoRepository.POST_PAYMENT_INFO(paymentInfoData);
            }

            return res.status(201).json(createdUser);
        } catch (err) {
            console.error("Error on POST /users:", err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }

    // Update user (and optionally update payment info)
    static updateAccount = async (req: Request, res: Response) => {
        try {
            const hashed_password = req.body.password
                ? await hashPassword(req.body.password)
                : null;

            // Prepare data to update user
            const dataToUpdate: UserDTO = {
                user_id: Number(req.params.id),
                email: req.body.email,
                username: req.body.username,
                password: hashed_password,
                avatar_url: req.body.avatarUrl,
                status: req.body.status ?? Status.ACTIVE,
            };

            const rawUpdatedUser = await UserRepository.PUT_ACCOUNT(dataToUpdate);
            const updatedUser = sanitizeUserData(rawUpdatedUser);

            // If paymentInfo is provided, update or create it
            if (req.body.paymentInfo && updatedUser.length > 0) {
                const paymentInfoData: PaymentInfoDTO = {
                    payment_info_id: req.body.paymentInfo.paymentInfoId ?? null,
                    user_id: updatedUser[0].USER_ID,
                    method: EnumPaymentMethods.findIndex(m => m === req.body.paymentInfo.method),
                    last_four_digits: req.body.paymentInfo.lastFourDigits,
                    status: req.body.paymentInfo.status ?? Status.ACTIVE,
                    next_payment_date: req.body.paymentInfo.nextPaymentDate ?? null,
                };

                if (paymentInfoData.payment_info_id) {
                    await PaymentInfoRepository.PUT_PAYMENT_INFO(paymentInfoData);
                } else {
                    await PaymentInfoRepository.POST_PAYMENT_INFO(paymentInfoData);
                }
            }

            return res.status(200).json(updatedUser);
        } catch (err) {
            console.error("Error on PUT /users/:id:", err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }

    // Delete an account
    static deleteAccount = async (req: Request, res: Response) => {
        try {
            // Get user's account info
            const user_id = Number(req.params.id);
            const rawUserList = await UserRepository.GET_ACCOUNT({ user_id });
            const userList = sanitizeUserData(rawUserList);
            const user = userList[0];

            if (!user) {
                return res.status(404).json({ error: API_MESSAGES.ACCOUNT_NOT_FOUND });
            }

            // Change status and keep all other info
            const dataToUpdate: UserDTO = {
                user_id,
                email: user.EMAIL,
                username: user.USERNAME,
                password: user.HASHED_PASSWORD,
                avatar_url: user.AVATAR_URL,
                status: Status.INACTIVE,
            };

            await UserRepository.PUT_ACCOUNT(dataToUpdate);
            return res.status(200).json({ message: API_MESSAGES.ACCOUNT_DELETED });
        } catch (err) {
            console.error('Error on DELETE /users/:id:', err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }

    // Login
    static login = async (req: Request, res: Response) => {
        try {
            // Get data to do login
            const dataToLogin: Pick<UserDTO, "email" | "username"> = {
                email: req.body.email,
                username: req.body.username,
            };

            // Found info for user trying to login
            const userFound = await UserRepository.LOGIN_ACCOUNT(dataToLogin);
            if (!userFound) {
                return res.status(400).json({ error: API_MESSAGES.INVALID_CREDENTIALS });
            }

            // Validate sent password is same as saved on database
            const isPasswordValid = await confirmPassworrd(
                req.body.password.toString(),
                userFound.HASHED_PASSWORD
            );
            if (!isPasswordValid) {
                return res.status(400).json({ error: API_MESSAGES.INVALID_CREDENTIALS });
            }

            // Create JWT and send it back on response
            const token = generateJWT({ id: userFound.USER_ID });
            return res.send(token);
        } catch (err) {
            console.error('Error on POST /users/login', err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    }
}
