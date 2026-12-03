---
sourceRefs: [SRC-claude-code-agent-loop-20261031, SRC-claude-code-agent-loop-control-20261031, SRC-claude-code-agent-sdk-overview-20261031, SRC-claude-code-sdk-subagents-20261031, SRC-claude-code-sdk-subagents-create-20261031, SRC-claude-code-sdk-sessions-20261031, SRC-claude-sdk-hooks-20261118, SRC-claude-developer-guide-v11-20261118]
---
## 知識問題

### Q1. Agent SDK と Client SDK の違いとして正しいものはどれですか？
<!-- kind: single; skills: claude-agent-sdk; topic: t1-agent-loop -->

- A. Agent SDK はループを持ち、Client SDK ではアプリかツールランナーが回す
- B. ツールを実行できるのは Client SDK だけで、Agent SDK は文章だけを返す
- C. Agent SDK は Claude の API を使わず、ツールの結果だけで応答を作る

<details>
<summary>解答</summary>

**A** — Agent SDK は Claude Code のエージェントを組み込むライブラリで、最初から入っているツールや権限の確認も持っています。

</details>

### Q2. query の最後に届く ResultMessage の result を読む前に、確かめるものはどれですか？
<!-- kind: single; skills: claude-agent-sdk; topic: t1-agent-loop -->

- A. subtype が success であること
- B. session_id があること
- C. 使ったトークンが 0 でないこと

<details>
<summary>解答</summary>

**A** — result は success のときにしか入りません。error_max_turns などで止まったときは入っていません。

</details>

### Q3. 長く動くエージェントの費用を抑える設定として適切なものはどれですか？
<!-- kind: single; skills: claude-agent-sdk; topic: t1-agent-loop -->

- A. maxBudgetUsd で費用の上限を決める
- B. 何も設定しない(既定で上限がある)
- C. allowedTools を空にする

<details>
<summary>解答</summary>

**A** — maxTurns と maxBudgetUsd は、どちらも既定では上限がありません。費用の上限には、サブエージェントの分も含まれます。

</details>

### Q4. サブエージェントが受け取るものをすべて選んでください(fork ではない場合)。
<!-- kind: multiple; skills: claude-agent-sdk; topic: t2-subagents -->

- A. 自分の system と、呼び出すときのプロンプト
- B. プロジェクトの CLAUDE.md
- C. 親の会話の履歴とツールの結果
- D. 親の system

<details>
<summary>解答</summary>

**A, B** — 親の会話や system は受け取らないので、要る情報は呼び出すときのプロンプトに書きます。

</details>

### Q5. 前に分析したセッションの続きから修正を頼みたいです。適切な方法はどれですか？
<!-- kind: single; skills: claude-agent-sdk; topic: t3-sessions -->

- A. 控えておいた session_id を resume に渡す
- B. 新しく query を呼び、同じプロンプトを送る
- C. maxTurns を 0 にする

<details>
<summary>解答</summary>

**A** — 新しく query を呼ぶと、前の会話を持たずに始まります。元を残して別のやり方を試すなら fork を使います。

</details>

### Q6. 書店の注文窓口は、Agent SDK で未着の荷物を調べる機能を運用しています。担当者は、途中までの照会結果を残して、配達拠点の確認だけを続けたいと考えています。続行に使える追加ターンが承認された一方、同じフォルダーでは別の調査も終わっています。次の記録を踏まえ、未着案件の続きへ確実に進める処理はどれですか。
<!-- kind: single; skills: claude-agent-sdk; topic: t3-sessions, t1-agent-loop; exam: D1.2 -->

```text
未着 O-42: 配送業者を特定、配達拠点は未確認
ResultMessage: subtype="error_max_turns", session_id="s42"（略記）
その後の破損調査 O-81: subtype="success", session_id="s81"（略記）
保存状況: s42 と s81 の履歴は保存済み
```

- A. O-42 を中断と表示し、新しいセッションに配達拠点だけを確かめる依頼を送る
- B. O-42 を中断と記録し、承認されたターン数を設定して s42 を resume する
- C. O-42 を中断と記録し、ターン数を更新して同じフォルダーで continue する
- D. 配送業者が分かった時点で O-42 を調査済みにし、配達拠点は別の案件に分ける

<details>
<summary>解答</summary>

**B** — O-42 の結果は `error_max_turns` なので、完了として扱える最終回答はありません。保存済みの s42 を `resume` に指定すると、配送業者を特定した会話を引き継いで残りの調査を続けられます。

- 「新しいセッションに配達拠点だけを確かめる依頼」: 履歴を引き継げないときは新規の依頼で作業を再開できます。この依頼には既に特定した配送業者が含まれず、照会の過程も持ち越せません。
- 「同じフォルダーで continue する」: 同じフォルダーで最後に扱った作業を続けるときには便利です。ここで最新なのは s81 なので、別件の破損調査を再開します。
- 「O-42 を調査済みにし」: 配送業者を特定できたという進捗は担当者に伝えられます。配達拠点が未確認のまま調査済みにすると、回数上限による中断が完了扱いになります。

D1.2 Agent SDKによる構築とフック ／ 復習: 5-3-3「作業を再開する」・5-3-1「エージェントのループ」

</details>

### Q7. 書店の出荷係は、Agent SDK から呼ぶ出荷ツールを使って倉庫に出荷を依頼します。承認は荷物ごとに必要で、アプリは通常の出荷と通信失敗後の再試行を受け付けます。再試行の試験では、承認を取り消した荷物が次の経路で出荷されました。未承認の荷物を出荷する関数が呼ばれないことを最も直接に確かめる変更はどれですか。
<!-- kind: single; skills: claude-agent-sdk; topic: t1-agent-loop; exam: D1.2 -->

```text
荷物 P42: 初回は承認済み → 倉庫との通信に失敗
再試行前: P42 の承認を取り消し
通常経路: 承認を照合してから出荷関数を呼ぶ
再試行経路: 照合なし → P42 の出荷関数を1回呼び出し
```

- A. 再試行でも現在の承認を出荷関数の直前で照合し、取消後の呼び出しが0回か調べる
- B. 再試行でも出荷後に承認記録を照合し、未承認の出荷があれば担当者へ通知する
- C. 再試行の指示に承認の見直しを加え、完了のメッセージに承認の有無を載せる
- D. 再試行の回数を1回に制限し、通信失敗時に呼び出しが上限を超えないか調べる

<details>
<summary>解答</summary>

**A** — 記録では、承認を照合しない再試行経路から出荷関数が呼ばれています。再試行も実行前の照合を通すことで取消後の呼び出しを止め、テストでは関数の呼び出し回数を直接確かめられます。

- 「出荷後に承認記録を照合し」: 未承認の出荷を見つけ、事後対応に回せます。確認時には出荷関数がすでに呼ばれています。
- 「再試行の指示に承認の見直しを加え」: モデルが再確認する意図は伝えられます。関数を呼ぶ前の照合をアプリが強制しない限り、未承認でも呼べる経路は残ります。
- 「再試行の回数を1回に制限し」: 通信障害が続くときに呼び出しが増えるのを防げます。P42 は再試行1回目の呼び出しですでに出荷されており、回数を絞っても防げません。

D1.2 Agent SDKによる構築とフック ／ 復習: 5-3-1「エージェントのループ」

</details>
