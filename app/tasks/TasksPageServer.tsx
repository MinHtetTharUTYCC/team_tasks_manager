import React from 'react';
import TasksPageClient from './TasksPageClient';
import { cookies } from 'next/headers';
import { PaginatedTaskResponse } from '@/types/api-types';

const NEST_SERVER = process.env.NEST_SERVER;

async function getTasks(): Promise<PaginatedTaskResponse | null> {
    const cookieStore = await cookies();
    const jwt = cookieStore.get('jwt');

    try {
        const res = await fetch(`${NEST_SERVER}/tasks`, {
            cache: 'no-store',
            headers: {
                // Forward the cookie directly to the NestJS backend
                Cookie: `jwt=${jwt?.value}`,
            },
        });

        if (!res.ok) {
            // Handle non-200 responses from the backend
            console.error(`Failed to fetch tasks: ${res.status} ${res.statusText}`);
            return null;
        }

        const data: PaginatedTaskResponse = await res.json();
        return data;
    } catch (error) {
        console.error('Error fetching tasks data:', error);
        return null;
    }
}

async function TasksPageServer() {
    const paginatedTasks = await getTasks();

    if (!paginatedTasks) {
        return <div>Failed to get tasks</div>;
    }

    return <TasksPageClient paginatedTasks={paginatedTasks} />;
}

export default TasksPageServer;
