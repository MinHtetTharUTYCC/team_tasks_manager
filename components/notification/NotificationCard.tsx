import { formatDateToNow } from '@/lib/date/formatDate';
import { NotificationListItem } from '@/types/api-types';
import { useRouter } from 'next/navigation';
import React from 'react';

export default function NotificationCard({ notification }: { notification: NotificationListItem }) {
    const router = useRouter();
    const getNotificationIcon = (type: NotificationListItem['type']) => {
        switch (type) {
            case 'PROJECT_CREATED':
                return '📁';
            case 'ROLE_CHANGED':
                return '👤';
            case 'PROJECT_UPDATED':
                return '✏️';
            case 'TASK_ASSIGNED':
                return '🆕'; //📌
            case 'TASK_UPDATED':
                return '🔄';
            case 'TASK_OPEN':
                return '🆕';
            case 'TASK_IN_PROGRESS':
                return '⏳';
            case 'TASK_COMPLETED':
                return '✅';
            case 'COMMENT_ADDED':
                return '💬';
            case 'DUE_SOON':
                return '⚠️';
            default:
                return '🔔';
        }
    };

    // const getNotificationColor = (type: NotificationListItem['type']) => {
    //     switch (type) {
    //         case 'PROJECT_CREATED':
    //         case 'PROJECT_UPDATED':
    //             return 'bg-blue-50 border-blue-200';
    //         case 'ROLE_CHANGED':
    //             return 'bg-purple-50 border-purple-200';
    //         case 'TASK_ASSIGNED':
    //         case 'TASK_OPEN':
    //             return 'bg-cyan-50 border-cyan-200';
    //         case 'TASK_UPDATED':
    //         case 'TASK_IN_PROGRESS':
    //             return 'bg-yellow-50 border-yellow-200';
    //         case 'TASK_COMPLETED':
    //             return 'bg-green-50 border-green-200';
    //         case 'COMMENT_ADDED':
    //             return 'bg-indigo-50 border-indigo-200';
    //         case 'DUE_SOON':
    //             return 'bg-red-50 border-red-200';
    //         default:
    //             return 'bg-gray-50 border-gray-200';
    //     }
    // };

    // const formatTimeAgo = (dateString: string) => {
    //     const date = new Date(dateString);
    //     const now = new Date();
    //     const diffMs = now.getTime() - date.getTime();
    //     const diffMins = Math.floor(diffMs / 60000);
    //     const diffHours = Math.floor(diffMs / 3600000);
    //     const diffDays = Math.floor(diffMs / 86400000);

    //     if (diffMins < 1) return 'Just now';
    //     if (diffMins < 60) return `${diffMins}m ago`;
    //     if (diffHours < 24) return `${diffHours}h ago`;
    //     if (diffDays < 7) return `${diffDays}d ago`;

    //     return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    // };

    const formatNotificationType = (type: NotificationListItem['type']) => {
        return type
            .split('_')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
    };

    return (
        <div
            onClick={() => router.push(notification.link)}
            className={`relative border rounded-lg p-4 transition-all duration-200 cursor-pointer bg-gray-800 border-gray-600
                hover:shadow-md hover:-translate-y-0.5`}
        >
            {!notification.read && (
                <div className="absolute top-3 right-3 w-2 h-2 bg-blue-500 rounded-full"></div>
            )}

            <div className="flex gap-3">
                <div className="flex-shrink-0 text-2xl">
                    {getNotificationIcon(notification.type)}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                        <span className="text-xs font-medium text-gray-400 tracking-wide">
                            {formatNotificationType(notification.type)}
                        </span>
                        <span className="text-xs text-gray-400 whitespace-nowrap">
                            {formatDateToNow(new Date(notification.createdAt))}
                        </span>
                    </div>

                    <p
                        className={`text-sm leading-relaxed ${
                            notification.read ? 'text-gray-400' : 'text-foreground font-medium'
                        }`}
                    >
                        {notification.message}
                    </p>

                    {notification.link && (
                        <a
                            href={notification.link}
                            className="inline-block mt-2 text-xs text-blue-600 hover:text-blue-700 hover:underline"
                            onClick={(e) => e.stopPropagation()}
                        >
                            View Details →
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
