---
sourceRefs: [SRC-claude-four-certs-20261031, SRC-claude-developer-guide-v11-ja-20261126, SRC-claude-docs-features-20261031, SRC-claude-docs-messages-20261031, SRC-claude-code-agent-sdk-overview-20261031, SRC-claude-developer-guide-v11-20261118, SRC-claude-docs-batch-usage-20261031, SRC-anthropic-agent-evals-20261118]
---
## 知識問題

### Q1. Developer: Foundations の説明として正しいものはどれですか？
<!-- kind: single; skills: claude-cert-exam-plan; topic: t1-developer-cert -->

- A. Claude でアプリを作るエンジニアの資格
- B. Claude を使う案件に関わる人全般の資格
- C. 大きな組織向けの上級の資格

<details>
<summary>解答</summary>

**A** — Developer: Foundations は、Claude でアプリを作るエンジニア向けの資格です。Claude を使う案件に広く関わる人向けには Associate、大規模な組織への導入を設計する人向けには Architect: Professional があります。

</details>

### Q2. 公式の発表で、Developer: Foundations の訓練に含まれるとされるものをすべて選んでください。
<!-- kind: multiple; skills: claude-cert-exam-plan; topic: t1-developer-cert -->

- A. Claude API
- B. ツール使用
- C. エージェント開発
- D. 営業資料の作り方

<details>
<summary>解答</summary>

**A, B, C** — 公式の発表は、Claude API・ツール使用・エージェント開発の訓練を含むと説明しています。

</details>

### Q3. 公式形式に合わせた 120 分の練習をします。複数の対応を選ぶ問題もあります。どう進めますか？
<!-- kind: single; skills: claude-cert-exam-plan; topic: t2-exam-format -->

- A. 採点されるのは 60 問なので、解きやすい 60 問に時間を使う
- B. 約 100 秒を目安に、各問に示された数の対応を選んで全問に答える
- C. まず全問で最もよい対応を 1 つ選び、時間が余れば指定された数まで選ぶ

<details>
<summary>解答</summary>

**B** — 採点の対象は見分けられないので、全問に答えます。選ぶ数は、各問の指示で確かめます。

</details>

### Q4. 結果は合格で、換算スコアは 735 でした。評価の分野は 60%、ツールの分野は 80% でした。結果をどう使いますか？
<!-- kind: single; skills: claude-cert-exam-plan; topic: t2-exam-format -->

- A. 735 を正答率 73.5% と読み、試験全体で間違えた問題数を計算する
- B. 評価の分野は 72% 未満なので、その分野だけ合格の基準に届かなかったと判断する
- C. 合否は換算スコアで確かめ、評価の分野を優先して復習する

<details>
<summary>解答</summary>

**C** — 合否は合計の換算スコアで決まります。分野ごとの正答率は、学習を見直す手がかりです。

</details>

### Q5. 荷物に同じ番号のラベルが付き、行き先を取り違えました。ラベルの作成時に、荷物ごとの番号の代わりに受付日の番号を使っていました。取り違えを防ぎ、今後もラベルで照合できるようにします。どこを直しますか？
<!-- kind: single; skills: claude-cert-exam-plan; topic: t3-spot-wrong-answers -->

- A. 作成時に、手順で指定された荷物ごとの番号をラベルに印刷する
- B. 配送先への案内に「番号をよく確かめる」と追記する
- C. ラベルの番号を隠し、配送時にラベルを使わなくする

<details>
<summary>解答</summary>

**A** — 番号が重なったのは、ラベルを作る段階です。荷物ごとの番号を使えば、指定された手順で照合できます。

</details>

### Q6. 予約の画面では、連絡先が空だと送信が毎回止まります。手順には「有効な連絡先を入力する」とあります。今回の予約を成立させるにはどうしますか？
<!-- kind: single; skills: claude-cert-exam-plan; topic: t3-spot-wrong-answers -->

- A. 入力に使える時間を延ばしてから、同じ内容を送る
- B. 手順に沿って連絡先を入力してから送る
- C. 一時的な停止と考え、連絡先は空のままで数回送り直す

<details>
<summary>解答</summary>

