import { test } from "node:test";
import assert from "node:assert/strict";
import { timeLeft } from "../src/time-left.js";

test("one day or more gives days and hours", () => {
  assert.equal(timeLeft(90061, 0), "1d 1h");
  assert.equal(timeLeft(86400, 0), "1d 0h");
  assert.equal(timeLeft(172830, 0), "2d 0h");
});

test("one hour or more gives hours and minutes", () => {
  assert.equal(timeLeft(3600, 0), "1h 0m");
  assert.equal(timeLeft(3661, 0), "1h 1m");
  assert.equal(timeLeft(86399, 0), "23h 59m");
});

test("less than an hour gives minutes", () => {
  assert.equal(timeLeft(150, 0), "2m");
  assert.equal(timeLeft(60, 0), "1m");
});

test("less than a minute gives <1m", () => {
  assert.equal(timeLeft(5, 5), "<1m");
  assert.equal(timeLeft(50, 0), "<1m");
  assert.equal(timeLeft(0, 0), "<1m");
});

test("past the deadline gives expired", () => {
  assert.equal(timeLeft(100, 101), "expired");
  assert.equal(timeLeft(0, 1), "expired");
});

test("supports bigint arguments", () => {
  assert.equal(timeLeft(90061n, 0n), "1d 1h");
  assert.equal(timeLeft(3600n, 0), "1h 0m");
});

test("throws RangeError for negative or non-integer arguments", () => {
  for (const bad of [-1, 1.5, NaN, Infinity, -Infinity, "100", null, undefined, {}]) {
    assert.throws(() => timeLeft(bad, 100), RangeError);
    assert.throws(() => timeLeft(100, bad), RangeError);
  }
  assert.throws(() => timeLeft(-1n, 100), RangeError);
  assert.throws(() => timeLeft(100, -1n), RangeError);
});