import React, { Suspense } from 'react';
import UsersPageServer from './UsersPageServer';

interface UsersPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function UsersPage({ searchParams }: UsersPageProps) {
    //get param values
    const params = await searchParams;
    const role = typeof params.role === 'string' ? params.role : undefined;
    const sortBy = typeof params.sortBy === 'string' ? params.sortBy : undefined;

    console.log('role', role);
    console.log('sortBy', sortBy);

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <UsersPageServer sParams={{ role, sortBy }} />
        </Suspense>
    );
}

export default UsersPage;
