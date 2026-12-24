import { authClient } from "@/shared/lib/auth-client"

export const authService = {
  signInWithGitHub: async () => {
    return authClient.signIn.social({
      provider: "github",
      callbackURL: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
      errorCallbackURL: `${process.env.NEXT_PUBLIC_APP_URL}/sign-in`,
    });
  },

  signOut: async () => {
    return authClient.signOut();
  }
}
