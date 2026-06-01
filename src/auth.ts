import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";
import BoxyHQSAML from "next-auth/providers/boxyhq-saml";
import Resend from "next-auth/providers/resend";
import { SupabaseAdapter } from "@auth/supabase-adapter";

import { authAvailability } from "@/lib/auth-options";

const providers = [];

if (authAvailability.microsoft) {
  providers.push(
    MicrosoftEntraID({
      clientId: process.env.AUTH_MICROSOFT_ENTRA_ID_ID!,
      clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET!,
      issuer: `https://login.microsoftonline.com/${process.env.AUTH_MICROSOFT_ENTRA_ID_TENANT_ID}/v2.0`,
    }),
  );
}

if (authAvailability.google) {
  providers.push(
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  );
}

if (authAvailability.saml) {
  providers.push(
    BoxyHQSAML({
      clientId: process.env.AUTH_SAML_ID!,
      clientSecret: process.env.AUTH_SAML_SECRET!,
      issuer: process.env.AUTH_SAML_ISSUER!,
    }),
  );
}

if (authAvailability.resend) {
  providers.push(
    Resend({
      apiKey: process.env.AUTH_RESEND_KEY!,
      from: process.env.EMAIL_FROM!,
    }),
  );
}

const adapter = authAvailability.supabaseAdapter
  ? SupabaseAdapter({
      url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
      secret: process.env.SUPABASE_SERVICE_ROLE_KEY!,
    })
  : undefined;

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter,
  trustHost: true,
  session: {
    strategy: adapter ? "database" : "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers,
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      if (nextUrl.pathname.startsWith("/dashboard")) {
        return !!auth;
      }

      return true;
    },
  },
});
