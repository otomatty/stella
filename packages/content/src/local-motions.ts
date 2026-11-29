import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, isAbsolute, join, relative, resolve, sep } from "node:path";

export { LOCAL_MOTION } from "./local-motion-id.js";
export const MOTION_NAME = /^[a-z0-9-]+$/;

export function localMotionNames(topic: string): Set<string> {
  const dir = join(topic, "motions");
  return new Set(
    existsSync(dir)
      ? readdirSync(dir, { withFileTypes: true })
          .filter(
            (f) => f.isFile() && f.name.endsWith(".tsx") && MOTION_NAME.test(f.name.slice(0, -4)),
          )
          .map((f) => f.name.slice(0, -4))
      : [],
  );
}

function inside(root: string, file: string): boolean {
  const path = relative(resolve(root), file);
  return path !== ".." && !path.startsWith(`..${sep}`) && !isAbsolute(path);
}

/** from 単体は調べず、import/export の節か import()/require() の引数だけを読む。 */
function moduleSpecifiers(code: string[]): string[] {
  const result: string[] = [];
  for (let i = 0; i < code.length; i++) {
    const token = code[i];
    if (code[i - 1] === ".") continue;
    let j = i + 1;
    if ((token === "import" || token === "require") && code[j] === "(") {
      if ([")", ","].includes(code[j + 2])) result.push(code[j + 1]);
      continue;
    }
    if (token !== "import" && token !== "export") continue;
    if (token === "import" && /^["']/.test(code[j] ?? "")) {
      result.push(code[j]);
      continue;
    }
    if (code[j] === "type" && code[j + 1] !== "from") j++;
    // default import の名前と、任意の named/namespace import。
    if (token === "import" && /^[a-zA-Z_$][\w$]*$/.test(code[j] ?? "")) {
      j++;
      if (code[j] === ",") j++;
    }
    if (code[j] === "{") {
      while (j < code.length && code[j] !== "}") j++;
      j++;
    } else if (code[j] === "*") {
      j++;
      if (code[j] === "as") j += 2;
    }
    if (code[j] === "from" && /^["']/.test(code[j + 1] ?? "")) result.push(code[j + 1]);
  }
  return result;
}

/** 相対 import / re-export をたどる。コメント内の import は依存にしない。 */
export function localMotionSource(root: string, topic: string, name: string) {
  if (!MOTION_NAME.test(name)) throw new Error(`不正なローカル motion: ${name}`);
  const files = new Map<string, Buffer>();
  const sources: string[] = [];
  const visit = (file: string) => {
    if (files.has(file)) return;
    const bytes = readFileSync(file);
    files.set(file, bytes);
    if (!/\.[cm]?[jt]sx?$/i.test(file)) return;
    const source = bytes.toString("utf8");
    sources.push(source);
    // 文字列・コメントを一つの token にして、本文中の import を拾わない。
    const tokens =
      source.match(
        /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|[a-zA-Z_$][\w$]*|[^\s]/g,
      ) ?? [];
    const code = tokens.filter((token) => !token.startsWith("//") && !token.startsWith("/*"));
    if (
      /@\s*keyframes\b|\b(?:transition|animation)(?:[A-Z][a-zA-Z]*|-[a-z-]+)?["']?\s*:/.test(
        code.join(" "),
      )
    )
      throw new Error(
        `${relative(root, file)}: CSS のアニメーションはコマの時刻に合いません。interpolate・spring・useTimeline を使ってください`,
      );
    for (const specifier of moduleSpecifiers(code)) {
      if (specifier && /^["']\./.test(specifier)) {
        const request = specifier.slice(1, -1);
        const base = resolve(dirname(file), request);
        const extensions = [".ts", ".tsx", ".js", ".jsx", ".mts", ".cts", ".mjs", ".cjs"];
        const candidates = /\.[cm]?jsx?$/.test(base)
          ? [base.replace(/(\.[cm]?)j(sx?)$/, "$1t$2"), base.replace(/\.js$/, ".tsx"), base]
          : [
              base,
              ...extensions.map((ext) => base + ext),
              ...extensions.map((ext) => join(base, `index${ext}`)),
            ];
        const target = candidates.find(
          (candidate) => existsSync(candidate) && statSync(candidate).isFile(),
        );
        if (!target) throw new Error(`motion の import がありません: ${file}: ${request}`);
        const library =
          inside(join(root, "remotion/lib"), target) ||
          target === resolve(root, "remotion/motions/index.ts");
        if (library) continue;
        const allowed =
          inside(topic, target) ||
          (inside(join(root, "shots"), target) && /\.(png|jpe?g)$/i.test(target)) ||
          (inside(join(root, "clips"), target) && extname(target).toLowerCase() === ".mp4");
        if (!allowed)
          throw new Error(
            `motion の import はトピック内・shots の画像・clips の MP4 にしてください: ${request}`,
          );
        visit(target);
      }
    }
  };
  visit(resolve(topic, "motions", `${name}.tsx`));
  const hash = createHash("sha256");
  for (const [file, bytes] of [...files].sort(([a], [b]) => a.localeCompare(b))) {
    hash.update(relative(root, file).replaceAll("\\", "/")).update("\0").update(bytes).update("\0");
  }
  const basic = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("");
  return {
    hash: hash.digest("hex"),
    text: [...new Set(sources.join("") + basic)].join(""),
    files: [...files.keys()],
  };
}
