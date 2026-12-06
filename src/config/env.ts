import { z } from "zod";

/** SignalR hub used by the chat when `VITE_SIGNALR_HUB_URL` is unset or invalid. */
export const DEFAULT_SIGNALR_HUB_URL = "https://web.makeboldspark.com/chatHub";

const signalRHubUrlSchema = z
  .string()
  .trim()
  .url()
  .refine((value) => /^(https|wss?):\/\//i.test(value) || /^http:\/\/localhost[:/]/i.test(value), {
    message: "must use https/wss, or http on localhost",
  });

/** Validated runtime configuration derived from Vite environment variables. */
export interface AppEnv {
  /** Absolute URL of the SignalR chat hub. */
  signalRHubUrl: string;
}

/**
 * Validates raw Vite environment variables and returns safe values.
 * An unset variable uses its default; an invalid one is reported and replaced by
 * its default, so a misconfigured deployment degrades instead of crashing.
 * @param raw - Environment values, normally `import.meta.env`.
 * @param onInvalid - Called with the variable name and reason when a value is rejected.
 * @returns The validated configuration.
 */
export const parseEnv = (
  raw: Record<string, unknown>,
  onInvalid: (name: string, reason: string) => void = (name, reason) =>
    console.error(`Invalid ${name}: ${reason}`)
): AppEnv => {
  const hubUrl = raw.VITE_SIGNALR_HUB_URL;
  if (hubUrl === undefined || hubUrl === "") {
    return { signalRHubUrl: DEFAULT_SIGNALR_HUB_URL };
  }

  const result = signalRHubUrlSchema.safeParse(hubUrl);
  if (!result.success) {
    onInvalid("VITE_SIGNALR_HUB_URL", result.error.issues[0]?.message ?? "invalid value");
    return { signalRHubUrl: DEFAULT_SIGNALR_HUB_URL };
  }
  return { signalRHubUrl: result.data };
};

/** Application environment, validated once when the module first loads. */
export const env: AppEnv = parseEnv(import.meta.env);
