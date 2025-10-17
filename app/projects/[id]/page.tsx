import React, { Suspense } from 'react';
import ProjectPageServer from './ProjectPageServer';

async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProjectPageServer id={id} />
        </Suspense>
    );
}

export default ProjectPage;
