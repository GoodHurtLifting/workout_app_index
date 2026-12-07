import assert from "node:assert/strict";
import test from "node:test";

await import("./helpers/commerce-server-hooks.mjs");
const { requireSameOrigin } = await import("../lib/developer-session.ts");

test("developer requests accept the configured public origin behind the hosting proxy", (t) => {
  const publicOrigin = "https://workoutappindex.com";
  const internalOrigin = "http://localhost:8080";
  const previousSiteUrl = process.env.WAI_SITE_URL;
  t.after(() => {
    if (previousSiteUrl === undefined) delete process.env.WAI_SITE_URL;
    else process.env.WAI_SITE_URL = previousSiteUrl;
  });
  process.env.WAI_SITE_URL = publicOrigin;

  const requestFrom = (origin, additionalHeaders = {}) => new Request(
    `${internalOrigin}/api/developer-submission`,
    { method: "POST", headers: { ...(origin ? { Origin: origin } : {}), ...additionalHeaders } },
  );

  assert.equal(requireSameOrigin(requestFrom(publicOrigin)).protocol, "https:");
  assert.equal(requireSameOrigin(requestFrom(internalOrigin)).protocol, "http:");
  assert.throws(() => requireSameOrigin(requestFrom()), /Invalid request origin/);
  assert.throws(() => requireSameOrigin(requestFrom("null")), /Invalid request origin/);
  assert.throws(() => requireSameOrigin(requestFrom("http://workoutappindex.com")), /Invalid request origin/);
  assert.throws(() => requireSameOrigin(requestFrom("https://other.invalid", {
    "X-Forwarded-Host": "other.invalid",
    "X-Forwarded-Proto": "https",
  })), /Invalid request origin/);

  delete process.env.WAI_SITE_URL;
  assert.equal(requireSameOrigin(requestFrom(internalOrigin)).origin, internalOrigin);
  assert.throws(() => requireSameOrigin(requestFrom(publicOrigin)), /Invalid request origin/);
});
