import { NextRequest, NextResponse } from "next/server";

const NEST_SERVER = process.env.NEST_SERVER!;

// NO-LONGER_USE

// export async function GET(req: NextRequest) {
//     try {
//         const cookieHeader = req.headers.get('cookie');
//         const nestRes = await fetch(`${NEST_SERVER}/tasks`, {
//             headers: {
//                 Cookie: cookieHeader ?? ''
//             },
//         });

//         if (!nestRes.ok) {
//             return NextResponse.json({ error: 'Failed to get tasks' }, { status: nestRes.status });
//         }

//         const data = await nestRes.json()
//         return NextResponse.json(data, { status: nestRes.status });

//     } catch (error) {
//         console.error(error);
//         return NextResponse.json({ error: 'Server error' }, { status: 500 });
//     }

// }