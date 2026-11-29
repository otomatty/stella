import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { localMotionNames, localMotionSource } from "../../src/local-motions.js";

/** ローカル部品が不要な動画は、従来の入口をそのまま使う。 */
export function motionEntry(
  root: string,
  topic?: string,
): { entryPoint: string; directory?: string } {
  if (!topic) return { entryPoint: join(root, "remotion/index.ts") };
  const names = [...localMotionNames(topic)].sort();
  if (!names.length) return { entryPoint: join(root, "remotion/index.ts") };
  const sources = names.map((name) => localMotionSource(root, topic, name));
  const base = join(root, "dist/motion-entry");
  mkdirSync(base, { recursive: true });
  const directory = mkdtempSync(join(base, "topic-"));
  const path = (file: string) => JSON.stringify(relative(directory, file).replaceAll("\\", "/"));
  const lines = [
    'import { registerRoot } from "remotion";',
    `import { Root } from ${path(join(root, "remotion/Root"))};`,
    `import { motionComponents } from ${path(join(root, "remotion/motions/index"))};`,
  ];
  for (const [i, name] of names.entries()) {
    const { text } = sources[i];
    lines.push(`import Motion${i} from ${path(join(topic, "motions", `${name}.tsx`))};`);
    lines.push(
      `motionComponents[${JSON.stringify(`local:${name}`)}] = { Component: Motion${i}, text: ${JSON.stringify(text)} };`,
    );
  }
  lines.push("registerRoot(Root);");
  const entryPoint = join(directory, "index.ts");
  writeFileSync(entryPoint, lines.join("\n"));
  return { entryPoint, directory };
}
