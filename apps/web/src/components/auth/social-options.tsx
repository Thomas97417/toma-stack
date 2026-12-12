import { GitHubLoginButton, GoogleLoginButton } from "./social-login-buttons";

export function SocialOptions() {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <GitHubLoginButton />
        <GoogleLoginButton />
      </div>
      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground before:flex-1 before:border-t before:border-border after:flex-1 after:border-t after:border-border">
        or continue with email
      </div>
    </>
  );
}
