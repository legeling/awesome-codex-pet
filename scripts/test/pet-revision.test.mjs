import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  computePetPackageRevision,
  isPetRevision,
  withPreviewVersion,
} from "../lib/pet-revision.mjs";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));

test("computes a stable package revision even when submission.json omits spritesheet_sha256", () => {
  const nyanDir = join(repoRoot, "pets", "nyan-cat--taufikly");
  const submission = JSON.parse(
    readFileSync(join(nyanDir, "submission.json"), "utf8"),
  );
  assert.equal(submission.spritesheet_sha256, undefined);

  const revision = computePetPackageRevision(nyanDir, submission);
  assert.ok(isPetRevision(revision), `expected 12-hex revision, got ${revision}`);
  assert.equal(
    withPreviewVersion(
      "/assets/previews/nyan-cat--taufikly/webp/idle.webp",
      revision,
    ),
    `/assets/previews/nyan-cat--taufikly/webp/idle.webp?v=${revision}`,
  );
  assert.equal(
    withPreviewVersion(
      "https://codexpet.top/assets/previews/nyan-cat--taufikly/webp/idle.webp",
      revision,
    ),
    `https://codexpet.top/assets/previews/nyan-cat--taufikly/webp/idle.webp?v=${revision}`,
  );
});

test("changes revision whenever spritesheet.webp, pet.json, or submission.json changes", (t) => {
  const root = mkdtempSync(join(tmpdir(), "codex-pet-revision-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));

  const petDir = join(root, "sample--author");
  cpSync(join(repoRoot, "pets", "nyan-cat--taufikly"), petDir, {
    recursive: true,
  });

  const staleSha = "a".repeat(64);
  const submissionWithStaleSha = {
    ...JSON.parse(readFileSync(join(petDir, "submission.json"), "utf8")),
    spritesheet_sha256: staleSha,
  };
  writeFileSync(
    join(petDir, "submission.json"),
    `${JSON.stringify(submissionWithStaleSha, null, 2)}\n`,
  );

  const revInitial = computePetPackageRevision(petDir, submissionWithStaleSha);
  assert.ok(isPetRevision(revInitial));
  assert.notEqual(
    revInitial,
    staleSha.slice(0, 12),
    "must derive revision from live package files rather than stale submission.spritesheet_sha256",
  );

  // Mutate spritesheet.webp bytes
  const origSheet = readFileSync(join(petDir, "spritesheet.webp"));
  writeFileSync(
    join(petDir, "spritesheet.webp"),
    Buffer.concat([origSheet, Buffer.from([0x00])]),
  );
  const revAfterSprite = computePetPackageRevision(
    petDir,
    submissionWithStaleSha,
  );
  assert.notEqual(revAfterSprite, revInitial);

  // Mutate pet.json metadata
  const petJson = JSON.parse(readFileSync(join(petDir, "pet.json"), "utf8"));
  petJson.description = `${petJson.description} (v2.1)`;
  writeFileSync(join(petDir, "pet.json"), `${JSON.stringify(petJson, null, 2)}\n`);
  const revAfterPetJson = computePetPackageRevision(
    petDir,
    submissionWithStaleSha,
  );
  assert.notEqual(revAfterPetJson, revAfterSprite);

  // Mutate submission.json metadata
  const updatedSubmission = {
    ...submissionWithStaleSha,
    description: `${submissionWithStaleSha.description} (updated)`,
  };
  writeFileSync(
    join(petDir, "submission.json"),
    `${JSON.stringify(updatedSubmission, null, 2)}\n`,
  );
  const revAfterSubmission = computePetPackageRevision(
    petDir,
    updatedSubmission,
  );
  assert.notEqual(revAfterSubmission, revAfterPetJson);
});
