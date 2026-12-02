// 問1 指示と資料をタグで分ける
//
// 手引きについて答えるアシスタントのプロンプトを、XML のタグで区切って組み立ててください。
//
// `buildTaggedPrompt(input)`
//
// `input` の値から、プロンプトの文字列を作ります。
//
// | 値 | 中身 |
// | --- | --- |
// | `documents` | 資料の配列。1 件は `{ source, content }`(出どころと本文)。空のこともある |
// | `examples` | 例の配列。1 件は `{ question, answer }`。空のこともある |
// | `instructions` | 指示の文 |
// | `question` | 質問の文 |
//
// - 次の順に、節を空行(`\n\n`)でつなぎます。資料を先頭に、質問を最後に置きます。
//   1. `<documents>`: 資料を 1 件ずつ `<document index="番号">` で包みます。番号は 1 から数えます。中に `<source>` と `<document_content>` を入れます
//   2. `<examples>`: 例を 1 件ずつ `<example>` で包みます。中に `<question>` と `<answer>` を入れます
//   3. `<instructions>`: 指示の文
//   4. `<question>`: 質問の文
// - 資料がなければ `<documents>` の節を、例がなければ `<examples>` の節を入れません。
// - タグは 1 行に 1 つ書き、中身はタグの次の行に書きます。同じ節の中の行は `\n` でつなぎます。
// - 受け取った配列は書き換えません。
//
// 資料が 1 件、例が 1 件のときは、次の文字列になります。
//
// ```xml
// <documents>
// <document index="1">
// <source>
// 就業規則.pdf
// </source>
// <document_content>
// 交通費は翌月 5 日までに申請する。
// </document_content>
// </document>
// </documents>
//
// <examples>
// <example>
// <question>
// 領収書は要りますか？
// </question>
// <answer>
// 要ります。
// </answer>
// </example>
// </examples>
//
// <instructions>
// 資料だけを根拠に、答えを answer のタグの中に書いてください。
// </instructions>
//
// <question>
// 交通費の申請の締め切りはいつですか？
// </question>
// ```

/**
 * 資料・例・指示・質問を、XML のタグで区切ったプロンプトにする。
 * @param {{ documents: { source: string, content: string }[], examples: { question: string, answer: string }[], instructions: string, question: string }} input
 * @returns {string}
 */
export function buildTaggedPrompt(input) {
  const documents = input.documents.map((doc) => doc.content).join("\n");
  return `${input.question}\n${input.instructions}\n${documents}`;
}
