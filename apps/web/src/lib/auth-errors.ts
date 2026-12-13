import { m } from "@/paraglide/messages.js";
import { getLocale } from "@/paraglide/runtime.js";

const messages = new Map<string, () => string>([
  ["INVALID_EMAIL", m.auth_email_invalid],
  ["INVALID_EMAIL_OR_PASSWORD", m.auth_invalid_credentials],
  ["INVALID_PASSWORD", m.auth_invalid_password],
  ["PASSWORD_TOO_SHORT", m.auth_password_min],
  ["PASSWORD_TOO_LONG", m.auth_password_too_long],
  ["USER_ALREADY_EXISTS", m.auth_email_in_use],
  ["USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL", m.auth_email_in_use],
  ["EMAIL_NOT_VERIFIED", m.auth_verify_to_sign_in],
  ["INVALID_TOKEN", m.auth_invalid_token],
  ["TOKEN_EXPIRED", m.auth_invalid_token],
  ["SESSION_EXPIRED", m.auth_session_expired],
  ["SESSION_NOT_FRESH", m.auth_session_expired],
]);

export function authError(error: {
  code?: string;
  message?: string;
  status?: number;
  statusText?: string;
}) {
  const detail = error.message || error.statusText;
  if (getLocale() === "en" && detail) return detail;
  if (error.status === 429) return m.auth_rate_limited();
  return messages.get(error.code ?? "")?.() ?? m.please_try_again();
}
