import { getCurrentUser } from "@/lib/get-current-user";
import { NextRequest, NextResponse } from "next/server";

function getRoleHome(roles: string[]): string {
    switch (roles[0]) {
        case "PATIENT":
            return "/patient/home";

        case "PROFESSIONAL":
            return "/professional/home";

        case "ADMIN":
            return "/dashboard/general";

        default:
            return "/login";
    }
}

export async function proxy(request: NextRequest) {
    const user = await getCurrentUser();
    const pathname = request.nextUrl.pathname;

    const isAuthPage = [
        "/login",
        "/register",
        "/forgot-password",
    ].includes(pathname);

    const protectedRoutes = [
        "/dashboard",
        "/patient",
        "/professional",
    ];

    const isProtectedRoute = protectedRoutes.some(
        (route) =>
            pathname === route ||
            pathname.startsWith(`${route}/`)
    );

    // Usuário não autenticado tentando acessar rota protegida
    if (!user && isProtectedRoute) {
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }

    // Usuário autenticado tentando acessar página de autenticação
    if (user && isAuthPage) {
        return NextResponse.redirect(
            new URL(getRoleHome(user.roles), request.url)
        );
    }

    // Redirecionamento das rotas raiz
    const defaultRoutes: Record<string, string> = {
        "/patient": "/patient/home",
        "/professional": "/professional/home",
        "/dashboard": "/dashboard/general",
    };

    if (user && defaultRoutes[pathname]) {
        return NextResponse.redirect(
            new URL(defaultRoutes[pathname], request.url)
        );
    }

    // Verificação de permissões
    if (user && isProtectedRoute) {
        const hasAccess =
            (user.roles.includes("ADMIN") && pathname.startsWith("/dashboard")) ||
            (user.roles.includes("PATIENT") && pathname.startsWith("/patient")) ||
            (user.roles.includes("PROFESSIONAL") && pathname.startsWith("/professional"));

        if (!hasAccess) {
            return NextResponse.redirect(
                new URL(getRoleHome(user.roles), request.url)
            );
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/patient/:path*",
        "/professional/:path*",
        "/login",
        "/register",
        "/forgot-password",
    ],
};