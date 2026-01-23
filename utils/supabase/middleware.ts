import { createServerClient, type CookieOptions } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
    let response = NextResponse.next({
        request: {
            headers: request.headers,
        },
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => {
                        request.cookies.set(name, value)
                    })
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    })
                    cookiesToSet.forEach(({ name, value, options }) =>
                        response.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (request.nextUrl.pathname.startsWith("/admin")) {
        // Determine if accessing a protected route
        // Protected: /admin/dashboard, /admin/change-password
        // Public: /admin/login, /admin/forgot-password

        const isProtectedRoute =
            request.nextUrl.pathname.startsWith("/admin/dashboard") ||
            request.nextUrl.pathname.startsWith("/admin/change-password")

        const isPublicAuthRoute =
            request.nextUrl.pathname === "/admin/login" ||
            request.nextUrl.pathname === "/admin/forgot-password"

        if (isProtectedRoute && !user) {
            return NextResponse.redirect(new URL("/admin/login", request.url))
        }

        if (isPublicAuthRoute && user) {
            return NextResponse.redirect(new URL("/admin/dashboard", request.url))
        }
    }

    return response
}
