import { m } from "@/paraglide/messages.js";
import { useFeatures } from "@/hooks/use-features";
import { GitHubLoginButton, GoogleLoginButton } from "./social-login-buttons";

export function SocialOptions() {
  const { googleAuth, githubAuth } = useFeatures();
  if (!googleAuth && !githubAuth) return null;

  return (
    <>
      <div className="grid auto-cols-fr grid-flow-col gap-3">
        {githubAuth && <GitHubLoginButton />}
        {googleAuth && <GoogleLoginButton />}
      </div>
      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground before:flex-1 before:border-t before:border-border after:flex-1 after:border-t after:border-border">
        {m.auth_continue_email()}
      </div>
    </>
  );
}
