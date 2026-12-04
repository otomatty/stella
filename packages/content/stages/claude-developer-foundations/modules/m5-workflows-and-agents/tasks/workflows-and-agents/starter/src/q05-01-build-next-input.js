// 問3 長い注文調査で条件が消えるのを直す
//
// 注文の遅配を調べるエージェントです。ページごとに注文を照合し、`buildNextInput(history, notes, budget)` で次の回に渡す資料を組み立てます。照会結果の原本は別に保存してあります。
//
// 障害の報告
//
// > 11 月の注文だけを対象にすると最初に決めました。照合を続けていたら、12 月分が報告書に混ざりました。前の回で確認済みだったページも、また調べ直していました。
//
// 証拠
//
// ```text
// budget=512（入力用のトークン見積もり）
// round 1: 候補=対話・指示60 + 作業メモ25 + ツール結果110 = 195、送信195
// round 2: 候補=対話・指示95 + 作業メモ25 + ツール結果450 = 570
// round 2: 送信=対話・指示55 + 作業メモ0 + ツール結果450 = 505
//   除外した先頭の発言「対象は 2026 年 11 月の注文だけです」
//   除外した作業メモ scope="2026 年 11 月の注文だけ", progress="1〜2 ページ確認済み。次は 3 ページ"
//   ツール結果の 1 行 {"orderId":"A-17","orderedOn":"2026-12-01","status":"遅配","warehouse":"東","packingNotes":"梱包手順の全文…"}
// round 2: 回答「12 月 1 日の注文 A-17 も集計しました。次は 1 ページから照合します」
// ```
//
// `history` は古い順です。発言・指示は `{ kind: "message", text, tokens }`、ツール結果は `{ kind: "tool-result", rows, tokens, selectedTokens }` です。
// `notes` は `{ scope, progress, tokens }` です。`tokens` はその項目の入力トークンの見積もりです。`selectedTokens` は注文番号・注文日・状態の 3 列に絞ったときの見積もりです。どちらも呼び出し元から渡されます。
//
// 直したあとの動き
//
// - ツール結果の `rows` は各行を `{ orderId, orderedOn, status }` に絞った写しを入れます。結果の `tokens` には `selectedTokens` の値を使います。
// - `notes` は調査の条件と進み具合を引き継ぐため、毎回そのまま入れます。渡された履歴やメモは書き換えません。
// - メモと、列を絞ったあとの履歴を合わせても上限を超えるときだけ、発言・指示を古い順に必要な分だけ外します。残った項目の順は保ちます。
// - 返り値はこれまでどおり `{ notes, history, estimatedTokens }` です。メモと絞ったツール結果だけでも収まらない場合は両方を残し、実際の合計を `estimatedTokens` に入れます。呼び出し元が上限を超えた入力の送信を止めます。
//
// 列を絞っただけで上限内に収まるときは、古い発言もすべて残します。残った入力の見積もりが上限ちょうどの場合も同じです。

export function buildNextInput(history, notes, budget) {
  const nextHistory = [...history];
  let estimatedTokens = nextHistory.reduce(
    (sum, entry) => sum + entry.tokens,
    notes.tokens,
  );
  let nextNotes = notes;

  if (estimatedTokens > budget) {
    nextNotes = null;
    estimatedTokens -= notes.tokens;
  }

  for (let index = 0; index < nextHistory.length && estimatedTokens > budget;) {
    const entry = nextHistory[index];
    if (entry.kind === "message") {
      nextHistory.splice(index, 1);
      estimatedTokens -= entry.tokens;
    } else {
      index++;
    }
  }

  return { notes: nextNotes, history: nextHistory, estimatedTokens };
}
