import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({ request })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        {
            cookies: {
                getAll: () => request.cookies.getAll(),
                setAll: (cookiesToSet) => {
                    cookiesToSet.forEach(({ name, value }) =>
                        request.cookies.set(name, value)
                    )
                    supabaseResponse = NextResponse.next({ request })
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    // Refreshes the session if expired — required for Server Components.
    // Runs for API routes too (matcher doesn't exclude /api), which is
    // correct: it keeps their session cookies fresh the same way page
    // requests get refreshed.
    const {
        data: { user },
    } = await supabase.auth.getUser()

    // Route protection: redirect unauthenticated users away from private
    // routes — but NOT /api routes. Every API route already does its own
    // auth.getUser() check and returns a clean { error: ... } JSON 401.
    // Without excluding /api here, an unauthenticated fetch() call would
    // get redirected to an HTML /login page instead of that JSON response
    // — silently breaking any frontend code that expects JSON back.
    if (
        !user &&
        !request.nextUrl.pathname.startsWith('/login') &&
        !request.nextUrl.pathname.startsWith('/signup') &&
        !request.nextUrl.pathname.startsWith('/auth') &&
        !request.nextUrl.pathname.startsWith('/api')
    ) {
        const url = request.nextUrl.clone()
        url.pathname = '/login'
        return NextResponse.redirect(url)
    }

    return supabaseResponse
}