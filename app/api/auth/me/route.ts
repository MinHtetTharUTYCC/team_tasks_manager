import { NextRequest, NextResponse } from "next/server";

const NEST_SERVER = process.env.NEST_SERVER!;

export async function GET(req: NextRequest) {
    try {
        const cookieHeader = req.headers.get('cookie')
        const nestRes = await fetch(`${NEST_SERVER}/auth/me`, {
            method: 'GET',
            headers: {
                Cookie: cookieHeader ?? ''
            },
            credentials: 'include',
        });

        const data = await nestRes.json()
        return NextResponse.json(data, { status: nestRes.status });

    } catch (error) {
        console.error("Error verifying token:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }

}