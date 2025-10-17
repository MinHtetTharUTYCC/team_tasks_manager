import { NextRequest, NextResponse } from "next/server";

const NEST_SERVER = process.env.NEST_SERVER!;


// NO_LONGER_USE

// export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
//     const { id } = await params;
//     console.log("PJ ID:", id)
//     try {
//         const cookieHeader = req.headers.get('cookie');
//         const nestRes = await fetch(`${NEST_SERVER}/projects/${id}`, {
//             headers: {
//                 Cookie: cookieHeader ?? ''
//             },
//         });

//         if (!nestRes.ok) {
//             return NextResponse.json({ error: 'Failed to get project' }, { status: nestRes.status });
//         }

//         const data = await nestRes.json()
//         return NextResponse.json(data, { status: nestRes.status });

//     } catch (error) {
//         console.error(error);
//         return NextResponse.json({ error: 'Server error' }, { status: 500 });
//     }

// }