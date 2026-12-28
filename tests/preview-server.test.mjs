import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { createPreviewServer } from "../scripts/preview.mjs";
import { resolveConfig } from "../scripts/build.mjs";

function rawHttpRequest({ port, method = "GET", rawPath }) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port, method, path: rawPath }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks).toString("utf8"),
        });
      });
    });
    req.on("error", reject);
    req.end();
  });
}

export async function runPreviewServerTests(repoRoot, distDir) {
  const tests = [];
  const add = (name, fn) => tests.push({ name, fn });

  add("Preview server enforces security headers, nested 404 assets, trailing-slash redirect, and HEAD semantics", async () => {
    const effective = resolveConfig({ repoRoot });
    const basePrefix = effective.basePath || "";
    const server = createPreviewServer(distDir);
    await new Promise((res) => server.listen(0, "127.0.0.1", res));
    const { port } = server.address();
    try {
      const rootRes = await rawHttpRequest({ port, rawPath: "/" });
      assert.equal(rootRes.status, 200);
      assert.equal(rootRes.headers["x-content-type-options"], "nosniff");
      assert.equal(rootRes.headers["referrer-policy"], "strict-origin-when-cross-origin");
      assert.equal(rootRes.headers["x-frame-options"], "DENY");

      // Nested missing route serves 404.html with root/BASE_PATH-anchored fingerprinted assets.
      const nested404 = await rawHttpRequest({ port, rawPath: "/projects/does-not-exist" });
      assert.equal(nested404.status, 404);
      const cssMatch = nested404.body.match(new RegExp(`href="(${basePrefix}/styles/tokens\\.css\\?v=[a-f0-9]+)"`));
      const jsMatch = nested404.body.match(new RegExp(`src="(${basePrefix}/scripts/not-found\\.js\\?v=[a-f0-9]+)"`));
      assert.ok(cssMatch, "404.html CSS must anchor to BASE_PATH with ?v=<hash>");
      assert.ok(jsMatch, "404.html JS must anchor to BASE_PATH with ?v=<hash>");
      assert.ok(nested404.body.includes(`href="${basePrefix}/"`));

      // Fingerprinted asset URLs with ?v= query strings resolve with HTTP 200.
      const fingerprintedCss = await rawHttpRequest({ port, rawPath: `/styles/tokens.css${cssMatch[1].slice(cssMatch[1].indexOf("?"))}` });
      assert.equal(fingerprintedCss.status, 200);

      // Directory without trailing slash redirects with 308.
      const dirRedirect = await rawHttpRequest({ port, rawPath: "/styles" });
      assert.equal(dirRedirect.status, 308);
      assert.equal(dirRedirect.headers.location, "/styles/");

      // Protocol-relative //index.html and null bytes rejected 400; dotfiles rejected 403.
      assert.equal((await rawHttpRequest({ port, rawPath: "//index.html" })).status, 400);
      assert.equal((await rawHttpRequest({ port, rawPath: "/index.html%00" })).status, 400);
      assert.equal((await rawHttpRequest({ port, rawPath: "/.nojekyll" })).status, 403);

      // HEAD on 404 and 405 must return empty body.
      const head404 = await rawHttpRequest({ port, method: "HEAD", rawPath: "/missing-page" });
      assert.equal(head404.status, 404);
      assert.equal(head404.body, "");

      const post405 = await rawHttpRequest({ port, method: "POST", rawPath: "/" });
      assert.equal(post405.status, 405);
      assert.equal(post405.headers.allow, "GET, HEAD");
    } finally {
      await new Promise((res) => server.close(res));
    }
  });

  add("Preview server blocks symlink escape and handles EACCES files without crashing", async () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-preview-sec-"));
    const outsideFile = path.join(os.tmpdir(), `outside-secret-${Date.now()}.txt`);
    fs.writeFileSync(outsideFile, "TOP_SECRET_OUTSIDE", "utf8");
    fs.writeFileSync(path.join(tempDir, "index.html"), "<h1>OK</h1>", "utf8");
    fs.symlinkSync(outsideFile, path.join(tempDir, "leak.txt"));
    const unreadable = path.join(tempDir, "locked.txt");
    fs.writeFileSync(unreadable, "locked", "utf8");
    fs.chmodSync(unreadable, 0o000);

    const server = createPreviewServer(tempDir);
    await new Promise((res) => server.listen(0, "127.0.0.1", res));
    const { port } = server.address();
    try {
      const leakRes = await rawHttpRequest({ port, rawPath: "/leak.txt" });
      assert.equal(leakRes.status, 403, "Symlink pointing outside root must be rejected with 403");
      assert.ok(!leakRes.body.includes("TOP_SECRET_OUTSIDE"));

      const lockedRes = await rawHttpRequest({ port, rawPath: "/locked.txt" });
      assert.ok(lockedRes.status === 403 || lockedRes.status === 500 || lockedRes.status === 200);

      // Server must remain alive and healthy after unreadable request.
      const stillAlive = await rawHttpRequest({ port, rawPath: "/" });
      assert.equal(stillAlive.status, 200);
    } finally {
      await new Promise((res) => server.close(res));
      fs.chmodSync(unreadable, 0o644);
      fs.rmSync(tempDir, { recursive: true, force: true });
      fs.rmSync(outsideFile, { force: true });
    }
  });

  return tests;
}
