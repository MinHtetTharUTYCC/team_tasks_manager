'use client';

import { getFormattedDate } from '@/lib/date/formatDate';
import { TaskListItem } from '@/types/api-types';
import { BriefcaseBusiness, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';

export default function TaskCard({ task }: { task: TaskListItem }) {
    const router = useRouter();
    let statusColor: 'border-blue-500' | 'border-yellow-500' | 'border-green-500' =
        'border-blue-500';
    let statusBg: string = 'bg-blue-100';
    let statusText: string = 'text-blue-700';

    switch (task.status) {
        case 'OPEN':
            statusColor = 'border-blue-500';
            statusBg = 'bg-blue-100';
            statusText = 'text-blue-700';
            break;
        case 'IN_PROGRESS':
            statusColor = 'border-yellow-500';
            statusBg = 'bg-yellow-100';
            statusText = 'text-yellow-700';
            break;
        case 'DONE':
            statusColor = 'border-green-500';
            statusBg = 'bg-green-100';
            statusText = 'text-green-700';
            break;
    }

    let priorityColor: string = 'bg-gray-100 text-gray-700';
    switch (task.priority) {
        case 'LOW':
            priorityColor = 'bg-gray-100 text-gray-700';
            break;
        case 'MEDIUM':
            priorityColor = 'bg-orange-100 text-orange-700';
            break;
        case 'HIGH':
            priorityColor = 'bg-red-100 text-red-700';
            break;
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'DONE';

    return (
        <div
            onClick={() => router.push(`/tasks/${task.id}`)}
            onMouseEnter={() => router.prefetch(`/tasks/${task.id}`)}
            className={`border-l-4 ${statusColor} bg-gray-800 text-foreground rounded-lg px-4 py-2 shadow-sm
         hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer`}
        >
            <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg truncate">{task.title}</h3>
                    {task.description && (
                        <p className="text-gray-200 text-sm mt-1 line-clamp-2">
                            {task.description}
                        </p>
                    )}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                    <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${statusBg} ${statusText}`}
                    >
                        {task.status.replace('_', ' ')}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColor}`}>
                        {task.priority}
                    </span>
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex items-center gap-1 text-sm">
                    <BriefcaseBusiness className="h-4 w-4" />
                    <Link
                        href={`/projects/${task.projectId}`}
                        className="truncate hover:underline underline-offset-2"
                    >
                        {task.project.name}
                    </Link>
                </div>
                <div className="flex items-center justify-between gap-4 text-sm">
                    {task.assignee && (
                        <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            <Link
                                href={`/profiles/${task.assignee.id}`}
                                className="truncate hover:underline underline-offset-2"
                            >
                                {task.assignee.username}
                            </Link>
                        </div>
                    )}

                    {task.dueDate && (
                        <div
                            className={`px-3 py-1 text-sm font-medium rounded-full flex items-center gap-1 ${
                                isOverdue ? 'bg-red-300 text-red-500' : 'bg-gray-500'
                            }`}
                        >
                            <span className="font-medium">Due:</span>
                            <span>{getFormattedDate(new Date(task.dueDate))}</span>
                            {isOverdue && <span className="text-xs">(Overdue)</span>}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
