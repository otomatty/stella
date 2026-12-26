export type ReleaseProduct = "web" | "vscode";

interface ChangelogItem {
  shots: string[];
}

export function releaseProductName(product: ReleaseProduct): string {
  return product === "web" ? "Web" : "VS Code 拡張";
}

export function extractChangelogSection(markdown: string, version: string): string | null {
  const lines = markdown.split(/\r?\n/);
  const heading = /^##[ \t]+/;
  const versionHeading =
    /^(?:\[([^\s\]]+)\](?: - \d{4}-\d{2}-\d{2})?|([^\s[\]]+)(?: \(\d{4}-\d{2}-\d{2}\))?)$/;
  const start = lines.findIndex((line) => {
    if (!heading.test(line)) return false;
    const match = versionHeading.exec(line.replace(heading, "").trim());
    return (match?.[1] ?? match?.[2]) === version;
  });
  if (start === -1) return null;

  const next = lines.findIndex((line, index) => index > start && heading.test(line));
  const section = lines.slice(start + 1, next === -1 ? lines.length : next);
  const first = section.findIndex((line) => line.trim());
  if (first === -1) return null;
  const last = section.findLastIndex((line) => line.trim());
  return section.slice(first, last + 1).join("\n");
}

const shotLine = /^\s*!\[((?:[^\]\\]|\\.)*)\]\(shot:([^)]*)\)\s*$/;
const shotName = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imageSyntax = /!\[.*?\]\([^)]*\)/;
const bulletPrefix = /^(?:[-+*]|\d{1,9}[.)])[ \t]/;

export function stripShotLines(markdown: string): string {
  const trailingNewline = /\r?\n$/.exec(markdown)?.[0];
  const stripped = markdown
    .split(/(?<=\n)/)
    .filter((line) => !shotLine.test(line))
    .join("");
  return trailingNewline ? stripped || trailingNewline : stripped.replace(/\r?\n$/, "");
}

function trimBlankLines(lines: string[]): string {
  const first = lines.findIndex((line) => line.trim());
  return first === -1
    ? ""
    : lines.slice(first, lines.findLastIndex((line) => line.trim()) + 1).join("\n");
}

export function parseChangelogItems(section: string): {
  items: ChangelogItem[];
  errors: string[];
} {
  const lines = section.split(/\r?\n/);
  const items: ChangelogItem[] = [];
  const errors: string[] = [];
  const groups: { title: string | null; lines: string[] }[] = [];
  let group: (typeof groups)[number] = { title: null, lines: [] };
  const hasHeadings = lines.some((line) => line.startsWith("### "));
  const hasBullets = lines.some((line) => bulletPrefix.test(line));
  if (hasHeadings) {
    for (const line of lines) {
      if (!line.startsWith("### ")) {
        group.lines.push(line);
        continue;
      }
      if (group.title !== null) groups.push(group);
      else {
        const preamble = group.lines.find((line) => line.trim())?.trim();
        if (preamble) {
          errors.push(
            `「${preamble.replace(bulletPrefix, "").slice(0, 30)}」: 最初の ### 見出しより前に本文があります`,
          );
        }
      }
      group = { title: line.slice(4).trim(), lines: [] };
    }
    groups.push(group);
  } else if (hasBullets) {
    let inBullet = false;
    for (const line of lines) {
      const bullet = bulletPrefix.test(line);
      if (bullet || (inBullet && /^\S/.test(line))) {
        if (group.lines.some((line) => line.trim())) groups.push(group);
        group = { title: null, lines: [] };
        inBullet = bullet;
      }
      group.lines.push(line);
    }
    if (group.lines.some((line) => line.trim())) groups.push(group);
  } else {
    groups.push({ title: null, lines });
  }

  for (const { title, lines } of groups) {
    const firstLine = lines.find((line) => line.trim())?.trim();
    const label = title || firstLine?.replace(bulletPrefix, "").slice(0, 30) || "本文";
    const shots: string[] = [];
    for (const line of lines) {
      const match = shotLine.exec(line);
      if (match) {
        const [, alt, name] = match;
        if (!alt.trim()) errors.push(`「${label}」: 画像の説明が空です`);
        if (!shotName.test(name))
          errors.push(`「${label}」: 画像の名前「${name}」の形式が不正です`);
        shots.push(name);
        continue;
      }
      if (imageSyntax.test(line)) {
        errors.push(`「${label}」: 画像は ![説明](shot:名前) を単独の行に書いてください`);
      }
    }
    if (title !== null && imageSyntax.test(title)) {
      errors.push(`「${label}」: 画像は見出しの下の単独の行に書いてください`);
    }
    if (shots.length > 2) errors.push(`「${label}」: 画像は 1 項目につき 2 枚までです`);
    items.push({ shots });
  }
  return { items, errors };
}

export function collectShotNames(items: ChangelogItem[]): string[] {
  return [...new Set(items.flatMap(({ shots }) => shots))];
}

function replaceChangelogShots(section: string, shotUrls?: ReadonlyMap<string, string>): string {
  const lines = section.split(/\r?\n/).flatMap((line) => {
    const match = shotLine.exec(line);
    if (!match) return [line];
    const [, alt, name] = match;
    const url = shotUrls?.get(name);
    return url ? [line.replace(`![${alt}](shot:${name})`, () => `![${alt}](${url})`)] : [];
  });
  return trimBlankLines(lines);
}

export function changelogWithoutShots(section: string): string {
  return replaceChangelogShots(section);
}

export function parseSummary(value: unknown): string | null {
  if (typeof value !== "object" || value === null || !("summary" in value)) return null;
  if (typeof value.summary !== "string") return null;
  const summary = value.summary.trim();
  return summary && summary.length <= 1500 ? summary : null;
}

export function buildReleaseBody(args: {
  product: ReleaseProduct;
  summary: string;
  section: string;
  commitSha: string;
  shotUrls?: ReadonlyMap<string, string>;
}): string {
  const parts = [
    args.summary,
    `<details><summary>CHANGELOG の全文</summary>\n\n${replaceChangelogShots(args.section, args.shotUrls)}\n\n</details>`,
  ];
  if (args.product === "vscode") {
    parts.push(
      "Marketplace から自動で更新されます。手動で入れる場合は .vsix をダウンロードし、VS Code の「Extensions: Install from VSIX...」でインストールしてください。",
    );
  }
  const firstCommit = `この版を最初に公開したコミット: ${args.commitSha}`;
  parts.push(
    args.product === "vscode"
      ? `${firstCommit}。同じ版で .vsix を差し替えた場合、ビルド元のコミットは添付ファイルの名前に付いています。`
      : firstCommit,
  );
  return parts.join("\n\n");
}

export function isHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
