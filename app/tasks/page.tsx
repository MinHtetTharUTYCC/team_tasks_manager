import React, { Suspense } from 'react';
import TasksPageServer from './TasksPageServer';

async function TasksPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <TasksPageServer />
        </Suspense>
    );
}

export default TasksPage;
