import { getCurrentUser } from "@/lib/get-current-user";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
    const token = await getCurrentUser();
    const pathname = request.nextUrl.pathname;

    const isDashboard = pathname.startsWith('/dashboard');

    const isAuthPage = [
        '/login',
        '/register',
        '/forgot-password'
    ].includes(pathname);

    if (!token && isDashboard) {
        return NextResponse.redirect(
            new URL('/login', request.url)
        );
    }

    if (token && isAuthPage) {
        return NextResponse.redirect(
            new URL('/dashboard/general', request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/login',
        '/register',
        '/forgot-password'
    ],
};