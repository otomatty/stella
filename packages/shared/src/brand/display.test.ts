import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { VSCODE_EXT_ID } from "../vscode/uris";
import {
  DISPLAY_COMMAND_PREFIX,
  DISPLAY_NAME,
  DISPLAY_SHORT_NAME,
  PACKAGE_SCOPE,
  supportMailSubjectPrefix,
} from "./display";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "../../../..");
const readRepoFile = (relativePath: string): string =>
  readFileSync(join(repoRoot, relativePath), "utf8");

describe("display brand (Phase A–D)", () => {
  it("exports PACKAGE_SCOPE for monorepo branding", () => {
    expect(PACKAGE_SCOPE).toBe("@stella");
  });

  it("human-facing product name is STELLA", () => {
    expect(DISPLAY_NAME).toBe("STELLA");
    expect(DISPLAY_SHORT_NAME).toBe("STELLA");
    expect(DISPLAY_COMMAND_PREFIX).toBe("STELLA");
    expect(supportMailSubjectPrefix()).toBe("【STELLA】");
  });

  it("package scopes are @stella/* (Phase B)", () => {
    const packages = [
      ["apps/web/package.json", "@stella/web"],
      ["apps/api/package.json", "@stella/api"],
      ["packages/shared/package.json", "@stella/shared"],
      ["packages/content/package.json", "@stella/content"],
    ] as const;
    for (const [relativePath, expectedName] of packages) {
      const pkg = JSON.parse(readRepoFile(relativePath)) as { name: string };
      expect(pkg.name, relativePath).toBe(expectedName);
    }
  });

  it("root scripts filter @stella/* workspaces (Phase B)", () => {
    const rootPkg = JSON.parse(readRepoFile("package.json")) as { scripts: Record<string, string> };
    expect(rootPkg.scripts.dev).toContain("@stella/web");
    expect(rootPkg.scripts.typecheck).toContain("@stella/*");
    expect(rootPkg.scripts["content:check"]).toContain("@stella/content");
  });

  it("uses STELLA for VS Code machine identifiers", () => {
    const vscodePkg = JSON.parse(readRepoFile("apps/vscode/package.json")) as {
      name: string;
      publisher: string;
      contributes: { viewsContainers: { activitybar: { id: string }[] } };
    };
    expect(vscodePkg.name).toBe("stella-lms");
    expect(VSCODE_EXT_ID).toBe(`${vscodePkg.publisher}.${vscodePkg.name}`);
    expect(vscodePkg.contributes.viewsContainers.activitybar[0]?.id).toBe("stella");
  });

  it("writes the auth token under the STELLA storage key", () => {
    const authClient = readRepoFile("apps/web/src/lib/auth-client.ts");
    expect(authClient).toContain('const TOKEN_KEY = "stella_auth_token_v1"');
  });

  it("web index.html document title is STELLA", () => {
    const html = readRepoFile("apps/web/index.html");
    expect(html).toMatch(new RegExp(`<title>${DISPLAY_NAME}</title>`));
  });

  it("PWA manifest uses STELLA display names", () => {
    const manifest = JSON.parse(readRepoFile("apps/web/public/manifest.webmanifest")) as {
      name: string;
      short_name: string;
    };
    expect(manifest.name).toBe(DISPLAY_NAME);
    expect(manifest.short_name).toBe(DISPLAY_NAME);
  });

  it("Brand default title uses STELLA constant", () => {
    const brandSource = readRepoFile("apps/web/src/components/common/Brand.tsx");
    expect(brandSource).toContain("title = DISPLAY_NAME");
  });

  it("support mail subject uses STELLA prefix helper", () => {
    const supportSource = readRepoFile("apps/web/src/components/public/SupportPage.tsx");
    expect(supportSource).toContain("supportMailSubjectPrefix()");
  });

  it("certificate demo issuer uses STELLA constant", () => {
    const certSource = readRepoFile("apps/web/src/components/learner/Certificate.tsx");
    expect(certSource).toMatch(/issuer(?:=\{|_name:\s*)DISPLAY_NAME/);
  });

  it("BrandMark and the standalone Web SVGs use the same five fragments", () => {
    const markSource = readRepoFile("apps/web/src/components/common/BrandMark.tsx");
    const paths = Array.from(
      markSource.matchAll(/export const BRAND_MARK_(?:MAIN|ACCENT)_PATH\s*=\s*"([^"]+)"/g),
      ([, path]) => path,
    );
    expect(paths).toEqual([
      "M256 253 194.9 168.9 256 53 317.1 168.9Z M271.9 301.8 370.8 334 389.4 463.6 271.9 405.8Z M240.1 301.8 240.1 405.8 122.6 463.6 141.2 334Z M230.3 271.7 131.4 303.8 40.1 209.9 169.2 187.5Z",
      "M281.7 271.7 342.8 187.5 471.9 209.9 380.6 303.8Z",
    ]);
    expect(markSource).toContain("d={BRAND_MARK_MAIN_PATH}");
    expect(markSource).toContain("d={BRAND_MARK_ACCENT_PATH}");

    for (const file of [
      "public/favicon.svg",
      "public/icon.svg",
      "public/icon-maskable.svg",
      "index.html",
    ]) {
      const svgPaths = Array.from(
        readRepoFile(`apps/web/${file}`).matchAll(/<path\b[^>]*\sd="([^"]+)"/g),
        ([, path]) => path,
      );
      expect(svgPaths, file).toEqual(paths);
    }
  });

  it("theme tokens use night-sky palette (not Sports Force magenta accent)", () => {
    const css = readRepoFile("apps/web/src/index.css");
    expect(css).toMatch(/night.?sky|Night sky/i);
    expect(css).not.toMatch(/--brand:\s*#e62f9a/i);
  });

  it("VS Code user-visible strings use STELLA", () => {
    const vscodePkg = JSON.parse(readRepoFile("apps/vscode/package.json")) as {
      displayName: string;
      contributes: { viewsContainers: { activitybar: { title: string }[] } };
    };
    // Marketplace の表示名 "STELLA" は使用中（公開名 Stella）。一覧に出る名前だけ分ける。
    expect(vscodePkg.displayName).toBe("STELLA 研修");
    expect(vscodePkg.contributes.viewsContainers.activitybar[0]?.title).toBe(DISPLAY_NAME);
  });
});
