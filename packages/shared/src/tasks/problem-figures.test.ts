import { describe, expect, it } from "vitest";
import { parsePublicTaskBundle } from "./catalog.js";
import { requiredExtensionVersion } from "./extension-compat.js";
import { parseTaskManifest, type TaskManifest } from "./manifest.js";
import { problemFingerprints } from "./problems.js";
import {
  isProblemPng,
  MAX_PROBLEM_FIGURE_BYTES,
  problemFigurePath,
  readProblemFigures,
  statementParts,
  verifiedProblemPng,
} from "./problem-figures.js";

const png =
  "iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/qH1jAAAAEklEQVR4AWP8DwQMSICJAQ0AAH3oBACtexrhAAAAAElFTkSuQmCC";
const sha256 = "4020d9621b41bb13b0d09ed7de00dad95ca28235974d749980ba2f37aa00bd6b";
const path = problemFigurePath(sha256);
const figure = { offset: 4, alt: "1人に2件の注文", sha256 };
const problem = { id: "q01", title: "顧客", folder: true, statement: "依頼\n\n入力" } as const;
const task = {
  schemaVersion: 1,
  id: "sql-join/u02-inner/inner",
  title: "注文",
  kind: "basic",
  runner: "db",
  problems: [{ ...problem, figures: [figure] }],
  submit: { files: ["src/*/answer.sql"] },
  protected: ["tests/**"],
  checks: { lint: false, format: false },
} satisfies TaskManifest;

describe("問題文の図", () => {
  it("段落の手前・途中・末尾で図を挟み、改行も残す", () => {
    const first = { ...figure, offset: 0 };
    const last = { ...figure, offset: 6 };
    const images = readProblemFigures([first, figure, last], problem.statement);
    expect(statementParts(problem.statement, images ?? [])).toEqual([
      first,
      "依頼\n\n",
      figure,
      "入力",
      last,
    ]);
    expect(statementParts(problem.statement)).toEqual([problem.statement]);
    expect(requiredExtensionVersion(task)).toBe("0.23.0");
    expect(requiredExtensionVersion({ ...task, problems: [problem] })).toBe("0.19.0");
  });
  it.each(
    [
      [],
      [{ ...figure, offset: 1 }],
      [{ ...figure, offset: 7 }],
      [{ ...figure, offset: -1 }],
      [{ ...figure, sha256: "../private" }],
      [{ ...figure, alt: " " }],
      [{ ...figure, alt: "a".repeat(241) }],
      [figure, { ...figure, offset: 0 }],
      [figure, figure, figure, figure],
    ].map((figures) => ({ figures })),
  )("不正な図を受理しない ($figures)", ({ figures }) => {
    expect(parseTaskManifest({ ...task, problems: [{ ...problem, figures }] }).ok).toBe(false);
  });
  it("図を提出・保護の対象に含めない", () => {
    expect(parseTaskManifest({ ...task, protected: ["**"] }).ok).toBe(false);
    expect(parseTaskManifest({ ...task, submit: { files: ["**"] } }).ok).toBe(false);
  });
  it("参照と配布が一致したファイルだけを許す", () => {
    const raw = { manifest: task, files: { [path]: png }, contentHash: "a".repeat(64) };
    expect(parsePublicTaskBundle(raw).manifest.problems[0].figures).toEqual([figure]);
    expect(() => parsePublicTaskBundle({ ...raw, files: {} })).toThrow("図");
    expect(() => problemFigurePath("../private")).toThrow();
    for (const extra of [
      "problem-media/a.svg",
      "Problem-Media/run.js",
      problemFigurePath("1".repeat(64)),
    ])
      expect(() =>
        parsePublicTaskBundle({ ...raw, files: { ...raw.files, [extra]: png } }),
      ).toThrow();
  });
  it("PNG の形式・寸法・ハッシュを確かめる", async () => {
    const bytes = Buffer.from(png, "base64");
    expect(await verifiedProblemPng(bytes, sha256)).toBe(true);
    expect(await verifiedProblemPng(bytes, "0".repeat(64))).toBe(false);
    expect(isProblemPng(bytes.subarray(0, 58))).toBe(false);
    expect(isProblemPng(Buffer.concat([bytes, Buffer.alloc(MAX_PROBLEM_FIGURE_BYTES)]))).toBe(
      false,
    );
    bytes.writeUInt32BE(2401, 16);
    expect(isProblemPng(bytes)).toBe(false);
  });
  it("図の追加は合格に影響せず、採点に関わる変更は引き継がない", async () => {
    const files = { "src/q01/answer.sql": btoa(""), "tests/q01.test.ts": btoa("test") };
    const old = await problemFingerprints({ ...task, problems: [problem] }, files);
    const withImage = { ...files, [path]: png };
    expect(await problemFingerprints(task, withImage)).toEqual(old);
    const rewritten = { ...task, problems: [{ ...task.problems[0], statement: "条件\n\n入力" }] };
    expect(await problemFingerprints(rewritten, withImage)).not.toEqual(old);
    for (const changed of [
      "tests/q01.test.ts",
      "tests/data.json",
      "src/shared/example.png",
      "src/q01/answer.sql",
    ])
      expect(await problemFingerprints(task, { ...withImage, [changed]: png })).not.toEqual(old);
  });
});
