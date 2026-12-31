import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

describe("Portfolio Guardrails", () => {
  it("keeps all videoData titles <= 22 chars", () => {
    const src = fs.readFileSync("src/config/videoData.ts", "utf8");
    const titles = [...src.matchAll(/title:\s*"([^"]+)"/g)].map((m) => m[1]);
    assert.ok(titles.length >= 6);
    for (const t of titles) {
      assert.ok(t.length <= 22, `Title too long (${t.length}): ${t}`);
    }
  });

  it("keeps exactly 3 service pillars", () => {
    const src = fs.readFileSync("src/config/services.ts", "utf8");
    const ids = [...src.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, 3);
  });

  it("defines withBasePath helper", () => {
    const src = fs.readFileSync("src/utils/path.ts", "utf8");
    assert.ok(src.includes("export function withBasePath"));
  });

  it("resolves public asset paths for Vercel and GitHub Pages", () => {
    const source = fs.readFileSync("src/utils/path.ts", "utf8");
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    });
    for (const base of ["", "/danger-design-portfolio"]) {
      const context = { exports: {}, process: { env: { NEXT_PUBLIC_BASE_PATH: base } } };
      vm.runInNewContext(outputText, context);
      const { withBasePath } = context.exports;
      assert.equal(withBasePath("/logo.png"), base + "/logo.png");
      assert.equal(withBasePath("/portfolio/work-01.webp"), base + "/portfolio/work-01.webp");
      assert.equal(withBasePath(base + "/qr-danger-labs.svg"), base + "/qr-danger-labs.svg");
      assert.equal(withBasePath("https://example.com/logo.png"), "https://example.com/logo.png");
      assert.equal(withBasePath("//example.com/logo.png"), "//example.com/logo.png");
    }
  });

  it("contains zero banned robotic jargon on landing page components", () => {
    const files = [
      "src/components/hero/HeroLeft.tsx",
      "src/components/ui/Navbar.tsx",
      "src/components/hud/ViewportFrame.tsx",
      "src/components/hud/BottomTicker.tsx",
      "src/components/WorkSection.tsx",
      "src/components/sections/ContactFields.tsx",
      "src/components/ui/InstagramConnectCard.tsx",
    ];
    const banned = [
      "SYSTEM RUNNING",
      "PIPELINE 60FPS",
      "VOLUME CONTROLS: SYNCED",
      "DEPLOY CASE STUDY",
      "DIRECT TRANSMISSION",
      "TRANSMIT PROJECT BRIEF",
      "CREATIVE ENGINE",
      "STABLE BUILD",
    ];
    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      for (const phrase of banned) {
        assert.ok(!content.includes(phrase), `Banned jargon "${phrase}" found in ${file}`);
      }
    }
  });
});
