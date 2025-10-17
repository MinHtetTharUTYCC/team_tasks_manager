'use client';

import {
    Bell,
    CheckSquare,
    ChevronsUpDown,
    FolderKanban,
    Gauge,
    LogOut,
    User,
    User2,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useUser } from '@/app/context/UserContext';
import { useState } from 'react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getRoutesByRole } from '@/lib/consts/routes_by_role';

export function AppSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const { user, setUser } = useUser();
    const [isLoading, setIsLoading] = useState(false);

    const logout = async () => {
        try {
            setIsLoading(true);
            const res = await fetch('/api/auth/logout', { method: 'POST' });
            if (res.ok) {
                setUser(null);
                router.replace('/login');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!user) return null;

    return (
        <Sidebar collapsible="icon">
            <SidebarContent className="bg-gray-900">
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {getRoutesByRole(user.role).map((route) => (
                                <SidebarMenuItem key={route.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={pathname === route.url}
                                        className="hover:bg-indigo-900 hover:text-white data-[active=true]:bg-indigo-900 data-[active=true]:text-white transition-colors"
                                    >
                                        <Link href={route.url} className="text-foreground">
                                            <route.icon />
                                            <span>{route.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="p-0 m-0 border-0 bg-transparent text-foreground">
                <DropdownMenu>
                    {/* Single DropdownMenuTrigger that handles both states */}
                    <DropdownMenuTrigger asChild>
                        <div>
                            {/* Expanded state */}
                            <div className="flex items-center gap-3 p-4 bg-indigo-950 group-data-[collapsible=icon]:hidden hover:bg-indigo-900 cursor-pointer">
                                <div className="rounded-full border-2 border-gray-400 p-2">
                                    <User2 className="h-4 w-4" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className="text-md font-bold truncate">{user.username}</p>
                                    <p className="text-sm font-bold text-muted-foreground truncate">
                                        {user.email}
                                    </p>
                                </div>

                                <ChevronsUpDown className="h-5 w-5" />
                            </div>

                            {/* Collapsed state */}
                            <div className="hidden items-center justify-center py-3 bg-indigo-950 group-data-[collapsible=icon]:flex hover:bg-indigo-900 cursor-pointer">
                                <div className="rounded-full border-2 border-gray-400 p-2">
                                    <User2 className="h-4 w-4" />
                                </div>
                            </div>
                        </div>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="start" side="top" className="w-56">
                        <DropdownMenuLabel>
                            <div className="flex flex-col space-y-1">
                                <p className="text-md font-medium leading-none">{user.username}</p>
                                <p className="text-sm leading-none text-muted-foreground">
                                    {user.email}
                                </p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            onClick={logout}
                            className="cursor-pointer"
                            disabled={isLoading}
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Log out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
