"use strict";

const BAD_NAME_PATTERN = /(?:^|[^\\p{L}\\p{N}])(?:fuck|f[u*]ck|fucking|shit|shithead|bitch|asshole|bastard|fan|jävlar|helvete|hora|fitta|kuk|knulla|hata|puta|mierda|joder|cabr[oó]n|cabron|coño)(?=$|[^\\p{L}\\p{N}])/iu;

function normalizeDisplayName(value) {
  return String(value ?? "").normalize("NFC").trim().replace(/\\s+/gu, " ");
}

function isInappropriateDisplayName(value) {
  return BAD_NAME_PATTERN.test(normalizeDisplayName(value));
}

function displayNameError(value) {
  const name = normalizeDisplayName(value);
  if (name.length < 1 || name.length > 20) return "Namnet ska vara 1–20 tecken.";
  if (isInappropriateDisplayName(name)) return "Välj ett annat namn.";
  return null;
}

module.exports = { normalizeDisplayName, isInappropriateDisplayName, displayNameError };
