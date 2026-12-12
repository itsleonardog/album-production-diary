import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import EmailProvider from "next-auth/providers/email";

import { prisma } from "@/lib/prisma";

const DEV_DELIVERY_NOTICE =
  "[DEV] Email delivery is stubbed. Configure real email in T9.";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  // Magic links require persisted sessions, so the database strategy is needed.
  session: { strategy: "database" },
  pages: {
    signIn: "/signin",
    verifyRequest: "/signin/check-email",
  },
  providers: [
    EmailProvider({
      // Placeholders: the Nodemailer factory requires `server`/`from` at
      // construction time. They are never used because `sendVerificationRequest`
      // below overrides the built-in transport, so no SMTP connection is opened.
      server: "smtp://placeholder:25",
      from: "placeholder@example.com",
      sendVerificationRequest: async ({ identifier, url }) => {
        const lines = [
          "",
          "=".repeat(72),
          "  MAGIC LINK (DEVELOPMENT)",
          "=".repeat(72),
          `  To:      ${identifier}`,
          `  URL:     ${url}`,
          "",
          `  ${DEV_DELIVERY_NOTICE}`,
          "=".repeat(72),
          "",
        ];

        console.log(lines.join("\n"));

        // Nothing is sent: delivery is stubbed during development.
      },
    }),
  ],
});
