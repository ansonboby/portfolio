"use client";

import posthog from "posthog-js";
import type { ComponentPropsWithoutRef, MouseEvent } from "react";

type TrackedLinkProps = ComponentPropsWithoutRef<"a"> & {
  analyticsEvent:
    | "contact_email_opened"
    | "outbound_link_followed"
    | "resume_downloaded";
  properties: Record<string, string>;
};

export default function TrackedLink({
  analyticsEvent,
  properties,
  onClick,
  ...props
}: TrackedLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (
      process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim() &&
      process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim()
    ) {
      posthog.capture(analyticsEvent, properties);
    }
  }

  return <a {...props} onClick={handleClick} />;
}
