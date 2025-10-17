import { ProjectDetailsResponse } from '@/types/api-types';
import React from 'react';

function ProjectPageClient({ projectDetails }: { projectDetails: ProjectDetailsResponse }) {
    return (
        <div>
            <p>{projectDetails.id}</p>
            <p>{projectDetails.name}</p>
            {projectDetails.description && <p>{projectDetails.description}</p>}
        </div>
    );
}

export default ProjectPageClient;