**B** — 止まる条件は、連絡先が空であることです。入力内容を直すと、送信に必要な条件を満たせます。

</details>

### Q7. 入口診断で、バッチの結果が届いた順に依頼と結び付け、別の人の画面に金額を表示してしまいました。モデル選択と採点器の判定は理由まで説明できました。追加の30分に何をしますか？
<!-- kind: single; skills: claude-cert-exam-plan; topic: t4-exam-guide -->

- A. アプリへの組み込み（20%）の M2 に戻り、逆順の結果でも依頼 ID と正しく対応付けられるか試す
- B. モデル選択（12%）の M8「費用・速度・モデルの更新」に戻り、すでに説明できた候補の費用をもう一度計算する
- C. 評価・テスト・デバッグ（10%）の M7「評価とデバッグ」に戻り、採点器の一致率をもう一度求める

<details>
<summary>解答</summary>

**A** — 取り違えたのは、結果を元の依頼に戻す処理です。返却順を逆にした入力で custom_id を照合すれば、直ったことを確かめられます。費用や採点器を再計算しても、この誤りは検出できません。

</details>

### Q8. 次の診断で、配点20%の組み込みは全問正解でした。一方、配点10%の評価・デバッグでは、人と採点器の合格件数が同じなら合格した回答も同じと判断しました。次週の計画をどう調整しますか？
<!-- kind: single; skills: claude-cert-exam-plan; topic: t6-self-assess -->

- A. 組み込みの配点が最大なので、追加練習はすべて組み込みに充てる
- B. 組み込みの復習は予定に残し、M7「評価とデバッグ」で回答 ID ごとに人と採点器の不一致を探す時間を加える
- C. 領域ごとの配点と今回の誤答はいったん外し、8領域を同じ時間ずつ読み直す

<details>
<summary>解答</summary>

**B** — 配点は時間配分の目安です。今回の誤りは、合格件数が一致しても誤合格が残ることを見落とした点です。回答ごとに照合し、誤って通した ID を挙げられれば、練習した箇所の改善を確認できます。

</details>

### Q9. Agent SDK の仕様を確かめるドキュメントはどれですか？
<!-- kind: single; skills: claude-official-sources; topic: t4-exam-guide -->

- A. Claude Code のドキュメント
- B. Claude Developer Platform の料金のページ
- C. 試験ガイドのサンプル問題

<details>
<summary>解答</summary>

**A** — Agent SDK は Claude Code と同じ道具やループを使えるようにしたもので、仕様は Claude Code のドキュメントにあります。

</details>

### Q10. 記事で知った API の使い方は、公式ドキュメントの該当ページで確かめてから使います。
<!-- kind: boolean; skills: claude-official-sources; topic: t4-exam-guide -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**A** — API には新しい機能が次々に足されるので、記事の説明がいまの仕様と違うことがあります。

</details>

### Q11. 学習の根拠に使えるものをすべて選んでください。
<!-- kind: multiple; skills: claude-official-sources; topic: t4-exam-guide -->

- A. 公式ドキュメントの該当ページ
- B. Partner Academy の準備の講座
- C. 本番の問題を写したとされる問題集

<details>
<summary>解答</summary>

**A, B** — 本番の問題を写したとされる問題集は、答えを確かめる方法がなく、受験の規約に反するおそれもあるので使いません。

</details>

### Q12. 自己評価で、Claude Code の操作は場面と理由を説明できました。同じ分野の「Claude Codeのカスタマイズと拡張」は、対応の候補は浮かぶものの、選ぶ理由を説明できません。学習計画にどう反映しますか？
<!-- kind: single; skills: claude-cert-exam-plan; topic: t6-self-assess -->

- A. 操作を説明できたので、Claude Code の分野をすべて「説明できる」にする
- B. 分野の配点は 8% なので、配点の高い分野を先に読み、自己評価は時間配分に使わない
- C. カスタマイズと拡張を「あいまい」にして、場面に合う拡張の選び方を練習する時間を取る

<details>
<summary>解答</summary>

**C** — スキルごとに、対応の理由まで言えるかを確かめます。配点で決めた時間をもとに、理由があいまいだったスキルを練習する時間を取ります。

</details>
