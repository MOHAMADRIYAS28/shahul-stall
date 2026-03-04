type ErrorLike = {
  message?: string;
  status?: number;
  code?: string;
} | null | undefined;

const RATE_LIMIT_PATTERN = /(rate limit|too many requests|429|over_email_send_rate_limit)/i;

const toText = (value: unknown) => (typeof value === "string" ? value : "");

export const isRateLimitError = (error: ErrorLike) => {
  if (!error) return false;

  if (error.status === 429) return true;

  const message = toText(error.message);
  const code = toText(error.code);
  return RATE_LIMIT_PATTERN.test(message) || RATE_LIMIT_PATTERN.test(code);
};

export const extractRetryAfterMs = (error: ErrorLike, fallbackMs = 60_000) => {
  const message = toText(error?.message).toLowerCase();
  const match = message.match(/(\d+)\s*(second|seconds|sec|s|minute|minutes|min)/i);

  if (!match) return fallbackMs;

  const value = Number(match[1]);
  if (!Number.isFinite(value) || value <= 0) return fallbackMs;

  const unit = match[2];
  if (unit.startsWith("min")) return value * 60_000;
  return value * 1_000;
};

export const formatRetryMessage = (actionLabel: string) =>
  `Too many requests. Please wait a minute and try ${actionLabel} again.`;
