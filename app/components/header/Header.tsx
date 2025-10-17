'use client';

import { useUser } from '@/app/context/UserContext';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Loader2, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

function Header() {
    const router = useRouter();

    return (
        <div className="sticky top-0 w-full h-fit px-4 py-2 border-b-indigo-900 shadow-xl flex items-center justify-between backdrop-blur-lg">
            <div className="flex items-center gap-4">
                <SidebarTrigger className="cursor-pointer" />
                <Link href={'/'} className="text-2xl text-center">
                    Tasks Manager
                </Link>
            </div>
        </div>
    );
}

export default Header;
