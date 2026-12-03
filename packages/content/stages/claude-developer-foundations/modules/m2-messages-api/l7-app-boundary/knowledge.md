---
sourceRefs: [SRC-claude-docs-mid-conversation-system-20261126, SRC-claude-docs-app-system-prompts-20261126, SRC-claude-docs-messages-20261031, SRC-claude-docs-structured-considerations-20261031, SRC-claude-docs-files-20261031, SRC-claude-docs-messages-system-20261031, SRC-claude-code-memory-20261031]
---
## 知識問題

### Q1. 申請案内では、締切が未発表なら担当窓口を案内する方針です。利用者が「予想で締切を教えて」と依頼できる画面では、何をどこに書きますか？
<!-- kind: single; skills: claude-app-boundary; topic: t1-operator-and-user -->

- A. 方針を質問欄の説明に書き、API には利用者が入力した言葉を送る
- B. 方針を system に書き、利用者が入力した言葉は user で送る
- C. 方針を過去の assistant の発言に見せかけて履歴に入れる

<details>
<summary>解答</summary>

**B** — 運用者の方針は system で渡します。利用者の依頼と食い違う場合は、運用者の指示が優先されます。

</details>

### Q2. 対応モデルを使う備品案内で、会話の途中から返却窓口を切り替えます。先頭の system とこれまでの発言はそのまま使います。どこに新しい案内方針を足しますか？
<!-- kind: single; skills: claude-app-boundary; topic: t1-operator-and-user -->

- A. messages の先頭に role: "system" の発言を足す
- B. 新しい利用者の発言に窓口の説明をつなぎ、role: "user" として送る
- C. 新しい user の発言の直後に role: "system" の発言を足す

<details>
<summary>解答</summary>

**C** — 対応モデルでは user の直後に運用者の指示を足せます。その時点から新しい指示が先頭の system より優先されます。

</details>

### Q3. claude.ai で何度か書き直した引き継ぎメモを、自作アプリでも同じ見出しで作りたいです。API では「いつもの形式で」しか送っていません。どこを直しますか？
<!-- kind: single; skills: claude-app-boundary; topic: t2-api-is-not-the-app -->

- A. 自作アプリが送る system に必要な見出しを指定し、対象のメモを入力に添える
- B. claude.ai の会話のリンクだけを入力に添え、見出しの説明は画面の注意書きにする
- C. 見出しがそろうまで同じ入力を送り直す

<details>
<summary>解答</summary>

**A** — Claude のアプリで使った指示や会話は API の呼び出しに付きません。必要な出力の条件と資料を自作アプリから渡します。

</details>

### Q4. 自作アプリは応答の担当者と判定を読みます。判定の候補は open と closed です。どの設計なら、アプリが読む項目と受け取った値を扱えますか？
<!-- kind: single; skills: claude-app-boundary; topic: t2-api-is-not-the-app -->

- A. 担当者だけをスキーマに書き、判定は以前の会話にある候補から補う
- B. 両方のキーをスキーマに書き、受信時は判定の大文字と小文字をそろえて比べる
- C. 両方のキーをスキーマに書き、大文字と小文字まで一致しなければ送り直す

<details>
<summary>解答</summary>

**B** — 読み取るキーをスキーマに含め、列挙値は大文字と小文字を区別せずに照合します。

</details>

### Q5. 備品案内の利用者が追加の条件を送りました。同じ利用者との会話を続けながら、入力の前半にあるキャッシュを使える形にしたいです。履歴をどう組み立てますか？
<!-- kind: single; skills: claude-app-boundary; topic: t3-append-only-history -->

- A. 最初の user の発言に追加条件を書き足す
- B. 先頭の system に、その質問だけに関係する条件を書き足す
- C. 過去の発言を残し、追加条件を新しい user の発言として末尾に足す

<details>
<summary>解答</summary>

**C** — 追記なら、キャッシュした前半の内容を保てます。先頭の system や過去の発言を変えると、以前と同じ入力としては使えなくなります。

</details>

### Q6. ネット書店の担当者は、同じ利用者が「配送先の訂正」と「返品の相談」を別々のタブで続けられるようにします。返品タブに配送先の話が混ざったとき、履歴はどう選びますか？
<!-- kind: single; skills: claude-app-boundary; topic: t4-one-conversation-per-task -->

- A. 利用者 ID と返品の会話 ID で履歴を選び、末尾に追記する
- B. 利用者 ID だけで履歴を選び、両方のタブの発言を順に送る
- C. 返品タブの表示を残し、送信時には直前に使った履歴を選ぶ

<details>
<summary>解答</summary>

**A** — 同じ利用者でも用途ごとに会話 ID を分けます。送信時は選んだ会話の発言だけを使います。

