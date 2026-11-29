import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { sceneBoardName, type Issue, type VideoStoryboard } from "../../src/video-storyboard.js";
import { motionText } from "./video-source-evidence.js";

const HAN_COMPOUNDS = [
  "出版",
  "版画",
  "版権",
  "図版",
  "版元",
  "絶版",
  "活版",
  "木版",
  "製版",
  "版下",
  "版面",
] as const;
const HAN_COMPOUND_PATTERN = new RegExp(HAN_COMPOUNDS.join("|"), "g");

/** 表示・読み上げの項目だけを検査する。制作メモ・引用・素材の識別子は含めない。 */
export function checkVideoWording(topic: string, sb: VideoStoryboard): Issue[] {
  const issues: Issue[] = [];
  const level = sb.summary === undefined ? "warning" : "error";
  const check = (value: string | undefined, path: string) => {
    if (value === undefined) return;
    // 元の位置を保ち、抜粋には除外した熟語も残す。
    const masked = value.replace(HAN_COMPOUND_PATTERN, (word) => " ".repeat(word.length));
    const index = masked.indexOf("版");
    if (index < 0) return;
    const before = Array.from(value.slice(0, index));
    const after = Array.from(value.slice(index + 1));
    const excerpt = `${before.length > 10 ? "…" : ""}${before.slice(-10).join("")}版${after.slice(0, 10).join("")}${after.length > 10 ? "…" : ""}`;
    issues.push({ level, path, message: `「版」は「バージョン」と書いてください: ${excerpt}` });
  };
  const strings = (value: unknown, path: string) => {
    if (typeof value === "string") check(value, path);
    else if (Array.isArray(value))
      value.forEach((item, i) => {
        strings(item, `${path}[${i}]`);
      });
    else if (value && typeof value === "object")
      for (const [key, item] of Object.entries(value)) strings(item, `${path}.${key}`);
  };

  strings(sb.summary, "summary");
  for (const [name, board] of Object.entries(sb.boards ?? {})) {
    const scenes = sb.scenes.filter((scene) => sceneBoardName(scene) === name).map((s) => s.id);
    const path = `boards.${name}${scenes.length ? ` (scenes: ${scenes.join(", ")})` : ""}`;
    for (const kind of ["nodes", "zones", "links"] as const)
      board[kind]?.forEach((item, i) => {
        check(item.label, `${path}.${kind}[${i}].label`);
      });
  }
  for (const scene of sb.scenes) {
    const path = `scenes.${scene.id}`;
    check(scene.title, `${path}.title`);
    scene.beats.forEach((beat, i) => {
      const at = `${path}.beats[${i}]`;
      check(beat.say, `${at}.say`);
      check(beat.speech, `${at}.speech`);
      strings(beat.term, `${at}.term`);
      strings(beat.dialog, `${at}.dialog`);
    });
    if (scene.kind === "code") {
      strings(scene.code, `${path}.code`);
      if (scene.panel?.kind === "calls") strings(scene.panel.rows, `${path}.panel.rows`);
      else if (scene.panel?.kind === "values" || scene.panel?.kind === "numberLine")
        strings(scene.panel.items, `${path}.panel.items`);
      scene.beats.forEach((beat, i) => {
        const at = `${path}.beats[${i}]`;
        strings(beat.part, `${at}.part`);
        strings(beat.classify, `${at}.classify`);
        strings(beat.set, `${at}.set`);
        check(beat.calc?.expr, `${at}.calc.expr`);
        check(beat.calc?.result, `${at}.calc.result`);
        check(beat.plot?.label, `${at}.plot.label`);
        check(beat.snap?.label, `${at}.snap.label`);
        strings(beat.figure?.tag, `${at}.figure.tag`);
      });
    } else if (scene.kind === "view") {
      scene.beats.forEach((beat, i) => {
        beat.label?.forEach((label, j) => {
          check(label.text, `${path}.beats[${i}].label[${j}].text`);
        });
      });
    } else if (scene.kind !== "motion") {
      scene.beats.forEach((beat, i) => {
        strings(beat.tag, `${path}.beats[${i}].tag`);
      });
    }
  }
  // 共用する lib も一度だけ調べる。sources の有無にかかわらず、トピック内を対象にする。
  for (const file of globSync("motions/**/*", { cwd: topic }).sort()) {
    if (!/\.[cm]?[jt]sx?$/i.test(file)) continue;
    for (const text of motionText(readFileSync(join(topic, file), "utf8")))
      check(text, file.replaceAll("\\", "/"));
  }
  return issues;
}
