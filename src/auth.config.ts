import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/sign-in',
    error: '/sign-in',
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
  },
  providers: [], // Lăsăm gol aici, providerii cu logică complexă merg în auth.ts
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
          const protectedPaths = [/\/shipping-address/, 
            /\/payment-method/,
            /\/place-order/,
            /\/profile/,
            /\/order/,
            /\/user/,
            /\/admin/,
          ];
          
       return true; 
    },
    // Putem defini structura JWT basic aici
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.role = user.role;
      }
      if (trigger === "update" && session?.user?.name) {
        token.name = session.user.name;
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session.user && token) {
        session.user.id = token.sub || token.id;
        session.user.role = token.role;
      }
      return session;
    }
  }
} satisfies NextAuthConfig;