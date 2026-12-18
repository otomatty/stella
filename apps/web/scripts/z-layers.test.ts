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

/** Line comments, block comments, and JSX comment expressions are removed. Strings stay. */
function stripComments(source: string): string {
  let out = "";
  let i = 0;
  while (i < source.length) {
    const ch = source[i] ?? "";
    const next = source[i + 1] ?? "";

    if (ch === "'" || ch === '"' || ch === "`") {
      const quote = ch;
      out += ch;
      i += 1;
      while (i < source.length) {
        const c = source[i] ?? "";
        out += c;
        i += 1;
        if (c === "\\") {
          if (i < source.length) {
            out += source[i] ?? "";
            i += 1;
          }
          continue;
        }
        if (quote === "`" && c === "$" && source[i] === "{") {
          out += "{";
          i += 1;
          const innerStart = i;
          let depth = 1;
          while (i < source.length && depth > 0) {
            const inner = source[i] ?? "";
            if (inner === "{") depth += 1;
            else if (inner === "}") depth -= 1;
            i += 1;
          }
          out += `${stripComments(source.slice(innerStart, i - 1))}}`;
          continue;
        }
        if (c === quote) break;
      }
      continue;
    }

    if (ch === "/" && next === "/") {
      i += 2;
      while (i < source.length && source[i] !== "\n") i += 1;
      continue;
    }

    if (ch === "/" && next === "*") {
      i += 2;
      while (i < source.length && !(source[i] === "*" && source[i + 1] === "/")) i += 1;
      i += 2;
      continue;
    }

    out += ch;
    i += 1;
  }
  return out;
}

function readUi(name: string): string {
  return stripComments(readFileSync(join(src, "components/ui", name), "utf8"));
}

function sliceBetween(source: string, start: string, end: string): string {
  const from = source.indexOf(start);
  expect(from, `${start} がある`).toBeGreaterThanOrEqual(0);
  const to = source.indexOf(end, from + start.length);
  expect(to, `${start} のあとに ${end} がある`).toBeGreaterThan(from);
  return source.slice(from, to);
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
    const dialog = readUi("dialog.tsx");
    const drawer = readUi("drawer.tsx");
    const popover = readUi("popover.tsx");
    const tooltip = readUi("tooltip.tsx");

    expect(
      sliceBetween(dialog, "<DialogPrimitive.Overlay", "<DialogPrimitive.Content"),
      "Dialog Overlay",
    ).toContain("z-modal");
    expect(
      sliceBetween(dialog, "<DialogPrimitive.Content", "<DialogPrimitive.Close"),
      "Dialog Content",
    ).toContain("z-modal");

    expect(
      sliceBetween(drawer, "<DialogPrimitive.Overlay", "DrawerOverlay.displayName"),
      "Drawer Overlay",
    ).toContain("z-modal");
    expect(
      sliceBetween(drawer, "const drawerContentVariants = cva(", "variants:"),
      "Drawer Content",
    ).toContain("z-modal");

    expect(
      sliceBetween(popover, "<PopoverPrimitive.Content", "</PopoverPrimitive.Portal>"),
      "Popover Content",
    ).toContain("z-floating");
    expect(
      sliceBetween(tooltip, "<TooltipPrimitive.Content", "</TooltipPrimitive.Portal>"),
      "Tooltip Content",
    ).toContain("z-floating");
  });
});
