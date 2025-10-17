import React from 'react';
import { cookies } from 'next/headers';
import { PaginatedProjectResponse } from '@/types/api-types';
import ProjectsPageClient from './ProjectsPageClient';

const NEST_SERVER = process.env.NEST_SERVER!;

async function getProjects(): Promise<PaginatedProjectResponse | null> {
    const cookieStore = await cookies();
    const jwt = cookieStore.get('jwt');

    try {
        const res = await fetch(`${NEST_SERVER}/projects`, {
            cache: 'no-store', // fresh data every request
            headers: {
                Cookie: `jwt=${jwt?.value}`,
            },
        });

        if (!res.ok) {
            return null;
        }

        const projects: PaginatedProjectResponse = await res.json();
        return projects;
    } catch (error) {
        console.log('[ERROR_GETTING_PROJECTS]', error);
        return null;
    }
}

async function TasksPageServer() {
    const projects = await getProjects();
    if (!projects) {
        return <div>Failed to get projects</div>;
    }

    return <ProjectsPageClient paginatedProjects={projects} />;
}

export default TasksPageServer;
