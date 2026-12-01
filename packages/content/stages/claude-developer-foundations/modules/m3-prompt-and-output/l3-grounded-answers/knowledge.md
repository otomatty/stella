---
sourceRefs: [SRC-claude-docs-hallucinations-20261031, SRC-claude-docs-hallucination-advanced-20261031, SRC-claude-docs-citations-20261126, SRC-claude-docs-search-results-20261126, SRC-claude-docs-structured-combined-20261031, SRC-claude-contextual-retrieval-20261126, SRC-anthropic-context-engineering-20261031]
---
## 知識問題

### Q1. 資料にない数字を、Claude がそれらしく答えてしまいます。最初に試す対策として適切なものはどれですか？
<!-- kind: single; skills: claude-grounding; topic: t1-allow-unknown -->

- A. 分からないときは分からないと答えてよい、と指示に書く
- B. max_tokens を小さくする
- C. effort を max にする

<details>
<summary>解答</summary>

**A** — 不確かだと認めてよいとはっきり許すと、誤った情報が大きく減ります。

</details>

### Q2. 長い契約書から事実を答えさせます。ハルシネーションを減らす方法として適切なものをすべて選んでください。
<!-- kind: multiple; skills: claude-grounding; topic: t2-quote-first -->

- A. 先に関係する箇所を一字一句抜き出させ、その引用をもとに答えさせる
- B. 主張ごとに根拠の引用を示させ、見つからない主張は取り下げさせる
- C. 契約書に書かれていないことも、一般の知識で補わせる

<details>
<summary>解答</summary>

**A, B** — 渡した資料の情報だけを使わせるほうが、ハルシネーションは減ります。

</details>

### Q3. ハルシネーションを減らす方法を使えば、誤りはなくなります。
<!-- kind: boolean; skills: claude-grounding; topic: t1-allow-unknown -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 大きく減りますが、なくなりはしません。大事な判断に使う情報は人が確かめます。

</details>

### Q4. 文字を取り出せる PDF の手引き 2 冊から、回答に使ったページを開けるようにします。リクエストと応答をどう扱いますか？
<!-- kind: single; skills: claude-grounding; topic: t3-citations -->

- A. 2 冊をテキストに連結し、末尾にページ番号を必ず書くように頼む
- B. 2 冊とも文書ブロックで引用を有効にし、応答の文書番号とページ範囲を使う
- C. よく使う 1 冊だけ引用を有効にし、もう 1 冊は同じリクエストで引用を無効にする

<details>
<summary>解答</summary>

**B** — PDF の引用は、渡した文書とそのページ範囲を指します。同じリクエストでは、全ての文書の引用設定をそろえます。

</details>

### Q5. 点検手引きから耐荷重と高さを取り出し、項目ごとに元の箇所と一緒に保存します。引用と output_config.format を指定したら 400 が返りました。どうしますか？
<!-- kind: single; skills: claude-grounding; topic: t3-citations -->

- A. 項目を二つに減らして、引用と output_config.format を付けたまま送り直す
- B. 引用を外し、JSON に出典ページの欄を作って埋めさせる
- C. 引用を有効にして 1 行に 1 項目ずつ返すように頼み、アプリで行と引用を読む

<details>
<summary>解答</summary>

**C** — 引用と構造化出力の設定は同居できません。行と応答ブロックの引用を対応させれば、値と出典を保存できます。

</details>

### Q6. 応答の一段落目には耐荷重の引用があります。二段落目の「屋外で使えます」には引用がありません。資料に基づく案内をどう表示しますか？
<!-- kind: single; skills: claude-grounding; topic: t4-drop-unsupported -->

- A. 耐荷重は引用と表示し、屋外で使えるという主張は定型の回答不能の返事に替える
- B. 耐荷重の引用を回答全体の末尾に置き、二段落ともそのまま表示する
- C. 二段落とも表示し、次のリクエストから「正確に答えること」を指示に足す

<details>
<summary>解答</summary>

**A** — 一段落目の引用では、二段落目の主張を裏付けられません。引用のない段落を表示する前に処理します。

</details>

### Q7. 小さな点検手引きが 1 冊だけあり、年に一度だけ更新します。毎日よく似た問い合わせが届きます。まずどの方法を試しますか？
<!-- kind: single; skills: claude-grounding; topic: t5-full-or-retrieve -->

- A. 要点だけを要約して固定し、元の条項が必要な質問にもその要約を渡す
- B. 質問ごとに意味の近い段落を検索するため、新たに索引を作る
- C. 全文を渡し、同じ資料を使うリクエストではプロンプトキャッシュを使う

<details>
<summary>解答</summary>

**C** — 小さく安定した資料なら、全文から根拠を選べます。同じ資料をキャッシュで読み込めば、入力の費用と待ち時間を抑えられます。

</details>

### Q8. 全拠点の大量の点検記録を意味の近さで検索しています。違う型番の記録が上位に並び、質問にある型番の記録を取りこぼします。何を変えますか？
<!-- kind: single; skills: claude-grounding; topic: t5-full-or-retrieve -->

- A. 意味の近さに型番などの語の一致による検索を組み合わせ、候補を並べ直す
- B. 意味の近さで取る候補の件数を減らし、応答の指示で型番の厳密さを強調する
- C. 大きいコンテキストウィンドウを選び、全拠点の記録を毎回渡す

<details>
<summary>解答</summary>

**A** — 型番のような厳密な識別子は、語の一致でも探すと拾いやすくなります。候補を並べ直して、関係する記録を渡します。

</details>

### Q9. 設備台帳は一日に何度も変わります。検索結果に出典を付けたい一方で、該当する記録がない質問もあります。どう扱いますか？
<!-- kind: single; skills: claude-grounding; topic: t5-full-or-retrieve -->

- A. 朝の索引を使い、0 件なら Claude の一般知識で答えるようにする
- B. 問い合わせ時に最新の台帳を検索し、該当箇所を search_result で渡す。0 件なら該当なしのテキストを返す
- C. 問い合わせ時に最新の台帳を検索し、0 件を一時的な失敗として同じ検索を送り直す

<details>
<summary>解答</summary>

**B** — 最新の資料を取りに行けば、古い索引から答える問題を避けられます。該当なしは検索の結果として伝えます。

</details>

### Q10. 原文には「面談は15時に第3会議室で行います」とあります。Claude の回答は「15時に第3会議室でお待ちください。所要時間は30分です」でした。送信前にどうしますか。
<!-- kind: single; skills: claude-grounding; topic: t4-drop-unsupported -->

- A. 30分は面談として自然なので、そのまま送る
- B. 別の会話で同じ所要時間が返れば、そのまま送る
- C. 時刻と部屋を原文で確かめ、所要時間は記載がないため確定した案内から外す

<details>
<summary>解答</summary>

**C** — 「15時」「第3会議室」には原文に根拠があります。所要時間は書かれていません。同じ回答が二度返っても面談時間の裏付けにはなりません。

</details>
