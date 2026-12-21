"use client"

import { useState } from "react";
import { toast } from "sonner";
import { authService } from "../services/auth.service";
import { Button } from "@/components/ui/button";
import { GithubLight } from "@/components/ui/svgs/githubLight";

export default function GitHubSignInButton() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    setIsLoading(true);

    try {
      const { error } = await authService.signInWithGitHub();

      if (error) {
        toast.error(error.message);
        setIsLoading(false);
      }
    } catch {
      toast.error("Unable to sign in with GitHub");
      setIsLoading(false);
    }
  };

  return (
    <Button
      type="button"
      className="w-full"
      variant="secondary"
      onClick={handleSignIn}
      disabled={isLoading}
      >
      <GithubLight />
      {isLoading ? "Signing in..." : "Sign In with GitHub"}
    </Button>
  );
}
