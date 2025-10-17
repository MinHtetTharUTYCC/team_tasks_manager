import { url } from 'inspector';
import {
    Bell,
    CheckSquare,
    FolderKanban,
    Gauge,
    LucideIcon,
    User,
    Users,
} from 'lucide-react';

export interface RouteType {
    title: string,
    url: string,
    icon: LucideIcon,

}

export const memberAndManagerRoutes: RouteType[] = [
    {
        title: 'Overview',
        url: '/',
        icon: Gauge,
    },
    {
        title: 'Tasks',
        url: '/tasks',
        icon: CheckSquare,
    },
    {
        title: 'Projects',
        url: '/projects',
        icon: FolderKanban,
    },
    {
        title: 'Notifications',
        url: '/notifications',
        icon: Bell,
    },
    {
        title: 'Profile',
        url: '/profile/me',
        icon: User,
    },
];
export const adminRoutes: RouteType[] = [
    {
        title: 'Overview',
        url: '/',
        icon: Gauge,
    },
    {
        title: 'Users',
        url: '/users',
        icon: Users,
    },
    {
        title: 'Tasks',
        url: '/tasks',
        icon: CheckSquare,
    },
    {
        title: 'Projects',
        url: '/projects',
        icon: FolderKanban,
    },
    {
        title: 'Notifications',
        url: '/notifications',
        icon: Bell,
    },
    {
        title: 'Profile',
        url: '/profile/me',
        icon: User,
    },
];

export function getRoutesByRole(role: string): RouteType[] {
    if (role === "ADMIN") {
        return adminRoutes;
    } else if (role === ("MEMBER") || role === "MANAGER") {
        return memberAndManagerRoutes;
    }

    return [];
}