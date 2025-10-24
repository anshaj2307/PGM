import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Mock user data - in real app, this would be a database query
        const mockUsers = [
          {
            id: '1',
            email: 'owner@example.com',
            password: 'password123',
            name: 'John Doe',
            role: 'OWNER' as const,
          },
          {
            id: '2',
            email: 'tenant@example.com',
            password: 'password123',
            name: 'Jane Smith',
            role: 'TENANT' as const,
          },
        ];

        const user = mockUsers.find(
          (u) => u.email === credentials.email && u.password === credentials.password
        );

        if (user) {
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          };
        }

        return null;
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.sub!;
        session.user.role = token.role as 'OWNER' | 'TENANT';
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
};