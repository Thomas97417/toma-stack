import { PageMessage } from "./page-message";

export default function NotFound() {
  return (
    <PageMessage
      label="404"
      title="Page not found"
      description="This page may have moved, or the link may be incorrect."
    />
  );
}
