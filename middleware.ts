import { NextRequest, NextResponse } from "next/server";

const PUBLIC_ROUTES = ['/login', '/register']

export function middleware(req: NextRequest) {

    const jwtToken = req.cookies.get('jwt')?.value;
    console.log("JWT", jwtToken)

    const { pathname } = req.nextUrl;

    //public routes
    if (PUBLIC_ROUTES.includes(pathname)) {
        return NextResponse.next()
    }

    //if no jwt and protected routes =>  redirect /login
    if (!jwtToken) {
        console.log("NOT TOKENEEEE")
        return NextResponse.redirect(new URL('/login', req.url))
    }

    return NextResponse.next();

    // try {
    //     jwt.verify(jwtToken, process.env.JWT_SECRET!)
    //     return NextResponse.next();
    // } catch {
    //     return NextResponse.redirect(new URL('/login', req.url))
    // }
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}