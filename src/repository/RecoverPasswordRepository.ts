import pool from "@config/DatabaseConfig";
import type { RecoverPasswordDTO } from "@schemas/RecoverPassword";

export class RecoverPasswordRepository {

    static POST_RECOVER_PASSWORD = async (data: RecoverPasswordDTO) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_POST_RECOVER_PASSWORD"($1,$2,$3,$4) AS data`,
            [
                data.user_id,
                data.otp,
                data.is_used ?? 0,
                data.expiry_date ?? null,
            ]
        );
        return result.rows[0].data ?? [];
    };

    static GET_RECOVER_PASSWORD = async (otp: Pick<RecoverPasswordDTO, 'otp'>) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_GET_RECOVER_PASSWORD"($1,$2,$3,$4,$5,$6,$7) AS data`,
            [
                null, // id
                null, // user id
                otp, // otp
                null, // is used
                null, // expiry date
                1,   
                1     
            ]
        );

        const found = result.rows[0]?.data ?? [];
        return found.length > 0 ? found[0] : null;
    };

    static PUT_RECOVER_PASSWORD = async (data: RecoverPasswordDTO) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_PUT_RECOVER_PASSWORD"($1,$2,$3,$4,$5) AS data`,
            [
                data.recover_password_id,
                data.user_id,
                data.otp,
                data.is_used,
                data.expiry_date,
            ]
        );
        return result.rows[0].data ?? [];
    };
    
}
