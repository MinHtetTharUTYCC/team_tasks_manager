import { PaginatedTaskResponse } from '@/types/api-types';
import React from 'react';
import TaskCard from '../../components/task/TaskCard';

function TasksPageClient({ paginatedTasks }: { paginatedTasks: PaginatedTaskResponse }) {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-2 md:items-end">
                <h1 className="text-3xl font-bold">Tasks</h1>
                <p className="text-md text-gray-300">
                    You are assigned in {paginatedTasks.total} task
                    {paginatedTasks.total > 1 ? 's' : ''}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedTasks.tasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
        </div>
    );
}

export default TasksPageClient;
