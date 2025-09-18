// Clean data that will be return on requests
export interface UserRaw {
    USER_ID: number,
    EMAIL: string;
    USERNAME: string;
    AVATAR_URL: string | null;
    STATUS: number;
    MEMBERSHIPPLAN_ID: number | null;
    MEMBERSHIP_PLAN_NAME: string | null;
    [key: string]: any; 
}

export function sanitizeUserData(data: any[] | any): any[] | any {
    if (!data) return [];

    // Sanitize every data is it's an array
    if (Array.isArray(data)) {
        return data.map(user => sanitizeSingleUser(user));
    }

    // If it's only 1 user
    return sanitizeSingleUser(data);
}

// Get only desired attrs
function sanitizeSingleUser(user: UserRaw): UserRaw{
    return {
        USER_ID: user.USER_ID,
        EMAIL: user.EMAIL,
        USERNAME: user.USERNAME,
        AVATAR_URL: user.AVATAR_URL,
        STATUS: user.STATUS,
        MEMBERSHIPPLAN_ID: user.MEMBERSHIPPLAN_ID,
        MEMBERSHIP_PLAN_NAME: user.MEMBERSHIP_PLAN_NAME,
    };
}
