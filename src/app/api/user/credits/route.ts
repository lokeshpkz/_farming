import { NextResponse, type NextRequest } from 'next/server';
import { getUserFromRequest } from '@/lib/get-user-from-request';
import { refreshUserCredits } from '@/lib/db';

export async function GET(request: NextRequest) {
    const user = await getUserFromRequest(request);

    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    // Refresh credits on every GET for demo purposes
    const refreshedUser = await refreshUserCredits(user.id);
    if (!refreshedUser) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { passwordHash, ...safeAuth } = refreshedUser.auth;
    const responseData = {
        tracking: refreshedUser.tracking,
        farmingStarted: safeAuth.farmingStarted
    }

    return NextResponse.json(responseData);
}
