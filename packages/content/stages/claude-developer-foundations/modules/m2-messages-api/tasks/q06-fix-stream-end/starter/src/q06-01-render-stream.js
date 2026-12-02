// 問1 途中で切れた回答を完了と表示するのを直す
//
// 問い合わせ画面が、受け取った回答を途中で「完了」と表示しています。障害の報告とイベントの記録から原因を調べ、`renderStream(events)` を直してください。
//
// 障害の報告
//
// 窓口の利用者から「受け取り場所は、と表示したところで完了になり、肝心の場所が分かりません」と連絡がありました。受信側で控えたイベントの記録から、時刻と使用量を省いた抜粋です。
//
// | 順番 | イベントの抜粋                                                                                       |
// | ---- | ---------------------------------------------------------------------------------------------------- |
// | 1    | `{"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"受け取り場所は、"}}`   |
// | 2    | `{"type":"content_block_stop","index":0}`                                                            |
// | 3    | `{"type":"content_block_start","index":1,"content_block":{"type":"text","text":""}}`                 |
// | 4    | `{"type":"content_block_delta","index":1,"delta":{"type":"text_delta","text":"北口の案内所です。"}}` |
// | 5    | `{"type":"content_block_stop","index":1}`                                                            |
// | 6    | `{"type":"message_delta","delta":{"stop_reason":"end_turn","stop_sequence":null}}`                   |
// | 7    | `{"type":"message_stop"}`                                                                            |
//
// 別の問い合わせでは、本文の差分のあとに混雑を示す `error` が記録されていましたが、画面はその場合も「完了」を表示しました。
//
// 直したあとの動き
//
// `events` は 1 件の応答のイベントを受信順に並べた配列です。戻り値の形は `{ text, status, detail }` です。
//
// - `content_block_delta` のうち `text_delta` の `text` を届いた順につなぎます。`thinking_delta` と `input_json_delta` は読み飛ばします。ブロックが閉じても次のイベントへ進みます。
// - `message_delta` の `delta.stop_reason` に値が届いたら控え、`message_stop` を受け取った時点で下の表の状態を返します。
// - 途中で `error` を受け取ったら、その時点までの本文と `status: "failed"`、`detail` に `error.type` を返します。
// - `message_stop` も `error` も届かずに配列が終わったら、その時点までの本文と `status: "interrupted"`、`detail: null` を返します。
// - `ping` と知らない種類のイベントは読み飛ばします。
//
// | 停止理由                                      | `status`      | `detail`                                    |
// | --------------------------------------------- | ------------- | ------------------------------------------- |
// | `end_turn`、`stop_sequence`                   | `"complete"`  | `null`                                      |
// | `max_tokens`、`model_context_window_exceeded` | `"truncated"` | `null`                                      |
// | `refusal`                                     | `"refused"`   | `null`                                      |
// | それ以外                                      | `"unknown"`   | 届いた停止理由。値が届いていなければ `null` |
//
// 上の記録では `{ text: "受け取り場所は、北口の案内所です。", status: "complete", detail: null }` を返します。修正は受信処理に絞ります。

export function renderStream(events) {
  let text = "";
  for (const event of events) {
    switch (event.type) {
      case "content_block_delta":
        if (event.delta.type === "text_delta") text += event.delta.text;
        break;
      case "content_block_stop":
        return { text, status: "complete", detail: null };
      case "message_start":
      case "content_block_start":
      case "message_delta":
      case "message_stop":
      case "ping":
      case "error":
        break;
      default:
        throw new Error(`知らないイベント: ${event.type}`);
    }
  }
  return { text, status: "complete", detail: null };
}
