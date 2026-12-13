import { m } from "@/paraglide/messages.js";
import { PageMessage } from "./page-message";

export default function NotFound() {
  return (
    <PageMessage
      label="404"
      title={m.not_found_title()}
      description={m.not_found_description()}
    />
  );
}
