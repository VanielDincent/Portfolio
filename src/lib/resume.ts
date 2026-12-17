import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";

/** True when a file exists in /public (checked at build time). */
export function publicFileExists(publicPath: string) {
  return existsSync(path.join(process.cwd(), "public", publicPath));
}

/** True when the résumé PDF has been added to /public. */
export function hasResumePdf() {
  return publicFileExists(profile.resumePdf);
}

/** True when a headshot has been added to /public. */
export function hasPhoto() {
  return publicFileExists(profile.photo);
}
