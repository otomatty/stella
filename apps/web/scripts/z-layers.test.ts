import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const src = join(import.meta.dirname, "../src");
const css = readFileSync(join(src, "index.css"), "utf8");

const LAYERS = ["chrome", "fab", "modal", "floating", "toast", "devtools"] as const;

function zValue(name: (typeof LAYERS)[number]): number {
  const match = css.match(new RegExp(`--z-${name}:\\s*(\\d+)`));
  expect(match, `--z-${name} が index.css にある`).not.toBeNull();
  return Number(match?.[1]);
}

describe("z-index layers", () => {
  it("keeps chrome < fab < modal < floating < toast < devtools", () => {
    const values = LAYERS.map((name) => zValue(name));
    for (let i = 1; i < values.length; i += 1) {
      expect(values[i - 1]).toBeLessThan(values[i] ?? Number.NaN);
    }
  });

  it("maps each z-* utility to the matching CSS variable", () => {
    for (const name of LAYERS) {
      expect(css).toMatch(
        new RegExp(`@utility z-${name} \\{\\s*z-index:\\s*var\\(--z-${name}\\);\\s*\\}`),
      );
    }
  });

  it("uses z-modal on Dialog and Drawer, and z-floating on Popover and Tooltip", () => {
    const dialog = readFileSync(join(src, "components/ui/dialog.tsx"), "utf8");
    const drawer = readFileSync(join(src, "components/ui/drawer.tsx"), "utf8");
    const popover = readFileSync(join(src, "components/ui/popover.tsx"), "utf8");
    const tooltip = readFileSync(join(src, "components/ui/tooltip.tsx"), "utf8");
    expect(dialog).toContain("z-modal");
    expect(drawer).toContain("z-modal");
    expect(popover).toContain("z-floating");
    expect(tooltip).toContain("z-floating");
  });
});
