import { PaginatedNotificationResponse } from '@/types/api-types';
import { cookies } from 'next/headers';
import React from 'react';
import NotificationsPageClient from './NotificationsPageClient';

const NEST_SERVER = process.env.NEST_SERVER;

async function getNotifications(): Promise<PaginatedNotificationResponse | null> {
    const cookieStore = await cookies();
    const jwt = cookieStore.get('jwt');
    try {
        const res = await fetch(`${NEST_SERVER}/notifications`, {
            cache: 'no-store',
            headers: {
                // Forward the cookie directly to the NestJS backend
                Cookie: `jwt=${jwt?.value}`,
            },
        });
        if (!res.ok) {
            const errData = await res.json();
            console.error(`Failed to fetch notifications: ${res.status} ${res.statusText}`);
            throw new Error(errData.error ?? 'Failed to get notifications');
        }

        const notifications: PaginatedNotificationResponse = await res.json();
        return notifications;
    } catch (error) {
        console.error('[ERROR_GETTING_NOTIFICATIONS]', error);
        return null;
    }
}
export default async function NotificationsPageServer() {
    const notifications = await getNotifications();

    if (!notifications) {
        return <div>Failed to get notifications</div>;
    }

    return <NotificationsPageClient paginatedNotis={notifications} />;
}
