// 問4 校閲結果が途中で切れるのを直す
//
// 社内報の原稿を Claude で校閲するアプリです。buildParams(job) が送信する本文を作り、readResult(response) が編集者に渡す結果を作ります。実行記録から、送信側と受信側のどこを直すか調べてください。
//
// 障害の報告
//
// > 特集号の原稿を念入りに確認する設定に変えました。「見出しを『」の途中で表示が終わるのに、画面には「校閲完了」と出ます。同じ原稿をいつもの設定で送ったときは、指摘が最後まで表示されました。
//
// 証拠（この課題用の実行記録）
//
// ```text
// job.id=proof-27 以前の実行
// model=claude-opus-5-5 output_config.effort=medium max_tokens=4096
// usage.output_tokens=2810 stop_reason=end_turn displayedTextLength=118
//
// job.id=proof-27 障害時の実行
// model=claude-opus-5-5 output_config.effort=high max_tokens=4096
// usage.output_tokens=4096 stop_reason=max_tokens displayedTextLength=5
// displayedText=見出しを『 status=complete
// ```
//
// 直したあとの動き
//
// - buildParams(job) は job.effort が medium なら max_tokens を 4096、high なら 8192 にします。この 2 つはアプリで決めた値です。job の入力は effort と text（原稿）を持ちます。
// - モデル、校閲の指示、原稿の渡し方はそのままにします。job.effort は output_config.effort に入れます。
// - readResult(response) は text ブロックだけを順につなぎ、{ status, text } を返します。
// - stop_reason が end_turn なら status は "complete"、max_tokens なら "incomplete" です。未完了でも、受け取った本文は text に残します。この課題で扱う停止理由はこの 2 種類です。
//
// 応答が `max_tokens` で止まり、まだ本文ブロックがない場合は `{ status: "incomplete", text: "" }` を返します。

export function buildParams(job) {
  return {
    model: "claude-opus-5-5",
    max_tokens: 4096,
    output_config: { effort: job.effort },
    system: "社内報を校閲し、直す箇所と理由を示してください。",
    messages: [{ role: "user", content: job.text }],
  };
}

export function readResult(response) {
  const text = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");
  return { status: "complete", text };
}
