import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { sourceOf } from "../src/lib/lead/source.ts";

describe("lead source", () => {
  it("recognises AI assistants by utm_source or referrer", () => {
    assert.equal(sourceOf({ utm_source: "chatgpt.com", referrer: "" }), "ai:chatgpt");
    assert.equal(sourceOf({ referrer: "https://www.perplexity.ai/search/abc" }), "ai:perplexity");
    assert.equal(sourceOf({ referrer: "https://gemini.google.com/" }), "ai:gemini");
    assert.equal(sourceOf({ referrer: "https://claude.ai/chat/1" }), "ai:claude");
  });
  it("a paid click wins over the referrer", () => assert.equal(sourceOf({ gclid: "x", referrer: "https://chatgpt.com/" }), "google_ads"));
  it("keeps the earlier values for everything else", () => {
    assert.equal(sourceOf({ fbclid: "x" }), "meta_ads");
    assert.equal(sourceOf({ utm_source: "newsletter" }), "utm:newsletter");
    assert.equal(sourceOf({ referrer: "https://www.google.com/" }), "website");
    assert.equal(sourceOf({ referrer: "https://notclaude.ai/" }), "website");
    assert.equal(sourceOf({ utm_source: "zła wartość", referrer: "bzdura" }), "utm:zła wartość");
    assert.equal(sourceOf(), "website");
  });
});
