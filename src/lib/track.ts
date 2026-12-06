import { track as vercelTrack } from "@vercel/analytics";

type Params = Record<string, string | number | boolean>;

// Single place the site reports events from, so the analytics tool can be
// swapped without touching components. Cookieless on purpose: the privacy
// page promises no cookies and no Google Analytics.
export function track(event: string, params: Params = {}) {
  try {
    vercelTrack(event, params);
  } catch {
    // Analytics must never break the page.
  }
}
