---
sourceRefs: [SRC-claude-docs-structured-outputs-20261031, SRC-claude-docs-structured-considerations-20261031, SRC-claude-docs-prompting-20261031, SRC-claude-developer-guide-v11-20261118]
---
## 知識問題

### Q1. 構造化出力で JSON スキーマを渡す場所はどれですか？
<!-- kind: single; skills: claude-structured-output; topic: t1-structured-outputs -->

- A. output_config.format
- B. system
- C. stop_sequences

<details>
<summary>解答</summary>

**A** — type に json_schema、schema にスキーマを書きます。JSON は応答の text ブロックに入って返ります。

</details>

### Q2. 構造化出力のスキーマに書くと 400 エラーになるものをすべて選んでください。
<!-- kind: multiple; skills: claude-structured-output; topic: t1-structured-outputs -->

- A. 数の範囲(minimum・maximum)
- B. 文字数の制限(minLength・maxLength)
- C. enum
- D. required

<details>
<summary>解答</summary>

**A, B** — 書けない制限は、受け取ったあとにアプリで確かめます。

</details>

### Q3. 構造化出力を使えば、どの応答もそのまま JSON として読めます。
<!-- kind: boolean; skills: claude-structured-output; topic: t2-check-before-parse -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — stop_reason が refusal や max_tokens の応答は、スキーマどおりとは限りません。先に stop_reason を確かめます。

</details>

### Q4. 最近のモデルで、応答の形を決めるために最後の assistant の発言を先に入れて(prefill)送ると、どうなりますか？
<!-- kind: single; skills: claude-structured-output; topic: t1-structured-outputs -->

- A. 400 エラーになる
- B. その続きから答える
- C. 無視される

<details>
<summary>解答</summary>

**A** — Claude 4.6 以降のモデルでは使えません。形を決めたいときは構造化出力を使います。

</details>

### Q5. 書店では、取り置きの申請から店舗 ID と冊数を抽出しています。JSON の型は合っていますが、抽出した店舗 ID は最新の店舗一覧にありません。確定した取り置きだけを登録するには、どう処理しますか？
<!-- kind: single; skills: claude-structured-output; topic: t4-validate-values -->

- A. 店舗 ID が文字列なら、取り置きを登録する
- B. 店舗一覧で照合し、該当がなければ申請者に確認する
- C. 最寄りの登録済み店舗に差し替え、取り置きを登録する

<details>
<summary>解答</summary>

**B** — 型が合っていてもその店舗が存在するとは限りません。アプリで照合し、確かめられない値は登録に渡しません。

</details>

### Q6. 集荷案内のアプリは、応答に `<slot>` タグが1組だけあるときに、その中を確定枠として読みます。応答には `<slot>AM</slot>` と `<slot>PM</slot>` の両方がありました。アプリはどう処理しますか？
<!-- kind: single; skills: claude-structured-output; topic: t5-parse-free-text-safely -->

- A. 先頭のタグの中身を読み取り、午前の集荷枠を確定する
- B. 末尾のタグの中身を読み取り、午後の集荷枠を確定する
- C. 確定を保留し、タグを1組だけ書くよう指定して作り直す

<details>
<summary>解答</summary>

**C** — タグが2組あるため、どちらが確定枠か判断できません。応答を作り直しても読めなければ担当者に回します。

</details>

### Q7. 書店のサポートチームは、配送の遅れを購入者に読み上げる案内を作っています。記号は出なくなりましたが、試作では事情と次の連絡予定が断片的な語句のまま読み上げられました。チームは画面でも同じ文面を使い、どちらの情報も残す方針です。試作の欠点を、生成時の指示で最も直接に直せるのはどれですか？
<!-- kind: single; skills: claude-prompt-design; topic: t3-say-what-to-do; exam: D6.3 -->

```text
現行の指示: 「マークダウンを使わずに配送状況を書いてください」
試作の出力:
  配送車の点検
  次の連絡は17時
求める形: 理由から連絡予定まで、読み上げてもつながりが分かる文章
```

- A. 遅れの理由をまず一文で述べ、次の連絡時刻を続く一文で知らせてください
- B. ハイフンや箇条書きの記号を除き、理由と連絡時刻をそれぞれ改行して書いてください
- C. 理由と連絡時刻に見出しを付け、各行を読み上げの前に見分けやすくしてください
- D. 理由は画面の詳細欄に移し、読み上げる部分には次の連絡時刻だけを書いてください

<details>
<summary>解答</summary>

**A** — 試作に記号はありませんが、「配送車の点検」は事情を述べる文になっていません。理由を述べる文と連絡時刻を知らせる文を順に求めると、残す情報と読み上げる形の両方を指定できます。

- 「ハイフンや箇条書きの記号を除き」: 記号がそのまま読まれるときには、記号を除く指示が役立ちます。試作では記号がなく、改行を指示しても「配送車の点検」のような断片を文にする指定にはなりません。
- 「理由と連絡時刻に見出しを付け」: 画面で項目を探したり、読み上げ前に確認したりしやすくなります。見出しを足しても、本文は理由から予定へとつながる文章になりません。
- 「理由は画面の詳細欄に移し」: 時刻だけを知らせれば案内を短くできます。理由が読み上げから外れ、両方の情報を同じ文面で伝える条件に合いません。

D6.3 構造化出力と防御的パース ／ 復習: 3-2-3「してほしい形で頼む」

</details>

### Q8. ネット書店の担当者は、購入者の連絡から返品の受付状態と受付日を読み取り、確定した受付だけを日別に集計します。未受付の記録も保管し、その場合は受付日を空欄にする決まりです。集計前のログには型の検査を通った2件があり、担当者は取込日の日別件数が増えたことに気づきました。受付日の意味を保ったまま今回の誤集計を防ぐ処理はどれですか？
<!-- kind: single; skills: claude-structured-output; topic: t4-validate-values; exam: D6.3 -->

```text
スキーマ: accepted は真偽値、acceptedOn は文字列または null
BK-31: stop_reason=end_turn、本文={"accepted":true,"acceptedOn":null}
BK-44: stop_reason=end_turn、本文={"accepted":false,"acceptedOn":null}
現行処理: accepted=true の行は、acceptedOn が空なら取込日で集計
```

- A. 型が合う行は取り込み、受付日が空なら取込日を使う処理を集計側で続ける
- B. スキーマの受付日から null を外し、両方の記録を同じ条件で取り直す
- C. 受付済みで日付が空の行は照合に回し、未受付で日付が空の行はそのまま保管する
- D. 日付が空の行は保管せずに除き、日付が入っている行だけを後の集計に残す

<details>
<summary>解答</summary>

**C** — BK-31 は受付済みなのに受付日がないため、原文を照合するまで集計に渡せません。BK-44 は未受付なので null のままで保管でき、日別件数には入りません。

- 「受付日が空なら取込日を使う」: 空欄を埋めれば日付ごとの件数を出せます。BK-31 を取り込んだ日は、購入者の返品を受け付けた日だと確認できていません。
- 「受付日から null を外し」: 受付済みの行には日付が必要なので、空欄を型で防ぐ方法に見えます。未受付の BK-44 にも日付が必要になり、空欄で保管する決まりを表せません。
- 「日付が空の行は保管せずに除き」: 日付のない行が日別件数に混ざることは防げます。正しい未受付の記録である BK-44 まで失われます。

D6.3 構造化出力と防御的パース ／ 復習: 3-2-4「受け取った値を確かめる」・3-2-1「決まった形の JSON」

</details>
