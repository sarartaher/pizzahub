import { createAuthClient } from "better-auth/react";
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || process.env.NEXT_PUBLIC_SERVER_URL || "https://pizzahub-backend-cyan.vercel.app",
});
export const { signIn, signUp, signOut, useSession } = authClient;
