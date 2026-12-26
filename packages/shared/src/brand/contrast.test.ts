import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  WCAG_AA_NORMAL_TEXT,
  contrastRatio,
  parseCssHexTokens,
  parseGradientHexStops,
  parseHexColor,
  readRootCssBlock,
} from "./contrast";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "../../../..");
const readRepoFile = (relativePath: string): string =>
  readFileSync(join(repoRoot, relativePath), "utf8");

const WHITE = parseHexColor("#ffffff");

describe("brand contrast (Phase A / WCAG AA)", () => {
  const css = readRepoFile("apps/web/src/index.css");
  const rootCss = readRootCssBlock(css);

  it("light theme brand text on white meets AA for normal text", () => {
    const tokens = parseCssHexTokens(rootCss, ["brand", "brand-hover"]);
    for (const [name, hex] of Object.entries(tokens)) {
      const ratio = contrastRatio(parseHexColor(hex), WHITE);
      expect(ratio, `--${name} ${hex} on white`).toBeGreaterThanOrEqual(WCAG_AA_NORMAL_TEXT);
    }
  });

  it("signature gradient stops meet AA for white button labels", () => {
    const tokens = parseCssHexTokens(rootCss, ["sf-gradient"]);
    const stops = parseGradientHexStops(tokens["sf-gradient"] ?? "");
    for (const hex of stops) {
      const ratio = contrastRatio(WHITE, parseHexColor(hex));
      expect(ratio, `white on gradient stop ${hex}`).toBeGreaterThanOrEqual(WCAG_AA_NORMAL_TEXT);
    }
  });

  it.each(["icon.svg", "icon-maskable.svg"])("%s uses AA white on navy", (file) => {
    const svg = readRepoFile(`apps/web/public/${file}`);
    const tile = svg.match(/<rect\b[^>]*\sfill="([^"]+)"/)?.[1];
    const main = svg.match(/<path\b[^>]*\sfill="([^"]+)"/)?.[1];
    expect(tile).toBe("#1c1850");
    expect(main).toBe("#ffffff");
    expect(
      contrastRatio(parseHexColor(main ?? ""), parseHexColor(tile ?? "")),
    ).toBeGreaterThanOrEqual(WCAG_AA_NORMAL_TEXT);
  });

  it.each(["light", "dark"])("%s theme brand mark has at least 3:1 contrast", (theme) => {
    const themeCss = theme === "light" ? rootCss : (css.match(/^\.dark\s*\{([^}]*)\}/m)?.[1] ?? "");
    const tokens = parseCssHexTokens(themeCss, ["brand", "bg"]);
    const ratio = contrastRatio(parseHexColor(tokens.brand ?? ""), parseHexColor(tokens.bg ?? ""));
    expect(ratio).toBeGreaterThanOrEqual(3);
  });

  it("star gold token meets AA for white foreground", () => {
    const tokens = parseCssHexTokens(rootCss, ["sf-red"]);
    const ratio = contrastRatio(WHITE, parseHexColor(tokens["sf-red"] ?? ""));
    expect(ratio, `white on --sf-red ${tokens["sf-red"]}`).toBeGreaterThanOrEqual(
      WCAG_AA_NORMAL_TEXT,
    );
  });
});
