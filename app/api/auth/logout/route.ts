import { NextRequest, NextResponse } from "next/server";

const NEST_SERVER = process.env.NEST_SERVER!;

export async function POST(req: NextRequest) {
    try {
        const nestRes = await fetch(`${NEST_SERVER}/auth/logout`, {
            method: 'POST',
            headers: {
                cookie: req.headers.get('cookie') || ''
            },
            credentials: 'include',
        });

        const data = await nestRes.json();

        const response = NextResponse.json(data, { status: nestRes.status });

        const setCookie = nestRes.headers.get('set-cookie')
        if (setCookie) {
            response.headers.set('set-cookie', setCookie)
        }

        return response;

    } catch (error) {
        console.error("Logout Error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }

}