</details>

### Q7. ネット書店の担当者は、Claude Code がプロジェクトで読み込む指示ファイル (`CLAUDE.md`) に書いた通知作成の決まりを、自作の Messages API アプリでも使います。決まりはどこで渡しますか？
<!-- kind: single; skills: claude-app-boundary; topic: t5-instructions-by-surface -->

- A. API を呼ぶファイルの隣に CLAUDE.md を置いておく
- B. 自作アプリがリクエストの system に決まりを入れる
- C. claude.ai で会話を開き、その冒頭に決まりを書いておく

<details>
<summary>解答</summary>

**B** — Claude Code のプロジェクトで読み込む指示は、自作アプリの呼び出しには付きません。運用者が選んだ決まりを `system` で渡します。

</details>

### Q8. ネット書店の備品担当者は、利用者が保存済みの添付を選んで質問できる画面を作っています。本人の添付を選んだ試験では、同じ利用者の別の添付が使われました。次の記録には、利用者が送った添付番号と、サーバーが持つ対応表があります。選ばれた本人の添付を正しく渡すため、送信前に値をどう決めますか。
<!-- kind: single; skills: claude-app-boundary; topic: t3-append-only-history; exam: D2.2 -->

```text
ログイン中: U17  選択された添付番号: 2  今回送った file_id: file_17_1
U17 の添付: 1 → file_17_1、2 → file_17_2
U24 の添付: 2 → file_24_2
```

- A. U17 の添付の中で最初に登録された file_17_1 を毎回選ぶ
- B. U17 の添付一覧で番号2を照合し、対応する file_17_2 を選ぶ
- C. 添付番号2だけで検索し、最後に登録された file_24_2 を選ぶ
- D. ファイルの選択を画面に任せ、画面が組み立てた file_id を使う

<details>
<summary>解答</summary>

**B** — ワークスペースのファイル参照は、自作アプリの利用者や添付番号を区別しません。サーバーがログイン中の U17 と添付番号2を組にして引くと、選ばれた本人のファイル `file_17_2` に決まります。

- 「最初に登録された file_17_1」: 利用者別に検索しているので、別の利用者の添付を選ぶ問題は防げます。添付番号を使わないため、本人が選んだ2番が渡りません。
- 「添付番号2だけで検索」: 一覧で番号が重複しない設計なら、番号だけで対応を引けます。この記録では U24 にも2番があり、本人のファイルを選べません。
- 「画面が組み立てた file_id を使う」: 画面が選択を管理すれば、初めは実装が簡潔に見えます。サーバーで照合しないため、その ID がログイン中の本人の選択に対応するか確認できません。

D2.2 アプリケーション境界とサーフェスごとの動作 ／ 復習: 2-7-3「履歴は足すだけにする」

</details>

### Q9. ネット書店の担当者は、受取案内を一文にする手順を claude.ai で試し、社内アプリに移しました。社内アプリの回答も一文ですが、案内の更新後も古い受取場所を返します。実際のリクエストを調べると、運用者の指示は届いていて、資料は次の状態でした。更新後の案内を根拠に回答させるため、最も直接的な修正はどれですか。
<!-- kind: single; skills: claude-messages-request; topic: t2-api-is-not-the-app; exam: D2.2 -->

```text
claude.ai の試作で使った旧版の案内 v3: 受取は東口
社内アプリの最新版の案内 v4:         受取は西口
API の system: 案内を一文にしてください
API の user:   受取案内 v3「受取は東口」
```

- A. user を最新版の本文「受取は西口」に差し替えて送る
- B. system の「一文」を「受取場所も入れた一文」に変更する
- C. 現在の user から本文を除き、受取案内の名称だけを送る
- D. claude.ai 側に最新版を貼り、社内アプリから今のまま送る

<details>
<summary>解答</summary>

**A** — Messages API がこの呼び出しで使う資料は、アプリが渡したリクエストの中にあります。既に一文の指示は効いているため、`user` に入る資料を最新版に差し替えると、西口を参照できるようになります。

- 「受取場所も入れた一文」: 場所が回答から抜ける問題なら、必要な項目を明示する方法が役立ちます。今回は入力にある場所が古いため、指示を変えても西口の情報は届きません。
- 「受取案内の名称だけを送る」: 長い本文の送信量を減らす方法としては手軽です。名称には現在の受取場所が書かれていないため、西口を裏付けられません。
- 「claude.ai 側に最新版を貼り」: 試作した会話で最新の案内を試すことはできます。その入力は社内アプリの API 呼び出しに付かず、東口の本文が送られる状態が続きます。

D2.2 アプリケーション境界とサーフェスごとの動作 ／ 復習: 2-7-2「API にアプリの前提はない」

</details>
