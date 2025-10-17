import { LoggedInUser } from "@/types/types";
import { cookies } from "next/headers";

export async function getUser(): Promise<LoggedInUser | null> {
    const cookieStore = await cookies();
    const jwt = cookieStore.get('jwt')

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_URL}/api/auth/me`, {
            credentials: 'include',
            headers: {
                Cookie: `jwt=${jwt?.value}`
            }
        });

        if (!res.ok) return null;

        return res.json();

    } catch (error) {
        console.error("Cannot get user: ", error)
        return null;
    }
}