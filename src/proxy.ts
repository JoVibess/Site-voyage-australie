import { NextResponse, type NextRequest } from 'next/server'
import { isLocale, localeCookie, preferredLocale } from './i18n/shared'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (isLocale(pathname.split('/')[1])) return NextResponse.next()
  const locale = preferredLocale(request.headers.get('accept-language'), request.cookies.get(localeCookie)?.value)
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  const response = NextResponse.redirect(url)
  response.headers.set('Vary', 'Accept-Language, Cookie')
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}

export const config = {
  matcher: ['/((?!api(?:/|$)|admin(?:/|$)|_next(?:/|$)|media(?:/|$)|.*\\..*).*)'],
}
