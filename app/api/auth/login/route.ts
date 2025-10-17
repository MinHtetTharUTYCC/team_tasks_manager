import { NextRequest, NextResponse } from "next/server";

const NEST_SERVER = process.env.NEST_SERVER!;

export async function POST(req: NextRequest) {

    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ error: "Email and Password required" }, { status: 400 })
        }

        const nestRes = await fetch(`${NEST_SERVER}/auth/login`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await nestRes.json();

        const response = NextResponse.json(data, { status: nestRes.status });

        const setCookie = nestRes.headers.get('set-cookie')
        if (setCookie) {
            response.headers.set('set-cookie', setCookie)
        }

        return response;

    } catch (error) {
        console.error("Login Error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });

    }

}