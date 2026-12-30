// The latest Home Assistant Installer release, for the download page at
// /installer/.
//
// `rake installer_data` (see the Rakefile) looks the release up on GitHub
// and writes source/_data/installer_data.json before either build runs. The
// same file feeds the /installer/download/<platform> redirects in
// source/_redirects. Nothing is fetched here.
//
// The Rake task checks what it writes. This checks it again, because it is
// the last stop before the markup: a download has to come from the
// installer's own releases on GitHub. Anything else, and a missing or
// malformed file, falls back to the releases page, so every button on the
// page always leads somewhere useful.
import fs from "node:fs";
import path from "node:path";

export const RELEASES_PAGE = "https://github.com/home-assistant/installer/releases";
const DOWNLOAD_PREFIX = `${RELEASES_PAGE}/download/`;

/** The downloads the Rake task looks up, by their key in the file. */
export const DOWNLOAD_KEYS = ["windows", "macos", "linux", "linux_deb", "linux_rpm"];

function downloadUrl(value) {
  if (typeof value !== "string") return RELEASES_PAGE;
  return value.startsWith(DOWNLOAD_PREFIX) ? value : RELEASES_PAGE;
}

// 23483285 bytes reads "23 MB", as the download dialogs of browsers count.
function sizeLabel(bytes) {
  if (!Number.isInteger(bytes) || bytes <= 0) return null;
  return `${Math.max(1, Math.round(bytes / 1_000_000))} MB`;
}

/** The release as the page shows it. Never null: without usable data, every
 *  download is the releases page and the version is left out. */
export function parseInstaller(data) {
  const release = data && typeof data === "object" ? data : {};
  const downloads = release.downloads && typeof release.downloads === "object" ? release.downloads : {};

  const version =
    typeof release.version === "string" && /^[\w.+-]{1,40}$/.test(release.version) ? release.version : null;

  // "2026-12-21T10:20:15Z" reads "December 21, 2026"; a date that does not
  // parse is left out rather than shown wrong.
  const published = new Date(release.published_at);
  const releasedOn =
    version && !Number.isNaN(published.getTime())
      ? published.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
      : null;

  const releaseUrl =
    version && typeof release.release_url === "string" && release.release_url.startsWith(`${RELEASES_PAGE}/`)
      ? release.release_url
      : RELEASES_PAGE;

  return {
    version,
    prerelease: version !== null && release.prerelease === true,
    releasedOn,
    releaseUrl,
    downloads: Object.fromEntries(
      DOWNLOAD_KEYS.map((key) => {
        const url = downloadUrl(downloads[key]?.url);
        // A size only means something for the file itself.
        const size = url === RELEASES_PAGE ? null : sizeLabel(downloads[key]?.size);
        return [key, { url, size }];
      }),
    ),
  };
}

/** Reads the file the Rake task wrote. `root` is the repository root. */
export function loadInstaller(root = path.resolve(process.cwd(), "..")) {
  try {
    return parseInstaller(JSON.parse(fs.readFileSync(path.join(root, "source/_data/installer_data.json"), "utf8")));
  } catch {
    return parseInstaller(null);
  }
}
