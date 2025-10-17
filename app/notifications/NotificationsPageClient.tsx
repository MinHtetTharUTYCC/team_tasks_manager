'use client';
import NotificationCard from '@/components/notification/NotificationCard';
import { PaginatedNotificationResponse } from '@/types/api-types';
import React from 'react';

function NotificationsPageClient({
    paginatedNotis,
}: {
    paginatedNotis: PaginatedNotificationResponse;
}) {
    return (
        <div className="min-h-screen p-2 md:p-4">
            <div className="max-w-3xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold">Notifications</h1>
                        {paginatedNotis.unreadCount > 0 && (
                            <p className="text-sm text-gray-400 mt-1">
                                You have {paginatedNotis.unreadCount} unread notification
                                {paginatedNotis.unreadCount !== 1 ? 's' : ''}
                            </p>
                        )}
                    </div>
                    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium cursor-pointer">
                        Mark all as read
                    </button>
                </div>

                <div className="space-y-3">
                    {paginatedNotis.notifications.map((notification) => (
                        <NotificationCard key={notification.id} notification={notification} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default NotificationsPageClient;
