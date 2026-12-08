import type { Choice } from "./parts";

export const choices: Choice[] = [
  { id: "A", lines: ["matcher に onFailure を", "block で指定する"] },
  { id: "B", lines: ["例外を記録して、", "空の結果を返す"] },
  { id: "C", lines: ["prompt に、検査できなければ", "止めると書く"] },
];
