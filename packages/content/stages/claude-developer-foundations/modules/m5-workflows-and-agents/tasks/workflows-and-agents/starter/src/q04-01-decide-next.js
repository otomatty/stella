// 問5 終わらない注文照会を直す
//
// 注文の配送状況を調べるエージェントです。Claude の応答が届くたびに `decideNext(history, response, limits)` を呼び、次に何をするか決めます。
// 1 ターンにツールを 1 件だけ呼ぶアプリです。`history` は過去のターンの `{ call, result }` の配列で、古い順です。`call` は `tool_use`、`result` は対応する `tool_result` です。`response` は今回の応答で、今回の実行結果はまだありません。
//
// 障害の報告
//
// > 注文 A-17 の配送状況を聞くと、照会中の表示が消えません。注文照会のサービスは保守中と聞きましたが、アプリからは途中で止まったことも分かりませんでした。
//
// 証拠
//
// ```text
// limits: maxTurns=8, maxConsecutiveFailures=3
// round 1: stop_reason=tool_use, get_order {"id":"A-17"} (toolu_1) → is_error=true, "保守中"
// round 2: stop_reason=tool_use, get_order {"id":"A-17"} (toolu_2) → is_error=true, "保守中"
// round 3: stop_reason=tool_use, get_order {"id":"A-17"} (toolu_3) → is_error=true, "保守中"
// round 4: stop_reason=tool_use, get_order {"id":"A-17"} (toolu_4) → is_error=true, "保守中"
// …
// round 14: stop_reason=tool_use, get_order {"id":"A-17"} (toolu_14) → is_error=true, "保守中"
// ```
//
// 直したあとの動き
//
// - 今回要求されたツールと同じ名前・入力での失敗が `limits.maxConsecutiveFailures` 回以上続いていたら、実行せずに `{ status: "incomplete", reason: "repeated-tool-error" }` を返します。入力は JSON の値として比べます。呼び出し ID とオブジェクトのキー順は比較に使いません。
// - 今回の応答を含めて `limits.maxTurns` に達し、まだツール実行が必要なら、`{ status: "incomplete", reason: "turn-limit" }` を返します。両方の上限に達したらターン数の理由を返します。
// - 上限に達していないときの `tool_use` では、これまでどおり `{ status: "continue", reason: null }` を返します。途中で成功したり、違うツールや入力で失敗したりすると、同じ失敗の連続は途切れます。
// - `end_turn` は最後のターンでも `{ status: "completed", reason: null }` を返します。
//
// 失敗は、対応する結果で `is_error` が true のときです。例の記録では、3 回目の失敗の直後に同じ要求が来たら次の照会を止めます。

export function decideNext(history, response, limits) {
  if (response.stop_reason === "end_turn") {
    return { status: "completed", reason: null };
  }
  if (response.stop_reason !== "tool_use") {
    return { status: "incomplete", reason: "unexpected-stop" };
  }
  void history;
  void limits;
  return { status: "continue", reason: null };
}
