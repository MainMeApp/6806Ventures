"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

// Set only when real Cloudflare Turnstile keys are configured. Without a site
// key the widget (and server-side enforcement) stays off entirely.
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// Bot defenses that ride along with every public form:
// - a hidden "form_started_at" timestamp set when the form mounts, so the
//   server can drop submissions that arrive impossibly fast (see isSpam in
//   src/app/actions.ts). It is set in an effect so a missing/unparseable
//   value simply disables that check instead of breaking real users.
// - the Cloudflare Turnstile widget, when keys are configured. In implicit
//   rendering mode the widget adds its token to the form as
//   "cf-turnstile-response", which the server action verifies.
export function FormGuard() {
  const [startedAt, setStartedAt] = useState("");
  useEffect(() => {
    setStartedAt(String(Date.now()));
  }, []);

  return (
    <>
      <input type="hidden" name="form_started_at" value={startedAt} />
      {TURNSTILE_SITE_KEY ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" async defer />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" />
        </>
      ) : null}
    </>
  );
}
