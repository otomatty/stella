import type { Choice } from "./ui";

export const choices: Choice[] = [
  { id: "A", lines: ["入口のふるい分けを、", "もう一度かける"] },
  { id: "B", lines: ["出口で、送り先を", "許可リストに絞る"] },
  { id: "C", lines: ["外の文章を、tool_result に", "入れておく"] },
];
export const CORRECT = 1;
export const QUESTION = ["指示が処理まで届いても、", "注文情報が外へ出ない守りは？"];
