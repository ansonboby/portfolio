export const COPY_EVENT = "copy-email";

/** Copies the address and announces it; falls back to mailto when the clipboard is blocked. */
export async function copyEmail(email: string) {
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    // Clipboard is blocked outside secure contexts and by some browsers.
    window.location.href = `mailto:${email}`;
    return false;
  }

  window.dispatchEvent(new CustomEvent(COPY_EVENT, { detail: "Email copied" }));
  return true;
}
