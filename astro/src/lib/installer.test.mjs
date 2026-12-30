// Tests for the installer release on the download page (src/lib/installer.mjs).
// Run with `npm test` in astro/ (node's built-in test runner, no dependencies).
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { RELEASES_PAGE, loadInstaller, parseInstaller } from "./installer.mjs";

const download = (name, size = 23483285) => ({
  url: `${RELEASES_PAGE}/download/1.0.0-beta.6/${name}`,
  name,
  size,
});

const release = (extra = {}) => ({
  version: "1.0.0-beta.6",
  prerelease: true,
  published_at: "2026-12-21T10:20:15Z",
  release_url: `${RELEASES_PAGE}/tag/1.0.0-beta.6`,
  downloads: {
    windows: download("Home.Assistant.Installer_1.0.0-beta.6_x64-setup.exe", 10074520),
    macos: download("Home.Assistant.Installer_1.0.0-beta.6_universal.dmg"),
    linux: download("Home.Assistant.Installer_1.0.0-beta.6_amd64.AppImage", 103270904),
    linux_deb: download("Home.Assistant.Installer_1.0.0-beta.6_amd64.deb"),
    linux_rpm: download("Home.Assistant.Installer-1.0.0-beta.6-1.x86_64.rpm"),
  },
  ...extra,
});

const fallback = {
  version: null,
  prerelease: false,
  releasedOn: null,
  releaseUrl: RELEASES_PAGE,
  downloads: Object.fromEntries(
    ["windows", "macos", "linux", "linux_deb", "linux_rpm"].map((key) => [key, { url: RELEASES_PAGE, size: null }]),
  ),
};

describe("parseInstaller", () => {
  it("reads a release", () => {
    const installer = parseInstaller(release());
    assert.equal(installer.version, "1.0.0-beta.6");
    assert.equal(installer.prerelease, true);
    assert.equal(installer.releasedOn, "December 21, 2026");
    assert.equal(installer.releaseUrl, `${RELEASES_PAGE}/tag/1.0.0-beta.6`);
    assert.deepEqual(installer.downloads.windows, {
      url: `${RELEASES_PAGE}/download/1.0.0-beta.6/Home.Assistant.Installer_1.0.0-beta.6_x64-setup.exe`,
      size: "10 MB",
    });
    assert.equal(installer.downloads.linux.size, "103 MB");
  });

  it("falls back to the releases page without usable data", () => {
    assert.deepEqual(parseInstaller(null), fallback);
    assert.deepEqual(parseInstaller("nonsense"), fallback);
    // What the Rake task writes when GitHub can't be reached.
    assert.deepEqual(
      parseInstaller({
        version: null,
        prerelease: null,
        published_at: null,
        release_url: RELEASES_PAGE,
        downloads: { windows: { url: RELEASES_PAGE } },
      }),
      fallback,
    );
  });

  it("only links downloads from the installer's own releases", () => {
    const installer = parseInstaller(
      release({
        downloads: {
          ...release().downloads,
          windows: { url: "https://example.com/installer.exe", size: 100 },
          macos: { url: "javascript:alert(1)" },
        },
      }),
    );
    assert.deepEqual(installer.downloads.windows, { url: RELEASES_PAGE, size: null });
    assert.deepEqual(installer.downloads.macos, { url: RELEASES_PAGE, size: null });
    assert.equal(installer.downloads.linux.size, "103 MB");
  });

  it("drops a version, date or release link it can't trust", () => {
    const installer = parseInstaller(
      release({ version: "<b>1.0</b>", published_at: "soon", release_url: "https://example.com/" }),
    );
    assert.equal(installer.version, null);
    assert.equal(installer.prerelease, false);
    assert.equal(installer.releasedOn, null);
    assert.equal(installer.releaseUrl, RELEASES_PAGE);

    assert.equal(parseInstaller(release({ published_at: "soon" })).releasedOn, null);
    assert.equal(parseInstaller(release({ prerelease: false })).prerelease, false);
  });
});

describe("loadInstaller", () => {
  it("reads the file, or falls back when there is none", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "installer-"));
    assert.deepEqual(loadInstaller(root), fallback);

    fs.mkdirSync(path.join(root, "source/_data"), { recursive: true });
    fs.writeFileSync(path.join(root, "source/_data/installer_data.json"), JSON.stringify(release()));
    assert.equal(loadInstaller(root).version, "1.0.0-beta.6");

    fs.writeFileSync(path.join(root, "source/_data/installer_data.json"), "{ not json");
    assert.deepEqual(loadInstaller(root), fallback);
  });
});
