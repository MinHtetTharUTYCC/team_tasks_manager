import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Header from './components/header/Header';
import { UserProvider } from './context/UserContext';
import { getUser } from '@/lib/user/getUser';
import { AppSidebar } from './components/sidebar/AppSizeBar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { LayoutWrapper } from './wrapper/LayoutWrapper';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Task Manager',
    description: 'Manage all tasks of your team',
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    // const cookieStore = await cookies();
    // const jwt = cookieStore.get('jwt');

    // if (!jwt) {
    //     redirect('/login');
    // }

    // const res = await fetch(`${process.env.NEXT_AUTH_URL!}/api/auth/me`, {
    //     credentials: 'include',
    //     headers: {
    //         Cookie: `jwt=${jwt.value}`, // forward manually
    //     },
    // });

    // if (!res.ok) {
    //     redirect('/login');
    // }

    const user = await getUser();

    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased h-screen bg-gray-900`}
            >
                <UserProvider initUser={user}>
                    <LayoutWrapper>{children}</LayoutWrapper>
                </UserProvider>
            </body>
        </html>
    );
}
