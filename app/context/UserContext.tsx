'use client';
import { LoggedInUser } from '@/types/types';
import { createContext, useContext, useState } from 'react';

type UserContextType = {
    user: LoggedInUser | null;
    setUser: React.Dispatch<React.SetStateAction<LoggedInUser | null>>;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({
    initUser,
    children,
}: {
    initUser: LoggedInUser | null;
    children: React.ReactNode;
}) {
    const [user, setUser] = useState<LoggedInUser | null>(initUser);
    return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
        if (!context) {
            throw new Error('useUser must be used within a UserProvider');
        }
    }
    return context;
}
