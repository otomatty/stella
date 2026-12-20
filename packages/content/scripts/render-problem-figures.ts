/**
 * 教材執筆用。配布アプリでは Mermaid もブラウザーも実行しない。
 * bun run --filter=@stella/content figures:render [ステージslug] [--force]
 */
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, type Page } from "playwright";
import {
  checkFigurePng,
  listStatementFiles,
  parseStatementMarkdown,
  renderedFigureName,
} from "../src/problem-statements.js";

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL("../stages/", import.meta.url));
const force = process.argv.includes("--force");
const targets = process.argv.slice(2).filter((arg) => arg !== "--force");

function dirs(parent: string): string[] {
  if (!existsSync(parent)) return [];
  if (lstatSync(parent).isSymbolicLink()) throw new Error(`リンクは使えません: ${parent}`);
  return readdirSync(parent, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function* statements() {
  const stages = dirs(root);
  for (const slug of targets)
    if (!stages.includes(slug)) throw new Error(`不明なステージ: ${slug}`);
  for (const slug of targets.length ? targets : stages) {
    const modules = join(root, slug, "modules");
    for (const unit of dirs(modules)) {
      const tasks = join(modules, unit, "tasks");
      for (const task of dirs(tasks)) {
        const dir = join(tasks, task, "statements");
        if (!existsSync(dir)) continue;
        const files = listStatementFiles(dir);
        for (const file of files) {
          if (!file.endsWith(".md")) continue;
          const id = file.slice(0, -3);
          const { figures } = parseStatementMarkdown(readFileSync(join(dir, file), "utf8"));
          for (const [index, figure] of figures.entries()) {
            if (!("mermaid" in figure)) continue;
            const old = [...files].filter((name) =>
              name.startsWith(`rendered/${id}-${index + 1}-`),
            );
            if (old.length > 1) throw new Error(`重複した生成物を確認してください: ${dir}/${file}`);
            yield { dir, id, index, source: figure.mermaid, previous: old[0] };
          }
        }
      }
    }
  }
}

// 日本語フォントをパッケージから埋め込む。画像の生成中はネットワークを一切使わない。
async function prepare(page: Page) {
  const css = require.resolve("@fontsource/noto-sans-jp/500.css");
  const fonts = readFileSync(css, "utf8").replace(
    /src: url\(\.\/(files\/[a-z0-9-]+\.woff2)\)[^;]+;/g,
    (_, name) =>
      `src: url(data:font/woff2;base64,${readFileSync(join(dirname(css), name)).toString("base64")}) format("woff2");`,
  );
  await page.route("**/*", (route) => route.abort());
  await page.setContent(
    '<!doctype html><html lang="ja"><style>body{margin:0;color:#172743}main{display:inline-block;background:#fff;padding:18px}svg{display:block}</style><main></main></html>',
  );
  await page.addStyleTag({ content: fonts });
  await page.addScriptTag({ path: require.resolve("mermaid/dist/mermaid.min.js") });
  await page.evaluate(() => {
    const mermaid = (window as unknown as { mermaid: typeof import("mermaid").default }).mermaid;
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      imageLabels: false,
      theme: "base",
      fontFamily: "Noto Sans JP",
      deterministicIds: true,
      deterministicIDSeed: "stella",
      themeVariables: {
        fontSize: "18px",
        primaryColor: "#eaf3ff",
        primaryTextColor: "#162741",
        primaryBorderColor: "#326294",
        lineColor: "#456989",
        secondaryColor: "#e3f6f1",
        tertiaryColor: "#f9fbfd",
        edgeLabelBackground: "#ffffff",
      },
      flowchart: {
        useMaxWidth: false,
        curve: "linear",
        nodeSpacing: 26,
        rankSpacing: 42,
        padding: 14,
        wrappingWidth: 320,
      },
    });
  });
}

async function render(page: Page, source: string) {
  await page.evaluate(async (text) => {
    const mermaid = (window as unknown as { mermaid: typeof import("mermaid").default }).mermaid;
    await document.fonts.load('500 18px "Noto Sans JP"', text);
    const root = document.querySelector("main");
    if (!root) throw new Error("図の描画先がありません");
    root.replaceChildren();
    const { svg } = await mermaid.render("problem", text);
    root.innerHTML = svg;
    await document.fonts.ready;
    const drawing = root.querySelector("svg");
    if (!drawing || drawing.querySelector("a,script,foreignObject,image"))
      throw new Error("図の構造が不正です");
    const { width, height } = drawing.viewBox.baseVal;
    const scale = Math.min(1.35, 1100 / width, 740 / height);
    if (!width || !height || scale < 0.75) throw new Error("図を小さく分けてください");
    drawing.style.maxWidth = "none";
    drawing.setAttribute("width", String(Math.ceil(width * scale)));
    drawing.setAttribute("height", String(Math.ceil(height * scale)));
  }, source);
  return page.locator("main").screenshot({ type: "png", animations: "disabled" });
}

const pending = [...statements()].filter(
  ({ dir, id, index, source, previous }) =>
    force ||
    !previous ||
    previous !== renderedFigureName(id, index, source, readFileSync(join(dir, previous))),
);
if (pending.length) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      deviceScaleFactor: 2,
      viewport: { width: 1200, height: 800 },
      serviceWorkers: "block",
    });
    await prepare(page);
    for (const { dir, id, index, source, previous } of pending) {
      console.log(`${dir}/${id}.md 図${index + 1}`);
      const png = await render(page, source);
      checkFigurePng(png, id);
      const name = renderedFigureName(id, index, source, png);
      if (name === previous) continue;
      mkdirSync(join(dir, "rendered"), { recursive: true });
      writeFileSync(join(dir, name), png, { flag: "wx" });
      // 同じ問題・位置に対応する自動生成 PNG だけを入れ替える。
      if (previous) unlinkSync(join(dir, previous));
    }
  } finally {
    await browser.close();
  }
}
console.log(`Mermaid の図を${pending.length}点生成しました`);
