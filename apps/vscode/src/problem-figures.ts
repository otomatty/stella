import {
  MAX_PROBLEM_FIGURE_BYTES,
  type ProblemFigure,
  problemFigurePath,
  verifiedProblemPng,
} from "@stella/shared/tasks/problem-figures";
import { readFileInRoot } from "./runner/files.js";

/** いま表示する問題だけを読む。ディスク上の manifest も画像も信用しない。 */
export async function loadProblemFigures(root: string, figures: readonly ProblemFigure[]) {
  const images = new Map<string, Buffer>();
  await Promise.all(
    figures.map(async ({ sha256 }) => {
      try {
        const bytes = await readFileInRoot(
          root,
          problemFigurePath(sha256),
          MAX_PROBLEM_FIGURE_BYTES,
        );
        if (await verifiedProblemPng(bytes, sha256)) images.set(sha256, bytes);
      } catch {
        // 更新中に画像がなくても、問題文・確認・提出はそのまま使える。
      }
    }),
  );
  return images;
}
