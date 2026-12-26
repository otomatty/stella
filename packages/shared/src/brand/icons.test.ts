import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "../../../..");
const publicDir = join(repoRoot, "apps/web/public");

const pngDimensions = (filePath: string): { width: number; height: number } => {
  const buf = readFileSync(filePath);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
};

/** Android maskable safe zone: a circle centered on the icon with a radius of 40%. */
const MASKABLE_SAFE_RADIUS_RATIO = 0.4;

describe("PWA / touch icons (Phase A)", () => {
  it("apple-touch-icon is 180×180", () => {
    const { width, height } = pngDimensions(join(publicDir, "apple-touch-icon.png"));
    expect(width).toBe(180);
    expect(height).toBe(180);
  });

  it("maskable SVG star sits inside the Android safe zone", () => {
    const svg = readFileSync(join(publicDir, "icon-maskable.svg"), "utf8");
    const [, width, height] = svg.match(/\bviewBox="0 0 (\d+) (\d+)"/) ?? [];
    const viewSize = Number(width);
    expect(viewSize).toBeGreaterThan(0);
    expect(Number(height)).toBe(viewSize);

    const group = svg.match(/<g\b([^>]*)>([\s\S]*?)<\/g>/);
    const attributes = group?.[1] ?? "";
    const transform = attributes.match(
      /\btransform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([\d.]+)\)"/,
    );
    expect(transform, "translation followed by uniform scaling").not.toBeNull();
    const [, x, y, factor] = transform ?? [];
    const scale = Number(factor);
    expect(scale).toBeGreaterThan(0);
    const strokeWidth = Number(attributes.match(/\bstroke-width="([\d.]+)"/)?.[1]);
    expect(strokeWidth).toBeGreaterThan(0);
    expect(attributes).toContain('stroke-linejoin="round"');

    const paths = Array.from((group?.[2] ?? "").matchAll(/<path\b[^>]*>/g), ([path]) => path);
    expect(paths).toHaveLength((svg.match(/<path\b/g) ?? []).length);
    expect(paths.length).toBeGreaterThan(0);

    const center = viewSize / 2;
    const safeRadius = viewSize * MASKABLE_SAFE_RADIUS_RATIO;
    for (const path of paths) {
      expect(path).not.toMatch(/\b(?:transform|stroke-width|stroke-linejoin|vector-effect)=/);
      const d = path.match(/\sd="([^"]+)"/)?.[1] ?? "";
      expect(d).toMatch(/^(?:M(?:-?\d+(?:\.\d+)? -?\d+(?:\.\d+)? ?){3,}Z\s*)+$/);
      // The safe circle is convex. Testing the vertices plus their round strokes also covers the edges.
      for (const [, px, py] of d.matchAll(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g)) {
        const dx = Number(x) + scale * Number(px) - center;
        const dy = Number(y) + scale * Number(py) - center;
        const radius = Math.hypot(dx, dy) + (scale * strokeWidth) / 2;
        expect(radius, `vertex (${px}, ${py}) with stroke`).toBeLessThanOrEqual(safeRadius);
      }
    }
  });

  it("index.html links apple-touch-icon", () => {
    const html = readFileSync(join(repoRoot, "apps/web/index.html"), "utf8");
    expect(html).toContain('rel="apple-touch-icon" href="/apple-touch-icon.png"');
  });
});
