import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

if (token && host) {
  // Opted out until the banner is accepted, so no cookies are set on first visit.
  const consent =
    typeof window === "undefined"
      ? null
      : window.localStorage.getItem("ph-consent");

  posthog.init(token, {
    api_host: host,
    defaults: "2026-08-30",
    // Newer defaults only capture on history change; this is a single-page site.
    capture_pageview: true,
    capture_exceptions: true,
    opt_out_capturing_by_default: consent !== "granted",
    // No feature flags on this site; this also stops a pre-consent /flags request.
    advanced_disable_flags: true,
    session_recording: { maskAllInputs: true },
    debug: process.env.NODE_ENV === "development",
  });
} else if (process.env.NODE_ENV === "development") {
  const missingVariable = token
    ? "NEXT_PUBLIC_POSTHOG_HOST"
    : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";

  console.error(
    `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
  );
}
