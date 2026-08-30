import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'
// Using the @/ alias instead of a relative path — matches every other
// import in this codebase, and sidesteps exactly the ../  vs ./ mistake
// that was here before. Relative paths are fragile; the alias always
// resolves the same way regardless of how deep a file sits.

export async function middleware(request: NextRequest) {
    return await updateSession(request)
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}