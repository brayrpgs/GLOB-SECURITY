import pool from "@config/DatabaseConfig";
import type { PaymentInfoDTO } from "@schemas/PaymentInfo";

export class PaymentInfoRepository {
    // Get payment info records with optional filters and pagination
    static GET_PAYMENT_INFO = async (data: PaymentInfoDTO) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_GET_PAYMENT_INFO"($1,$2,$3,$4,$5,$6,$7) AS data`,
            [
                data.payment_info_id ?? null,
                data.user_id ?? null,
                data.method ?? null,
                data.status ?? null,
                data.next_payment_date ?? null,
                data.page ?? 1,
                data.limit ?? 10,
            ]
        );
        return result.rows[0].data ?? [];
    };

    // Create a new payment info record
    static POST_PAYMENT_INFO = async (data: PaymentInfoDTO) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_POST_PAYMENT_INFO"($1,$2,$3,$4,$5) AS data`,
            [
                data.user_id,
                data.method,
                data.last_four_digits ?? null,
                data.status ?? null,
                data.next_payment_date ?? null,
            ]
        );
        return result.rows[0].data ?? [];
    };

    // Update (replace) a payment info record
    static PUT_PAYMENT_INFO = async (data: PaymentInfoDTO) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_PUT_PAYMENT_INFO"($1,$2,$3,$4,$5,$6) AS data`,
            [
                data.payment_info_id,
                data.user_id,
                data.method,
                data.last_four_digits ?? null,
                data.status ?? null,
                data.next_payment_date ?? null,
            ]
        );
        return result.rows[0].data ?? [];
    };

    // Delete a payment info record and return deleted data as JSON
    static DELETE_PAYMENT_INFO = async (payment_info_id: number) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_DELETE_PAYMENT_INFO"($1) AS data`,
            [payment_info_id]
        );
        return result.rows[0].data ?? null;
    };
}
export { PaymentInfoDTO };

