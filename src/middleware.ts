// middleware.ts
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import { NextResponse } from 'next/server';

const { auth } = NextAuth(authConfig);

// Funcție ajutătoare pentru a verifica dacă e o cerere pentru fișier static
function isStaticAsset(pathname: string) {
  // Verifică pentru fișiere statice populare
  return (
    pathname.startsWith('/_next/') || // Fisiere Next.js build
    pathname.endsWith('.css') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('.ico') ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.jpg') ||
    pathname.endsWith('.svg')
  );
}

export default auth(async (req) => {
  const pathname = req.nextUrl.pathname;
  
  // 1. SKIP (Sări peste) Cererile pentru resurse statice
  if (isStaticAsset(pathname)) {
      return NextResponse.next();
  }

  const response = NextResponse.next();
  const cartCookie = req.cookies.get('sessionCartId');

  if (!cartCookie) {
    const newCartId = crypto.randomUUID();
    console.log(`🟢 [Middleware] Client NOU - Generare Cookie: ${newCartId}`);
    
    response.cookies.set('sessionCartId', newCartId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7
    });
    console.log("--> CLIENT NOU"); 

  } else {
 
  }

  return response;
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};