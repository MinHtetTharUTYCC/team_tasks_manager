import React, { Suspense } from 'react';
import ProjectsPageServer from './ProjectsPageServer';

async function page() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProjectsPageServer />
        </Suspense>
    );
}

export default page;
