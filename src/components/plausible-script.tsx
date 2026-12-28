const PLAUSIBLE_PRODUCTION = typeof import.meta !== "undefined" && import.meta.env.PROD;

export function PlausibleScript() {
  if (!PLAUSIBLE_PRODUCTION) return null;

  return (
    <>
      <script
        async
        defer
        src="/stats/js/script.js"
        data-api="/stats/api/event"
        data-domain="base64.troypoulter.com"
      />
      <script async src="https://plausible.io/js/embed.host.js" />
      <script
        defer
        data-domain="base64.troypoulter.com"
        src="https://plausible.io/js/script.outbound-links.js"
      />
    </>
  );
}
