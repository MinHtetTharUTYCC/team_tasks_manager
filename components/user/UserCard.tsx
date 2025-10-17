'use client';
import { formatDateToNow } from '@/lib/date/formatDate';
import { UserListItem } from '@/types/api-types';
import { Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import React from 'react';

function UserCard({ user }: { user: UserListItem }) {
    const router = useRouter();

    return (
        <div
            onClick={() => router.push(`/profiles/${user.id}`)}
            onMouseEnter={() => router.prefetch(`/profiles/${user.id}`)}
            className={`border-l-4 border-blue-500 bg-gray-800 text-foreground rounded-lg px-4 py-2 shadow-sm
         hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer`}
        >
            <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg truncate">{user.username}</h3>
                    <p className="text-gray-200 text-sm mt-1 line-clamp-2">{user.email}</p>
                </div>

                <Select defaultValue={user.role} onValueChange={(value) => alert(value)}>
                    <SelectTrigger onClick={(e) => e.stopPropagation()} className="w-[120px]">
                        <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent onClick={(e) => e.stopPropagation()}>
                        <SelectItem value="MEMBER">MEMBER</SelectItem>
                        <SelectItem value="MANAGER">MANAGER</SelectItem>
                        <SelectItem value="ADMIN">ADMIN</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center gap-2">
                <Clock height={12} width={12} />
                <span className="text-xs">joined {formatDateToNow(new Date(user.createdAt))}</span>
            </div>
        </div>
    );
}

export default UserCard;
