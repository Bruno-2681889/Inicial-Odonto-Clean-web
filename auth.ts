import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { readDb } from "@/lib/local-db";
import { verifyPassword } from "@/lib/password";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt"
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "E-mail", type: "email" },
        password: { label: "Senha", type: "password" }
      },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "").toLowerCase();
        const password = String(credentials?.password ?? "");

        if (!email || !password) {
          return null;
        }

        const db = await readDb();
        const user = db.users.find((item) => item.email === email && item.active);

        if (!user) {
          return null;
        }

        const valid = await verifyPassword(password, user.passwordHash);

        if (!valid) {
          return null;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          clinicId: user.clinicId,
          role: user.role
        };
      }
    })
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.clinicId = "clinicId" in user ? user.clinicId : undefined;
        token.role = "role" in user ? user.role : undefined;
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.sub);
        session.user.clinicId = String(token.clinicId);
        session.user.role = String(token.role);
      }

      return session;
    }
  },
  pages: {
    signIn: "/login"
  }
});
