'use client';
import ProjectCard from '@/components/project/ProjectCard';
import { PaginatedProjectResponse } from '@/types/api-types';
import React from 'react';

function ProjectsPageClient({
    paginatedProjects,
}: {
    paginatedProjects: PaginatedProjectResponse;
}) {
    // const projects = paginatedProjects.projects;

    // const allProjects = Array(20).fill(projects).flat();
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-2 md:items-end">
                <h1 className="text-3xl font-bold">Projects</h1>
                <p className="text-md text-gray-300">
                    You are participating in {paginatedProjects.total} project
                    {paginatedProjects.total > 1 ? 's' : ''}
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedProjects.projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    );
}

export default ProjectsPageClient;
