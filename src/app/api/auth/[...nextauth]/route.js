import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // 🔹 DEMO USER (Interview safe)
        if (
          credentials.email === "admin@test.com" &&
          credentials.password === "admin123"
        ) {
          return {
            id: 1,
            name: "Admin User",
            email: "admin@test.com",
          };
        }

        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  secret: "NEXTAUTH_SECRET",
});

export { handler as GET, handler as POST };
