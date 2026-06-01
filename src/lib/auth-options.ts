import { hasEnv } from "@/lib/env";

export const samlProduct = process.env.AUTH_SAML_PRODUCT || "brand-oracle";

export const authAvailability = {
  microsoft: hasEnv(
    process.env.AUTH_MICROSOFT_ENTRA_ID_ID,
    process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET,
    process.env.AUTH_MICROSOFT_ENTRA_ID_TENANT_ID,
  ),
  google: hasEnv(
    process.env.AUTH_GOOGLE_ID,
    process.env.AUTH_GOOGLE_SECRET,
  ),
  saml: hasEnv(
    process.env.AUTH_SAML_ID,
    process.env.AUTH_SAML_SECRET,
    process.env.AUTH_SAML_ISSUER,
  ),
  resend: hasEnv(process.env.AUTH_RESEND_KEY, process.env.EMAIL_FROM),
  supabaseAdapter: hasEnv(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
  ),
};
