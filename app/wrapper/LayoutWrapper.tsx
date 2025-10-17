'use client';

import { usePathname } from 'next/navigation';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '../components/sidebar/AppSizeBar';
import Header from '../components/header/Header';

const PUBLIC_ROUTES = ['/login', '/register'];

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

    if (isPublicRoute) {
        return <>{children}</>;
    }

    return (
        <SidebarProvider defaultOpen={false}>
            <AppSidebar />
            <main className="flex-1 text-foreground">
                <Header />
                <div className="p-4">{children}</div>
            </main>
        </SidebarProvider>
    );
}
