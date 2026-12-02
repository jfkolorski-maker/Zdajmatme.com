import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { consentModeOf, consentOf, parseConsent } from "../src/lib/consent.ts";

describe("cookie consent", () => {
  it("nothing stored → ask", () => {
    assert.equal(parseConsent(null), null);
    assert.equal(parseConsent(""), null);
    assert.equal(parseConsent("{broken"), null);
    assert.equal(parseConsent(JSON.stringify({ v: 99, analytics: true, marketing: true })), null);
  });
  it("old granted/denied strings still work", () => {
    assert.deepEqual(parseConsent("granted")?.marketing, true);
    assert.deepEqual(parseConsent("denied")?.analytics, false);
  });
  it("granular choice round-trips", () => {
    const c = consentOf(true, false, new Date("2026-12-02T10:00:00Z"));
    assert.deepEqual(parseConsent(JSON.stringify(c)), c);
  });
  it("maps to Consent Mode v2", () => {
    assert.deepEqual(consentModeOf({ analytics: true, marketing: false }), {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  });
});
