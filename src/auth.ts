// auth.ts
import NextAuth from 'next-auth';
import { authConfig } from './auth.config'; // <-- Importăm configurarea comună
import Credentials from 'next-auth/providers/credentials';
import { prisma } from '@/lib/db';
import { compareSync } from 'bcrypt-ts-edge';
import { cookies } from 'next/headers';

// --- DEFINIȚII DE TIPURI ---
// Extindem tipurile NextAuth pentru a include 'role' și 'id'
declare module 'next-auth' {
  interface User {
    role: string;
  }
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
      image?: string | null;
    };
  }
}




// --- CONFIGURAREA PRINCIPALĂ ---
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig, // Preluăm setările de bază (pages, session strategy) din config
  
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      
      authorize: async (credentials) => {
        // 1. Validare input
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          // 2. Caută user în baza de date (Prisma merge aici!)
          const user = await prisma.user.findUnique({
            where: {
              email: credentials.email as string,
            },
          });

          // 3. Verifică existența și parola
          if (!user?.password) {
            return null;
          }

          const isPasswordValid = compareSync(
            credentials.password as string,
            user.password
          );

          if (!isPasswordValid) {
            return null;
          }

          // 4. Returnează obiectul User
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
            role: user.role,
          };
        } catch (error) {
          console.error('Authorization error:', error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    // Păstrăm callback-urile din auth.config, dar suprascriem JWT-ul
    // pentru a adăuga logica de actualizare cu Prisma
    ...authConfig.callbacks,

    async jwt({ token, user, trigger, session }: any) {
  if (user) {
    // Assign user properties to the token
    token.id = user.id;
    token.role = user.role;

    if (trigger === 'signIn' || trigger === 'signUp') {
      const cookiesObject = await cookies();
      const sessionCartId = cookiesObject.get('sessionCartId')?.value;

      if (sessionCartId) {
        const sessionCart = await prisma.cart.findFirst({
          where: { sessionCartId },
        });

        if (sessionCart) {
          // Overwrite any existing user cart
          await prisma.cart.deleteMany({
            where: { userId: user.id },
          });

          // Assign the guest cart to the logged-in user
          await prisma.cart.update({
            where: { id: sessionCart.id },
            data: { userId: user.id },
          });
        }
      }
    }
  }

  return token;
},
    
    // Callback-ul de sesiune îl preluăm automat din authConfig 
    // sau îl putem redefini explicit dacă e nevoie, dar cel din config e suficient.
  },
  
  debug: process.env.NODE_ENV === 'development',
});