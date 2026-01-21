/* Client-side PostHog helpers */
export async function initPostHog() {
  if (typeof window === "undefined") return;
  try {
    const posthog = await import("posthog-js");
    const apiKey = process.env.NEXT_PUBLIC_POSTHOG_API_KEY;
    const apiHost =
      process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com";
    if (!apiKey) return;
    // avoid re-initializing
    const win: any = window;
    if (win.posthog && win.posthog.__initialized) return;
    posthog.default.init(apiKey, { api_host: apiHost });
    win.posthog = posthog.default;
    win.posthog.__initialized = true;
  } catch (e) {
    // swallow import/init errors in dev/build environments
    // console.warn("PostHog init failed", e);
  }
}

export function capture(event: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const win: any = window;
  if (!win.posthog) return;
  try {
    win.posthog.capture(event, properties);
  } catch (e) {
    // ignore
  }
}

export function identify(id: string, props?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const win: any = window;
  if (!win.posthog) return;
  try {
    win.posthog.identify(id, props);
  } catch (e) {
    // ignore
  }
}
