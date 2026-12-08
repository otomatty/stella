---
sourceRefs: [SRC-claude-docs-streaming-20261031, SRC-claude-docs-errors-long-requests-20261031, SRC-claude-docs-ts-sdk-20261031]
id: 2-4-1
title: 届いた順に表示する
takeaway: "長い応答は、ストリーミングで届いた順に表示します。"
introduces: [ストリーミング]
requires: [応答, max_tokens, SDK]
header: "Claude Developer資格対策"
---
<!-- _class: lead -->
# 届いた順に表示する
<!-- ノート: 長い応答の受け取り方を確かめます。 -->
---
# 待たされる画面
長い回答が全部できるまで、画面には何も出ませんでした。
<!-- ノート: 利用者は、止まっているのかどうかも分かりません。 -->
---
# ストリーミングで受け取る
長い応答は、ストリーミングで届いた順に表示します。
<!-- ノート: ストリーミングは、応答を少しずつ受け取る方法です。 -->
---
# 届いた文字を表示する
```js
client.messages
  .stream(request)
  .on("text", (text) => appendToScreen(text));
```
<!-- ノート: SDK の stream を使うと、届いた文字ごとに処理を呼べます。 -->
---
# 長いリクエストでも使う
max_tokens の大きいリクエストは、ストリーミングかバッチで送ります。
<!-- ノート: 長く待つ通信は、途中のネットワークで切られることがあるためです。 -->
---
<!-- _class: summary -->
# まとめ
長い応答は、ストリーミングで届いた順に表示します。
<!-- ノート: 届くものの中身は、次のトピックで見ます。 -->
