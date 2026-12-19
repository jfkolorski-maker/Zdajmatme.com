import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isAfterHours, warsawHour } from "../src/lib/hours/hours.ts";

describe("phone hours (Europe/Warsaw)", () => {
  it("reads the hour in Warsaw, also across DST", () => {
    assert.equal(warsawHour(new Date("2026-12-19T14:30:00Z")), 15); // CET = UTC+1
    assert.equal(warsawHour(new Date("2027-05-05T07:00:00Z")), 9); // CEST = UTC+2
  });
  it("is after hours before 9:00 and from 20:00", () => {
    assert.equal(isAfterHours(new Date("2026-12-19T07:59:00Z"), 9, 20), true); // 8:59
    assert.equal(isAfterHours(new Date("2026-12-19T08:00:00Z"), 9, 20), false); // 9:00
    assert.equal(isAfterHours(new Date("2026-12-19T18:59:00Z"), 9, 20), false); // 19:59
    assert.equal(isAfterHours(new Date("2026-12-19T19:00:00Z"), 9, 20), true); // 20:00
    assert.equal(isAfterHours(new Date("2026-12-19T22:10:00Z"), 9, 20), true); // 23:10
  });
});
