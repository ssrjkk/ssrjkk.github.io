import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { DEFAULT_URL } from "./smoke-prod.mjs";

const data = JSON.parse(readFileSync(new URL("../projects.json", import.meta.url), "utf8"));
const expected = createHash("sha256").update(JSON.stringify(data)).digest("hex");
const response = await fetch(DEFAULT_URL, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15000) });
assert.equal(response.status, 200, "Catalogue endpoint unavailable");
const { catalogueSha256 } = await response.json();
assert.equal(catalogueSha256, expected, "The deployed catalogue differs or predates release verification");
console.log(`Verified ${data.projects.length} project cards (${expected})`);
