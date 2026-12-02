// 問1 評価のセットで比べる
//
// 問い合わせを分類するプロンプトを直すたびに、良くなったかどうかを数字で確かめられるようにします。評価のセットを回して合格率を出す関数と、変更の前と後を比べる関数を作ってください。いまの実装は、最初の 3 件しか回さず、比べるときも合格率の差しか見ていません。
//
// 作るもの
//
// 評価のケースは `{ id, input, expected }` の配列です。
//
// `exactMatch(output, testCase)`
//
// コードで採点する関数です。`output` と `testCase.expected` を、どちらも前後の空白と改行を除いてから比べ、完全に一致すれば `true` を返します。
//
// `runEval(cases, generate, grade)`
//
// | 値 | 中身 |
// | --- | --- |
// | `cases` | 評価のケースの配列 |
// | `generate` | 入力を受け取り、答えを返す関数(`async`)。評価する仕組みそのもの。テストでは偽の関数を渡す |
// | `grade` | `(output, testCase)` を受け取り、合格なら `true` を返す採点の関数(`async` でもよい) |
//
// - すべてのケースを、配列の順に 1 件ずつ回します。`generate(testCase.input)` の答えを `grade` で採点します。
// - `generate` が例外を投げたケースは、`{ id, pass: false, output: null, error: 例外の内容 }` にして、残りのケースを回し続けます(`error` は、`Error` ならその `message`)。
// - `{ total: ケースの数, passed: 合格の数, rate: passed / total, results }` を返します。`results` は、ケースの順の `{ id, pass, output }`(失敗したケースは `error` も)です。
// - ケースが空なら、エラーにします。ケースの `id` が重なっていたら、どのケースも回さずに、その `id` を含むメッセージの `Error` を投げます。
//
// `compareRuns(before, after)`
//
// 同じ評価のセットで回した、変更の前(`before`)と後(`after`)の `runEval` の結果を比べます。
//
// - 前と後で、ケースの `id` の集まりが同じでなければ、比べずにエラーにします(並びは違ってもよい)。
// - `{ before: 前の合格率, after: 後の合格率, delta: after - before, regressions, fixes }` を返します。
//   - `regressions`: 前は合格で、後は不合格のケースの `id`
//   - `fixes`: 前は不合格で、後は合格のケースの `id`
//   - どちらも、前の結果の `results` の順に並べます。
//
// ```js
// const diff = compareRuns(await runEval(cases, oldPrompt, exactMatch), await runEval(cases, newPrompt, exactMatch));
// // 合格率は同じでも、悪化したケースがあれば regressions に出る
// // => { before: 0.75, after: 0.75, delta: 0, regressions: ["c4"], fixes: ["c3"] }
// ```

/**
 * 前後の空白を除いて、期待する答えと完全に一致するかを採点する。
 * @param {string} output 生成した答え
 * @param {{ expected: string }} testCase 評価のケース
 * @returns {boolean}
 */
export function exactMatch(output, testCase) {
  return output === testCase.expected;
}

/**
 * 評価のケースを順に回し、合格の数と合格率を出す。
 * @param {{ id: string, input: string, expected: string }[]} cases 評価のケース
 * @param {(input: string) => Promise<string>} generate 答えを作る関数 (評価する仕組み)
 * @param {(output: string, testCase: object) => boolean | Promise<boolean>} grade 採点の関数
 * @returns {Promise<{ total: number, passed: number, rate: number, results: { id: string, pass: boolean, output: string | null, error?: string }[] }>}
 */
export async function runEval(cases, generate, grade) {
  const results = [];
  for (const testCase of cases.slice(0, 3)) {
    const output = await generate(testCase.input);
    results.push({ id: testCase.id, pass: grade(output, testCase), output });
  }
  const passed = results.filter((result) => result.pass).length;
  return {
    total: results.length,
    passed,
    rate: passed / results.length,
    results,
  };
}

/**
 * 同じ評価のセットで、変更の前と後を比べる。
 * @param {{ rate: number, results: { id: string, pass: boolean }[] }} before 変更の前の結果
 * @param {{ rate: number, results: { id: string, pass: boolean }[] }} after 変更の後の結果
 * @returns {{ before: number, after: number, delta: number, regressions: string[], fixes: string[] }}
 */
export function compareRuns(before, after) {
  return {
    before: before.rate,
    after: after.rate,
    delta: after.rate - before.rate,
    regressions: [],
    fixes: [],
  };
}
