import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";
import { db } from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
    Resend({
      from: "cvhazırla <noreply@cvhazirla.app>",
    }),
  ],
  session: {
    strategy: "database",
    maxAge: 30 * 24 * 60 * 60,
    updateAge: 24 * 60 * 60,
  },
  cookies: {
    sessionToken: {
      name: process.env.NODE_ENV === "production"
        ? `__Secure-next-auth.session-token`
        : `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
  },
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (session.user as any).role = (user as any).role ?? "USER";
      }
      return session;
    },
    async signIn({ user }) {
      if (user.email) {
        const dbUser = await db.user.findUnique({
          where: { email: user.email },
          select: { status: true },
        });
        if (dbUser?.status === "SUSPENDED" || dbUser?.status === "DELETED") {
          return false;
        }
      }
      return true;
    },
  },
  events: {
    async signIn({ user, isNewUser }) {
      if (!user.id) return;
      await db.auditLog.create({
        data: {
          userId: user.id,
          action: isNewUser ? "USER_REGISTERED" : "USER_LOGIN",
          entity: "User",
          entityId: user.id,
        },
      });

      if (isNewUser && user.email === process.env.ADMIN_EMAIL) {
        await db.user.update({
          where: { id: user.id },
          data: { role: "ADMIN" },
        });
      }
    },
    async signOut(message) {
      const userId = "token" in message
        ? undefined
        : (message.session as { userId?: string } | null)?.userId;

      await db.auditLog.create({
        data: {
          userId,
          action: "USER_LOGOUT",
          entity: "Session",
        },
      });
    },
  },
  pages: {
    signIn: "/giris",
    error: "/giris",
    verifyRequest: "/giris/dogrula",
  },
});

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "USER" | "ADMIN";
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}
