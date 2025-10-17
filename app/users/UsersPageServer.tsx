import { PaginatedUserResponse } from '@/types/api-types';
import { cookies } from 'next/headers';
import React from 'react';
import UsersPageClient from './UsersPageClient';

const NEST_SERVER = process.env.NEST_SERVER;

async function getUsers(role?: string, sortBy?: string): Promise<PaginatedUserResponse | null> {
    const cookieStore = await cookies();
    const jwt = cookieStore.get('jwt');

    const params = new URLSearchParams();
    if (role) params.append('role', role);
    if (sortBy) params.append('sortBy', sortBy);

    try {
        const res = await fetch(`${NEST_SERVER}/users?${params.toString()}`, {
            cache: 'no-store',
            headers: {
                Cookie: `jwt=${jwt?.value}`,
            },
        });

        if (!res.ok) {
            console.error(`Failed to fetch users: ${res.status} ${res.statusText}`);
            return null;
        }

        const data: PaginatedUserResponse = await res.json();
        return data;
    } catch (error) {
        console.error('Error fetching users data:', error);
        return null;
    }
}

interface UsersPageServerProps {
    sParams: {
        role?: string;
        sortBy?: string;
    };
}

async function UsersPageServer({ sParams }: UsersPageServerProps) {
    const users = await getUsers(sParams.role, sParams.sortBy);

    if (!users) return <div>Failed to get users</div>;

    return <UsersPageClient paginatedUsers={users} />;
}

export default UsersPageServer;
