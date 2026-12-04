---
title: 照会結果を呼び出し元へ返す
sourceRefs: [SRC-claude-docs-handle-tool-calls-20261031]
---

## 知識問題

### Q1. 市民ホールのチームは、会場の開放時刻を照会し、Claude が利用者向けの案内を作る機能を実装しています。アプリは時刻を取得できましたが、照会結果を送ったあとの応答で再び照会を求められました。前後の記録を照らし合わせると、送信する会話は次のようになっていました。取得済みの時刻を今回のツール呼び出しの結果として渡すには、次のリクエストをどう変えますか。
<!-- kind: single; skills: claude-tool-use, claude-messages-request, claude-stop-reason; exam: D2.1 -->

```text
Claude の応答: stop_reason="tool_use"
content: [{type:"tool_use", id:"toolu_19", name:"lookup_hours", input:{room:"R3"}}]
アプリの照会結果: "18:30"
次の messages の末尾（元の質問に続く）:
  {role:"user", content:"R3 の照会結果は18:30です"}
```

- A. 元の質問に時刻の見本を足し、回答前に照会結果を使うよう強く指示する
- B. 今回の結果を system に追記し、元の質問を末尾の user として送る
- C. 照会後はアプリで時刻を定型文に埋め込み、Claude の次の応答を省く
- D. 照会応答を履歴に足し、toolu_19 を指す tool_result で時刻を返す

<details>
<summary>解答</summary>

**D** — `stop_reason: tool_use` の応答には、Claude が求めた照会が `id: toolu_19` として入っています。元の会話に応答の `content` を `assistant` として加え、直後の `user` に `tool_use_id: toolu_19` と時刻を持つ `tool_result` を置くと、Claude は結果を対応する照会に結び付けて続けられます。

- 「元の質問に時刻の見本を足し」: 照会結果の使い方をモデルが理解していない場合、見本は案内の書き方を伝える手段になります。質問を詳しくしても、18:30 がすでに実行した `toolu_19` の結果であることは表現できません。
- 「今回の結果を system に追記し」: 会話全体の前提として時刻を明示すれば、モデルは案内を書く材料を読めます。`system` の文からは、どの照会に対する結果かを `tool_use_id` で結び付けられません。
- 「アプリで時刻を定型文に埋め込み」: 時刻だけならアプリでもすぐに案内を作れます。Claude が利用者向けの案内を作る処理を省くため、今回のツール呼び出しに結果を返して会話を続けることはできません。

D2.1 Messages APIの仕組み ／ 復習: 4-1-2「結果を返す」

</details>
