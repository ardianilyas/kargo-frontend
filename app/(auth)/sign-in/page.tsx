import { Button } from "@/components/ui/button";
import GitHubSignInButton from "@/features/auth/components/github-sign-in-button";

export default function SignInPage() {
  return (
    <div>
      <h3 className="text-xl font-medium ">Back for another round?</h3>
      <p className="text-sm text-neutral-600">Your workspace is ready. Let&apos;s make this one count.</p>

      <div className="mt-4">
        <GitHubSignInButton />
      </div>
    </div>
  )
}
