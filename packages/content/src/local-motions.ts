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

/** 相対 import / re-export をたどる。コメント内の import は依存にしない。 */
export function localMotionSource(root: string, topic: string, name: string) {
  if (!MOTION_NAME.test(name)) throw new Error(`不正なローカル motion: ${name}`);
  const files = new Map<string, Buffer>();
  const sources: string[] = [];
  const visit = (file: string) => {
    if (files.has(file)) return;
    const bytes = readFileSync(file);
    files.set(file, bytes);
    if (!/\.tsx?$/.test(file)) return;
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
    for (let i = 0; i < code.length; i++) {
      const token = code[i];
      const specifier =
        token === "from" || token === "import"
          ? code[i + 1] === "("
            ? code[i + 2]
            : code[i + 1]
          : token === "require" && code[i + 1] === "("
            ? code[i + 2]
            : undefined;
      if (specifier && /^["']\./.test(specifier)) {
        const request = specifier.slice(1, -1);
        const base = resolve(dirname(file), request);
        const candidates = /\.js$/.test(base)
          ? [base.replace(/\.js$/, ".ts"), base.replace(/\.js$/, ".tsx"), base]
          : [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts"), join(base, "index.tsx")];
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
