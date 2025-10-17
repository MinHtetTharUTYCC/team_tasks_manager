'use client';
import UserCard from '@/components/user/UserCard';
import { PaginatedUserResponse } from '@/types/api-types';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import React, { useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function UsersPageClient({ paginatedUsers }: { paginatedUsers: PaginatedUserResponse }) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const role = searchParams.get('role') || '';
    const sortBy = searchParams.get('sortBy') || '';

    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString());
            if (value !== 'ALL') {
                params.set(name, value);
            } else {
                params.delete(name);
            }
            return params.toString();
        },
        [searchParams]
    );

    const handleRoleSelect = (value: string) => {
        router.push(`/users?${createQueryString('role', value)}`);
    };
    const handleSortSelect = (value: string) => {
        router.push(`/users?${createQueryString('sortBy', value)}`);
    };

    // const allUsers = Array(40).fill(paginatedUsers.users).flat();
    const allUsers = paginatedUsers.users;
    return (
        <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-3 md:justify-between backdrop:blur-2xl">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold">Users</h1>
                    <p className="text-md text-gray-300">
                        Found {paginatedUsers.total} user
                        {paginatedUsers.total > 1 ? 's' : ''}
                    </p>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <Select value={role} onValueChange={handleRoleSelect}>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Role" />
                        </SelectTrigger>
                        <SelectContent onClick={(e) => e.stopPropagation()}>
                            <SelectItem value="ALL">All</SelectItem>
                            <SelectItem value="MEMBER">MEMBER</SelectItem>
                            <SelectItem value="MANAGER">MANAGER</SelectItem>
                            <SelectItem value="ADMIN">ADMIN</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={sortBy} onValueChange={handleSortSelect}>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent onClick={(e) => e.stopPropagation()}>
                            <SelectItem value="desc">Newest</SelectItem>
                            <SelectItem value="asc">Oldest</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {allUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
}

export default UsersPageClient;
