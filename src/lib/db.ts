import type { User } from './types';
import bcrypt from 'bcrypt';

// In-memory store for users
let users: User[] = [];

// Seed with a default user for testing
(async () => {
    const passwordHash = await bcrypt.hash('password123', 10);
    const defaultUser: User = {
        id: '1',
        auth: {
            username: 'demo_user',
            email: 'demo@example.com',
            passwordHash: passwordHash,
            cookie: 'default_cookie_value_askfjghaskfgasfkgjhasf',
            xsrfToken: 'default_xsrf_token_value_askdfjghaskdfjhg',
            farmingStarted: false,
        },
        tracking: {
            startingCredits: 1000,
            successCount: 120,
            failCount: 5,
            todayEarned: 240,
            remaining: 760,
            lastReset: new Date(),
        },
        createdAt: new Date(),
    };
    users.push(defaultUser);
})();


export const findUserByEmail = async (email: string): Promise<User | undefined> => {
    return users.find(user => user.auth.email === email);
};

export const findUserById = async (id: string): Promise<User | undefined> => {
    return users.find(user => user.id === id);
}

export const createUser = async (data: { username: string, email: string, password: string }): Promise<User> => {
    const existingUser = await findUserByEmail(data.email);
    if (existingUser) {
        throw new Error('User with this email already exists.');
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const newUser: User = {
        id: (users.length + 1).toString(),
        auth: {
            username: data.username,
            email: data.email,
            passwordHash,
            cookie: '',
            xsrfToken: '',
            farmingStarted: false,
        },
        tracking: {
            startingCredits: 100,
            successCount: 0,
            failCount: 0,
            todayEarned: 0,
            remaining: 100,
            lastReset: new Date(),
        },
        createdAt: new Date(),
    };
    users.push(newUser);
    return newUser;
};

export const updateUserFarmingStatus = async (userId: string, status: boolean): Promise<User | undefined> => {
    const user = await findUserById(userId);
    if (user) {
        user.auth.farmingStarted = status;
    }
    return user;
}

export const updateUserTokens = async (userId: string, tokens: { cookie: string, xsrfToken: string }): Promise<User | undefined> => {
    const user = await findUserById(userId);
    if (user) {
        user.auth.cookie = tokens.cookie;
        user.auth.xsrfToken = tokens.xsrfToken;
    }
    return user;
}

export const refreshUserCredits = async (userId: string): Promise<User | undefined> => {
    const user = await findUserById(userId);
    if (user) {
        // Simulate some changes for demonstration
        user.tracking.successCount += Math.floor(Math.random() * 5);
        user.tracking.failCount += Math.floor(Math.random() * 2);
        const earned = user.tracking.successCount * 2; // e.g. 2 credits per success
        user.tracking.todayEarned = earned;
        user.tracking.remaining = user.tracking.startingCredits - earned;
    }
    return user;
}
