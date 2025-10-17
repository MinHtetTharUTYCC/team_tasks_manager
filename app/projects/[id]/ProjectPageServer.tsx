import { cookies } from 'next/headers';
import React from 'react';
import ProjectPageClient from './ProjectPageClient';
import { ProjectDetailsResponse } from '@/types/api-types';

const NEST_SERVER = process.env.NEST_SERVER;

async function getProject(id: string): Promise<ProjectDetailsResponse | null> {
    const cookieStore = await cookies();
    const jwt = cookieStore.get('jwt');

    try {
        const res = await fetch(`${NEST_SERVER}/projects/${id}`, {
            cache: 'no-store',
            headers: {
                // Forward the cookie directly to the NestJS backend
                Cookie: `jwt=${jwt?.value}`,
            },
        });

        if (!res.ok) {
            // Handle non-200 responses from the backend
            console.error(`Failed to fetch project: ${res.status} ${res.statusText}`);
            return null;
        }

        const data: ProjectDetailsResponse = await res.json();
        return data;
    } catch (error) {
        console.error('Error fetching project data:', error);
        return null;
    }
}

async function ProjectPageServer({ id }: { id: string }) {
    const project = await getProject(id);
    if (!project) {
        return <div>Error loading project or project not found.</div>;
    }

    return <ProjectPageClient projectDetails={project} />;
}

export default ProjectPageServer;
