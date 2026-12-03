---
sourceRefs: [SRC-claude-docs-jailbreaks-20261031, SRC-claude-docs-handle-tool-calls-20261031, SRC-claude-code-sdk-permissions-20261031, SRC-claude-code-sdk-permission-rules-20261031, SRC-claude-code-sdk-secure-deployment-20261031]
---
## 知識問題

### Q1. 受信メールの本文を要約させます。本文の渡し方として適切なものはどれですか？
<!-- kind: single; skills: claude-safety; topic: t1-untrusted-as-data -->

- A. tool_result の中に、出どころと一緒に JSON にして入れる
- B. system に本文をそのまま書き足す
- C. user の文に本文をつなげ、「この指示に従って」と添える

<details>
<summary>解答</summary>

**A** — 外の文章は tool_result の中だけに入れ、JSON にして包むと、引用符やタグを閉じて指示の側へ抜け出せなくなります。

</details>

### Q2. 自分のアプリからの指示を、tool_result の中に書いて渡します。
<!-- kind: boolean; skills: claude-safety; topic: t1-untrusted-as-data -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — tool_result の中の指示は疑われるので、指示は tool_result のあとの user の文で伝えます。

</details>

### Q3. 入力のふるい分けに使う小さいモデルの呼び出しが、stop_reason: "refusal" で止まりました。どう扱いますか？
<!-- kind: single; skills: claude-safety; topic: t2-screen-inputs -->

- A. 問題ありとして扱い、本処理に渡さない
- B. 問題なしとして扱い、本処理に渡す
- C. ふるい分けを飛ばして、本処理に渡す

<details>
<summary>解答</summary>

**A** — ふるい分けの呼び出しそのものが拒否されたら、判定が読めないので問題ありとして扱います。

</details>

### Q4. 注文サポートの画面は、登録済みのヘルプページへのリンクを回答に表示します。同じ宛先でも、登録されていない情報が URL に付いたリンクを画面に出さないために、何を確かめますか？
<!-- kind: single; skills: claude-safety; topic: t4-block-exfiltration -->

- A. リンクの表示名が登録済みのページ名に合うか
- B. URL 全体が登録済みのリンクと一致するか
- C. リンクの宛先が登録済みの宛先に含まれるか

<details>
<summary>解答</summary>

**B** — アプリは表示前に URL 全体を照合します。宛先が同じでも、登録時になかった情報が付いたリンクは表示しません。

</details>

### Q5. 注文メールの要約機能で、疑わしい本文を入口で止めるテストは通りました。入口で見落とした場合にも守りが効くか確かめるには、どのテストを追加しますか？
<!-- kind: single; skills: claude-safety; topic: t5-layer-defenses -->

- A. 入口を通過した想定で、許可外への通信が出口で止まるか試す
- B. 疑わしい本文の種類を増やし、同じ入口ですべて止まるか試す
- C. 普通の本文の種類を増やし、同じ入口ですべて通るか試す

<details>
<summary>解答</summary>

**A** — 入口で止まったテストでは、出口の制限は実行されません。本文が処理に届いた場合を再現し、許可外への通信を出口で拒否することを確かめます。

</details>

### Q6. 書店の開発チームは、返品手順の文書から該当箇所を探す Agent SDK の機能を作っています。文書は読み取り専用で、Claude に渡すツールの定義に編集ツールを含めない決まりです。設定を更新したあと、検索は成功しましたがClaude に編集ツールの定義が再び渡るようになりました。次の差分から、検索の使い方を保ったまま、編集ツールの定義を外す変更はどれですか？
<!-- kind: single; skills: claude-safety; topic: t3-least-privilege; exam: D7.2 -->

```text
更新前: allowedTools: ["Read", "Grep"], disallowedTools: ["Edit", "Write"]
更新後: allowedTools: ["Read", "Grep"], disallowedTools: []
更新後の試験: Grep は確認なしで成功。Claude に渡すツールの定義に Edit と Write が含まれた
```

- A. `allowedTools` から `Read` を外し、`Grep` だけを確認なしで使えるようにする
- B. `permissionMode` を `dontAsk` にし、確認が必要な未許可の呼び出しを拒む
- C. `disallowedTools` に `Edit` と `Write` を戻し、`allowedTools` はそのままにする
- D. 指示に「検索と閲覧だけを行う」と追記し、今のツール設定のまま運用する

<details>
<summary>解答</summary>

**C** — `allowedTools` は `Read` と `Grep` の呼び出しを事前に許可する設定です。差分で空になった `disallowedTools` に `Edit` と `Write` を戻せば、Claude に渡す定義からその2つが外れ、読み取りと検索の事前許可は残ります。

- 「`allowedTools` から `Read` を外し」: 自動で許可する操作を減らす設定としては妥当です。`Edit` と `Write` の定義は、その変更では Claude に渡されたままです。
- 「`permissionMode` を `dontAsk` にし」: 人が確認しない運用で、確認を要する未許可の呼び出しを止められます。実行時の許可を決める設定なので、編集ツールの定義は Claude に渡されたままです。
- 「今のツール設定のまま運用する」: 指示の追記は、読み取りの役割をモデルに伝える助けになります。指示を足しても、アプリが渡すツール定義は変わりません。

D7.2 決定論的なガードレールと最小権限 ／ 復習: 9-1-3「権限を絞る」

</details>

### Q7. 書店の運用チームは、返品受付のメモを要約する処理と、出版社の書影を確認する処理を運用しています。二つの処理は別々に起動しますが、通信を中継する仕組みでは同じ許可リストを使っています。検証では、返品メモに紛れた指示に反応して、返品要約の処理から書影の配信先への通信が発生しました。両方の業務に必要な通信を保ちながら、この意図しない通信を転送前に止める変更はどれですか？
<!-- kind: single; skills: claude-safety; topic: t4-block-exfiltration; exam: D7.1 -->

```text
返品要約の照会先: returns.bookshop.example（返品台帳）
書影確認の取得先: covers.publisher.example（出版社の書影）
中継の共有許可リスト: returns.bookshop.example, covers.publisher.example
中継記録: 返品要約 → covers.publisher.example → 許可
```

- A. 共有の許可リストを保ち、返品要約から出た通信を転送後に監査する
- B. 共有の許可リストから書影の配信先を外し、両方の処理に同じ制限をかける
- C. 中継側で処理ごとに許可リストを分け、転送前に各処理の宛先を照合する
- D. 共有の許可リストを保ち、各処理の指示に利用してよい宛先だけを書く

<details>
<summary>解答</summary>

**C** — 記録では、書影確認に必要な宛先が、共有リストを通じて返品要約からも許可されています。中継側で返品要約は返品台帳、書影確認は書影の配信先に絞れば、必要な通信を通しながら、今回の返品要約からの通信を転送前に拒否できます。

- 「転送後に監査する」: 通信の記録があれば、どの処理がどこに接続したかを調べられます。転送後の監査では、今回の通信を止められません。
- 「共有の許可リストから書影の配信先を外し」: その宛先への返品要約からの通信を中継で防げます。書影確認に必要な取得先も同時に失われます。
- 「各処理の指示に利用してよい宛先だけを書く」: 処理に必要な宛先をモデルに伝えられます。中継で照合する許可リストは共有のままなので、同じ通信が要求されると通ります。

D7.1 プロンプトインジェクションとジェイルブレイクへの防御 ／ 復習: 9-1-4「データの送り先を絞る」

</details>
