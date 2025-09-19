import { Request, Response } from "express";
import { API_MESSAGES } from "../constants";
import { RecoverPasswordRepository } from "@repository/RecoverPasswordRepository";
import type { RecoverPasswordDTO } from "@schemas/RecoverPassword";
import { generateToken } from "@utils/token";
import { AuthEmail } from "@emails/Auth";
import { UserRepository } from "@repository/UserRepository";

export class RecoverPasswordController {

    static createToken = async (req: Request, res: Response) => {
        try {
            // Get user from email
            const { email } = req.body;
            const userList = await UserRepository.GET_ACCOUNT({ email });
            const user = userList[0];

            // No user with that email
            if (!user) {
                return res.status(400).json({ error: API_MESSAGES.ACCOUNT_NOT_FOUND });
            }

            // Generate token
            const newOTP = await generateToken();

            // Generate expiry date (10 min from now) for token
            const expiryDate = new Date();
            expiryDate.setMinutes(expiryDate.getMinutes() + 10);

            // Save new OTP for user
            const dataToInsert: RecoverPasswordDTO = {
                user_id: user.USER_ID,
                otp: newOTP,
                is_used: 0,
                expiry_date: expiryDate,
            };

            // Send email
            AuthEmail.recoverPassword({ email: user.EMAIL, name: user.USERNAME, token: newOTP })

            await RecoverPasswordRepository.POST_RECOVER_PASSWORD(dataToInsert);
            return res.status(201).json({ message: API_MESSAGES.TOKEN_CREATED });
        } catch (err) {
            console.error("Error on POST /recover-password:", err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    };

    static validateToken = async (req: Request, res: Response) => {
        try {
            // Get OTP from request body
            const { otp } = req.body;

            // Fetch token record from database
            const tokenRecord = await RecoverPasswordRepository.GET_RECOVER_PASSWORD(otp);
            if (!tokenRecord) {
                return res.status(404).json({ error: API_MESSAGES.TOKEN_NOT_FOUND });
            }

            // Check if token is already used
            if (tokenRecord.IS_USED === 1) {
                return res.status(400).json({ error: API_MESSAGES.TOKEN_ALREADY_USED });
            }

            // Check if token is expired
            const now = new Date();
            const expiry = new Date(tokenRecord.EXPIRY_DATE);

            if (expiry < now) {
                return res.status(400).json({ error: API_MESSAGES.TOKEN_EXPIRED });
            }

            // Verify if provided OTP matches the one in database
            if (tokenRecord.OTP !== otp) {
                return res.status(400).json({ error: API_MESSAGES.TOKEN_INVALID });
            }

            // Build DTO to update token status (mark as used)
            const dataToUpdate: RecoverPasswordDTO = {
                recover_password_id: tokenRecord.RECOVER_PASSWORD_ID,
                user_id: tokenRecord.USER_ID,
                otp: tokenRecord.OTP,
                is_used: 1,
                expiry_date: tokenRecord.EXPIRY_DATE,
            };

            // Update record in database
            const updated = await RecoverPasswordRepository.PUT_RECOVER_PASSWORD(dataToUpdate);

            // Return success response with updated record
            return res.status(200).json({ valid: true, data: updated });
        } catch (err) {
            console.error("Error on POST /recover-password/validate:", err);
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE });
        }
    };

}
