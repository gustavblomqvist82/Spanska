"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizeDisplayName, isInappropriateDisplayName, displayNameError } = require("../api/_lib/school-name");

test("accepts ordinary Swedish and international names", () => {
  for (const name of ["Stefan", "Fanny", "Anna-Lisa", "José", "Åsa", "Sofia", "Liam", "Noah"]) {
    assert.equal(displayNameError(name), null, name);
  }
});

test("normalizes whitespace without changing the displayed name unnecessarily", () => {
  assert.equal(normalizeDisplayName("  Anna   Lisa  "), "Anna Lisa");
  assert.equal(displayNameError("  Anna   Lisa  "), null);
});

test("blocks prohibited terms as whole words, not substrings", () => {
  for (const name of ["fan", "FAN!", "fuck", "f*ck", "shit", "bitch", "jävlar", "mierda", "coño", "cabrón"]) {
    assert.equal(isInappropriateDisplayName(name), true, name);
    assert.equal(displayNameError(name), "Välj ett annat namn.", name);
  }
});

test("does not block a name merely because it contains a prohibited substring", () => {
  assert.equal(isInappropriateDisplayName("Stefan"), false);
  assert.equal(isInappropriateDisplayName("Fanny"), false);
});

test("enforces the 1–20 character name limit", () => {
  assert.equal(displayNameError(""), "Namnet ska vara 1–20 tecken.");
  assert.equal(displayNameError("a".repeat(21)), "Namnet ska vara 1–20 tecken.");
});
