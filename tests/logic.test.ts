import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { describe, it } from "node:test";
import { callbackSchema, detailsSchema, leadSchema, normalizePhone, validateCallback } from "../src/lib/lead/schema.ts";

const base = () => ({ submissionId: randomUUID(), placement: "home", pageUrl: "/" });

describe("phone numbers", () => {
  it("normalises Polish numbers in any common format", () => {
    for (const v of ["730170804", "730 170 804", "730-170-804", "+48 730 170 804", "0048730170804", "48730170804"]) assert.equal(normalizePhone(v), "+48730170804", v);
  });
  it("accepts international numbers", () => assert.equal(normalizePhone("+44 20 7946 0958"), "+442079460958"));
  it("rejects garbage, too short and leading-zero numbers", () => {
    for (const v of ["", "abc", "12345", "030170804", "730 170 80a"]) assert.equal(normalizePhone(v), null, v);
  });
});

describe("step 1: callback (level + phone)", () => {
  it("parent with level and phone is a valid lead", () => {
    const r = callbackSchema.safeParse({ ...base(), stage: "callback", level: "e8", phone: "730 170 804" });
    assert.equal(r.success, true);
    assert.equal(r.success && r.data.role, "parent");
  });
  it("requires a level", () => {
    const r = callbackSchema.safeParse({ ...base(), stage: "callback", phone: "730170804" });
    assert.equal(r.success, false);
  });
  it("a student must confirm being adult or having a guardian's consent", () => {
    const no = callbackSchema.safeParse({ ...base(), stage: "callback", level: "mr", phone: "730170804", role: "student" });
    assert.equal(no.success, false);
    const yes = callbackSchema.safeParse({ ...base(), stage: "callback", level: "mr", phone: "730170804", role: "student", adultOrGuardian: true });
    assert.equal(yes.success, true);
  });
  it("a filled honeypot fails validation", () => {
    const r = callbackSchema.safeParse({ ...base(), stage: "callback", level: "lo", phone: "730170804", hp_x7q: "bot" });
    assert.equal(r.success, false);
    assert.ok(!r.success && r.error.issues.some((i) => i.path[0] === "hp_x7q"));
  });
  it("submissionId must be a UUID (idempotency key)", () => {
    const r = callbackSchema.safeParse({ ...base(), submissionId: "1", stage: "callback", level: "lo", phone: "730170804" });
    assert.equal(r.success, false);
  });
  it("browser check uses the same rules", () => {
    assert.deepEqual(validateCallback({ level: "sp", phone: "730170804", role: "parent", adultOrGuardian: false }), {});
    const e = validateCallback({ level: "", phone: "12", role: "student", adultOrGuardian: false });
    assert.ok(e.level && e.phone && e.adultOrGuardian);
  });
});

describe("step 2: details (optional answers)", () => {
  it("all answers optional", () => {
    const r = detailsSchema.safeParse({ ...base(), stage: "details", level: "mp", phone: "730170804" });
    assert.equal(r.success, true);
    assert.deepEqual(r.success && r.data.times, []);
  });
  it("rejects unknown answer values and over-long messages", () => {
    assert.equal(detailsSchema.safeParse({ ...base(), stage: "details", level: "mp", phone: "730170804", goal: "x" }).success, false);
    assert.equal(detailsSchema.safeParse({ ...base(), stage: "details", level: "mp", phone: "730170804", message: "a".repeat(1001) }).success, false);
  });
  it("the union routes by stage", () => {
    const r = leadSchema.safeParse({ ...base(), stage: "details", level: "mp", phone: "730170804", goal: "exam", frequency: "2", times: ["evening"] });
    assert.equal(r.success && r.data.stage, "details");
  });
});
