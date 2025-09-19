import pool from "@config/DatabaseConfig";
import type { UserDTO } from "@schemas/User";

export class UserRepository {

    // Call function to GET account info
    static GET_ACCOUNT = async (data: UserDTO) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_GET_ACCOUNT"($1,$2,$3,$4,$5,$6,$7) AS data`,
            [
                data.user_id ?? null,
                data.email ?? null,
                data.username ?? null,
                data.status ?? null,
                data.plan_id ?? null,
                data.page ?? 1,
                data.limit ?? 10,
            ]
        );
        // Ahora devolvemos los datos crudos, sin sanitizar
        return result.rows[0].data ?? [];
    }

    // Call function to POST new account
    static POST_ACCOUNT = async (data: UserDTO) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_POST_ACCOUNT"($1,$2,$3,$4,$5) AS data`,
            [
                data.email,
                data.username,
                data.password,
                data.avatar_url ?? null,
                data.status ?? null,
            ]
        );
        return result.rows[0].data ?? [];
    }

    // Call function to UPDATE account
    static PUT_ACCOUNT = async (data: UserDTO) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_PUT_ACCOUNT"($1,$2,$3,$4,$5,$6) AS data`,
            [
                data.user_id,
                data.email ?? null,
                data.username ?? null,
                data.password ?? null,
                data.avatar_url ?? null,
                data.status ?? null,
            ]
        );
        return result.rows[0].data ?? [];
    }

    // Call function to DELETE account
    static DELETE_ACCOUNT = async (user_id: number) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_DELETE_ACCOUNT"($1) AS success`,
            [user_id]
        );
        return result.rows[0].success;
    }

    // Call function to GET account info for login (only first user)
    static LOGIN_ACCOUNT = async (data: Pick<UserDTO, "email" | "username">) => {
        const result = await pool.query(
            `SELECT PUBLIC."FN_GET_ACCOUNT"($1,$2,$3,$4,$5,$6,$7) AS data`,
            [
                null,
                data.email ?? null,
                data.username ?? null,
                1,   // status = ACTIVE
                null,
                1,   // page = 1
                1,   // limit = 1
            ]
        );

        const found = result.rows[0]?.data ?? [];
        return found.length > 0 ? found[0] : null;
    }
}
export { UserDTO };

