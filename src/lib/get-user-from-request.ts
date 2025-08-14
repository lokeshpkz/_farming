import { type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { findUserById } from '@/lib/db';

const SECRET_KEY = process.env.JWT_SECRET || 'your-super-secret-key-that-is-at-least-32-chars-long';
const key = new TextEncoder().encode(SECRET_KEY);

export async function getUserFromRequest(request: NextRequest) {
    const token = request.cookies.get('authToken')?.value;
    if (!token) {
        return null;
    }

    try {
        const { payload } = await jwtVerify(token, key);
        if (typeof payload.userId !== 'string') {
            return null;
        }
        const user = await findUserById(payload.userId);
        return user;
    } catch (error) {
        return null;
    }
}
