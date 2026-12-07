import type { Choice } from "./ui";

export const choices: Choice[] = [
  { id: "A", lines: ["共有の許可リストのまま、", "送った後の記録を調べる"] },
  { id: "B", lines: ["要約用の許可リストを分けて、", "送る前に照合する"] },
  { id: "C", lines: ["要約の指示に、使ってよい宛先を", "書いておく"] },
];
export const CORRECT = 1;
export const QUESTION = ["要約から example.com への", "送信を、送る前に止めるには？"];
