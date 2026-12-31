/**
 * 教材執筆用。配布アプリでは Mermaid もブラウザーも実行しない。
 * bun run --filter=@stella/content figures:render [ステージslug] [--force]
 */
import { spawnSync } from "node:child_process";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, type Page } from "playwright";
import {
  checkDiagramWebp,
  listTaskDiagramSources,
  renderedDiagramName,
} from "../src/problem-diagrams.js";
import {
  checkFigurePng,
  listStatementFiles,
  parseStatementMarkdown,
  renderedFigureName,
} from "../src/problem-statements.js";

const require = createRequire(import.meta.url);
const contentRoot = fileURLToPath(new URL("../", import.meta.url));
const root = join(contentRoot, "stages");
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

function* taskDirectories() {
  const stages = dirs(root);
  for (const slug of targets)
    if (!stages.includes(slug)) throw new Error(`不明なステージ: ${slug}`);
  for (const slug of targets.length ? targets : stages) {
    const modules = join(root, slug, "modules");
    for (const unit of dirs(modules)) {
      const tasks = join(modules, unit, "tasks");
      for (const task of dirs(tasks)) yield join(tasks, task);
    }
  }
}

function* statements(taskDirs: string[]) {
  for (const task of taskDirs) {
    const dir = join(task, "statements");
    if (!existsSync(dir)) continue;
    const files = listStatementFiles(dir);
    for (const file of files) {
      if (!file.endsWith(".md")) continue;
      const id = file.slice(0, -3);
      const { figures } = parseStatementMarkdown(readFileSync(join(dir, file), "utf8"));
      for (const [index, figure] of figures.entries()) {
        if (!("mermaid" in figure)) continue;
        const old = [...files].filter((name) => name.startsWith(`rendered/${id}-${index + 1}-`));
        if (old.length > 1) throw new Error(`重複した生成物を確認してください: ${dir}/${file}`);
        yield { dir, id, index, source: figure.mermaid, previous: old[0] };
      }
    }
  }
}

// 日本語フォントをパッケージから埋め込む。画像の生成中はネットワークを一切使わない。
function embeddedFonts(weight: 500 | 700) {
  const css = require.resolve(`@fontsource/noto-sans-jp/${weight}.css`);
  return readFileSync(css, "utf8").replace(
    /src: url\(\.\/(files\/[a-z0-9-]+\.woff2)\)[^;]+;/g,
    (_, name) =>
      `src: url(data:font/woff2;base64,${readFileSync(join(dirname(css), name)).toString("base64")}) format("woff2");`,
  );
}

