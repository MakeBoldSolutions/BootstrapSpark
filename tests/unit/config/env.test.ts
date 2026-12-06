import { describe, it, expect, vi } from "vitest";
import { DEFAULT_SIGNALR_HUB_URL, parseEnv } from "../../../src/config/env";

describe("parseEnv", () => {
  it("uses the default hub URL when the variable is unset or empty", () => {
    const onInvalid = vi.fn();
    expect(parseEnv({}, onInvalid).signalRHubUrl).toBe(DEFAULT_SIGNALR_HUB_URL);
    expect(parseEnv({ VITE_SIGNALR_HUB_URL: "" }, onInvalid).signalRHubUrl).toBe(
      DEFAULT_SIGNALR_HUB_URL
    );
    expect(onInvalid).not.toHaveBeenCalled();
  });

  it.each([
    "https://example.com/chatHub",
    "wss://example.com/hub",
    "http://localhost:5000/chatHub",
  ])("accepts %s", (url) => {
    const onInvalid = vi.fn();
    expect(parseEnv({ VITE_SIGNALR_HUB_URL: url }, onInvalid).signalRHubUrl).toBe(url);
    expect(onInvalid).not.toHaveBeenCalled();
  });

  it.each(["not a url", "http://example.com/chatHub", "javascript:alert(1)", 42])(
    "rejects %s and falls back to the default",
    (value) => {
      const onInvalid = vi.fn();
      expect(parseEnv({ VITE_SIGNALR_HUB_URL: value }, onInvalid).signalRHubUrl).toBe(
        DEFAULT_SIGNALR_HUB_URL
      );
      expect(onInvalid).toHaveBeenCalledWith("VITE_SIGNALR_HUB_URL", expect.any(String));
    }
  );
});
