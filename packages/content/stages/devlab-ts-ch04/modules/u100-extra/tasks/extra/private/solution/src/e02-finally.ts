// 問題
// try-catch に finally を付けると、例外が出ても出なくても、最後に必ず実行される処理を書けます。
// ファイルを開いたら必ず閉じる、のような「後片付け」に使います。
//
// processAll(inputs) を書いてください。引数は readonly string[]。
// それぞれの文字列を JSON.parse で読み、結果が数値なら合計に足す。
// - 読めたが数値でなければ、"数値ではありません: <input>" の Error を投げ、それを catch して、その message を errors に足す
// - JSON として読めなければ、"読めません: <input>" を errors に足す
// - 成功しても失敗しても、finally で log に "done: <input>" を足す
// 戻り値は { total: number; errors: string[]; log: string[] }
//
// 例: processAll(["1", "x", '"a"', "2"])
//     → { total: 3,
//         errors: ["読めません: x", '数値ではありません: "a"'],
//         log: ["done: 1", "done: x", 'done: "a"', "done: 2"] }
export function processAll(inputs: readonly string[]): {
  total: number;
  errors: string[];
  log: string[];
} {
  let total = 0;
  const errors: string[] = [];
  const log: string[] = [];
  for (const input of inputs) {
    try {
      let value: unknown;
      try {
        value = JSON.parse(input);
      } catch {
        throw new Error(`読めません: ${input}`);
      }
      if (typeof value !== "number") {
        throw new Error(`数値ではありません: ${input}`);
      }
      total += value;
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    } finally {
      log.push(`done: ${input}`);
    }
  }
  return { total, errors, log };
}

export function runUntilEnd(lines: readonly string[]): {
  total: number;
  errors: string[];
  log: string[];
} {
  const inputs: string[] = [];
  for (const line of lines) {
    const text = line.trim();
    if (text === "END") {
      break;
    }
    if (text !== "") {
      inputs.push(text);
    }
  }
  return processAll(inputs);
}