async function prepare(page: Page) {
  const fonts = embeddedFonts(500);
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

async function prepareSvg(page: Page) {
  await page.route("**/*", (route) => route.abort());
  await page.setContent(
    '<!doctype html><html lang="ja"><style>body{margin:0;font:500 16px "Noto Sans JP"}body>svg{display:block}</style></html>',
  );
  await page.addStyleTag({ content: embeddedFonts(500) + embeddedFonts(700) });
}

type DiagramSource = ReturnType<typeof listTaskDiagramSources>[number];

async function renderSvg(page: Page, { sourceFile, diagram, art }: DiagramSource) {
  const images = Object.fromEntries(
    [...art].map(([name, bytes]) => [
      `art:${name}`,
      `data:image/webp;base64,${bytes.toString("base64")}`,
    ]),
  );
  await page.evaluate(
    async ({ diagram, images, sourceFile }) => {
      const svgNs = "http://www.w3.org/2000/svg";
      const xlinkNs = "http://www.w3.org/1999/xlink";
      const doc = new DOMParser().parseFromString(
        `<svg xmlns="${svgNs}" xmlns:xlink="${xlinkNs}">${diagram.svg}</svg>`,
        "image/svg+xml",
      );
      const root = doc.documentElement.firstElementChild as SVGSVGElement | null;
      if (!root || doc.querySelector("parsererror") || root.namespaceURI !== svgNs)
        throw new Error(`${sourceFile}: SVG の XML 構造が不正です`);
      root.style.setProperty("width", `${Math.ceil(diagram.width)}px`, "important");
      root.style.setProperty("height", `${Math.ceil(diagram.height)}px`, "important");
      for (const image of Array.from(root.querySelectorAll("image"))) {
        const href = image.getAttribute("href") ?? image.getAttributeNS(xlinkNs, "href");
        if (!href || !images[href])
          throw new Error(`${sourceFile}: image に挿絵の href が必要です`);
        image.removeAttributeNS(xlinkNs, "href");
        image.setAttribute("href", images[href]);
        image.style.setProperty("mix-blend-mode", "multiply", "important");
      }
      document.body.replaceChildren(root);
      const sample = root.textContent ?? "";
      await Promise.all([
        document.fonts.load('500 16px "Noto Sans JP"', sample),
        document.fonts.load('700 16px "Noto Sans JP"', sample),
        ...Object.values(images).map(async (url) => {
          const image = new Image();
          image.src = url;
          await image.decode();
        }),
      ]);
      await document.fonts.ready;
      const view = root.viewBox.baseVal;
      const base = root.getScreenCTM()?.inverse();
      if (!base) throw new Error(`${sourceFile}: viewBox を測れません`);
      for (const text of Array.from(root.querySelectorAll("text"))) {
        const transform = text.getScreenCTM();
        if (!transform) continue;
        const matrix = base.multiply(transform);
        const { x, y, width, height } = text.getBBox();
        const edges = [
          [x, y],
          [x + width, y],
          [x, y + height],
          [x + width, y + height],
        ];
        if (
          edges.some(([x, y]) => {
            const point = new DOMPoint(x, y).matrixTransform(matrix);
            const tolerance = 0.001;
            return (
              point.x < view.x - tolerance ||
              point.x > view.x + view.width + tolerance ||
              point.y < view.y - tolerance ||
              point.y > view.y + view.height + tolerance
            );
          })
        )
          throw new Error(
            `${sourceFile}: 文字が viewBox からはみ出しています: ${text.textContent}`,
          );
      }
    },
    { diagram, images, sourceFile },
  );
  const png = await page.locator("body > svg").screenshot({
    type: "png",
    animations: "disabled",
    omitBackground: true,
  });
  // ffmpeg は透過 WebP の RIFF サイズを出力先に戻って書く。
  const work = mkdtempSync(join(tmpdir(), "stella-problem-figure-"));
  try {
    const file = join(work, "figure.webp");
    const result = spawnSync(
      "ffmpeg",
      [
        "-hide_banner",
        "-nostdin",
        "-loglevel",
        "error",
        "-i",
        "pipe:0",
        "-frames:v",
        "1",
        "-c:v",
        "libwebp",
        "-quality",
        "90",
        file,
      ],
      { input: png },
    );
    if (result.error) throw result.error;
    if (result.status !== 0)
      throw new Error(`${sourceFile}: ffmpeg の変換に失敗しました
${result.stderr.toString()}`);
    const webp = readFileSync(file);
    checkDiagramWebp(webp, sourceFile);
    return webp;
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

const taskDirs = [...taskDirectories()];
const pending = [...statements(taskDirs)].filter(
  ({ dir, id, index, source, previous }) =>
    force ||
    !previous ||
    previous !== renderedFigureName(id, index, source, readFileSync(join(dir, previous))),
);
const pendingSvg = taskDirs
  .flatMap((dir) => listTaskDiagramSources(dir, contentRoot))
  .filter(
    ({ id, source, art, previous }) =>
      force ||
      !previous ||
      basename(previous) !== renderedDiagramName(id, source, art, readFileSync(previous)),
  );
if (pending.length || pendingSvg.length) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      deviceScaleFactor: 2,
      viewport: { width: 1200, height: 800 },
      serviceWorkers: "block",
    });
    if (pending.length) await prepare(page);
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
    if (pendingSvg.length) {
      await page.close();
      const svgPage = await browser.newPage({
        deviceScaleFactor: 2,
        viewport: { width: 1200, height: 800 },
        serviceWorkers: "block",
      });
      await prepareSvg(svgPage);
      for (const entry of pendingSvg) {
        const { id, sourceFile, source, art, previous } = entry;
        console.log(sourceFile);
        const webp = await renderSvg(svgPage, entry);
        const dir = join(dirname(sourceFile), "rendered");
        const file = join(dir, renderedDiagramName(id, source, art, webp));
        if (file === previous) continue;
        mkdirSync(dir, { recursive: true });
        writeFileSync(file, webp, { flag: "wx" });
        if (previous) unlinkSync(previous);
      }
    }
  } finally {
    await browser.close();
  }
}
console.log(`Mermaid の図を${pending.length}点生成しました`);
console.log(`SVG の図を${pendingSvg.length}点生成しました`);
