import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const PACKAGE_FILES = ["submission.json", "pet.json", "spritesheet.webp"];
const REVISION_PATTERN = /^[a-f0-9]{12}$/;
const SHA256_PATTERN = /^[a-f0-9]{64}$/i;

export function isPetRevision(value) {
  return typeof value === "string" && REVISION_PATTERN.test(value);
}

export function computePetPackageRevision(petDir, fallbackSubmission = null) {
  if (
    typeof petDir === "string" &&
    PACKAGE_FILES.every((file) => existsSync(join(petDir, file)))
  ) {
    const hash = createHash("sha256");
    for (const file of PACKAGE_FILES) {
      const content = readFileSync(join(petDir, file));
      hash.update(`${file}\0${content.byteLength}\0`);
      hash.update(content);
      hash.update("\0");
    }
    return hash.digest("hex").slice(0, 12);
  }

  const legacy = fallbackSubmission?.spritesheet_sha256;
  if (typeof legacy === "string" && SHA256_PATTERN.test(legacy)) {
    return legacy.slice(0, 12).toLowerCase();
  }
  return "";
}

export function withPreviewVersion(path, version) {
  if (
    !version ||
    typeof path !== "string" ||
    !(
      path.startsWith("/assets/previews/") ||
      /^https:\/\/codexpet\.top\/assets\/previews\//.test(path)
    )
  ) {
    return path;
  }
  if (/[?&]v=/.test(path)) return path;
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}v=${version}`;
}
