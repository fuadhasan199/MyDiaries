import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: { signIn: "/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const p = nextUrl.pathname;
      const loggedIn = !!auth?.user;
      const isAuthPage = p.startsWith("/login") || p.startsWith("/register");

      if (p.startsWith("/admin")) return auth?.user?.role === "admin";
      if (isAuthPage) {
        return loggedIn ? Response.redirect(new URL("/dashboard", nextUrl)) : true;
      }
      if (p === "/") return true;
      return loggedIn;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = token.id as string;
      session.user.role = token.role as "user" | "admin";
      return session;
    },
  },
} satisfies NextAuthConfig;