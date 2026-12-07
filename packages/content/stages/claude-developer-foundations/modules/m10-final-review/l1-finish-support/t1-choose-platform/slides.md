---
sourceRefs: [SRC-claude-docs-features-overview-20261206, SRC-claude-docs-bedrock-20261206, SRC-claude-docs-vertex-20261206, SRC-claude-docs-files-20261031, SRC-claude-docs-vision-20261031, SRC-claude-docs-pdf-20261031]
id: 10-1-1
title: どこで動かすかを選ぶ
takeaway: "使う機能がその基盤で使えるかを公式のページで確かめてから、動かす場所を選びます。"
introduces: [クラウド基盤]
requires: [Claude API, Message Batches API, Files API, モデル ID, API キー, プロンプトキャッシュ, 構造化出力]
header: "Claude Developer資格対策"
---
<!-- _class: lead -->
# どこで動かすかを選ぶ
<!-- ノート: 書店の注文サポートを移す前に、いま使っている機能を一つずつ調べます。 -->
---
# 注文サポートを会社の契約内で動かす
書店の注文サポートはいま、Anthropic の Claude API で動いています。夜間の分類には Message Batches API、返品規約の PDF には Files API を使います。

会社の決まりで、契約済みの Amazon Bedrock の `bedrock-runtime` に移すことになりました。
<!-- ノート: Amazon Bedrock のように、クラウド事業者の契約や認証でモデルを使うサービスを、ここではクラウド基盤と呼びます。 -->
---
# 使う機能から確認する
使う機能がその基盤で使えるかを公式のページで確かめてから、動かす場所を選びます。
<!-- ノート: まず使っている機能を書き出します。Features overview から各機能のページを開いて提供先を見ます。移行先を運営する基盤のページでも、同じサービス名で対応状況を照合します。 -->
---
# 公式ページの記載（2026-12-06 確認）

| 機能 | Amazon Bedrock (`bedrock-runtime`) | Google Cloud (Google managed) |
| --- | --- | --- |
| Message Batches API・Files API | 非対応 | 非対応 |
| プロンプトキャッシュ | 対応。区切りを明示する方式 | 対応 |
| 構造化出力 | 対応 | 対応 |

対応状況は変わることがあります。移行を決める時点で、機能と基盤の両方のページを開きます。
<!-- ノート: 注文サポートが使っている二つの API は、移行先の Feature support で非対応と分かります。会社の条件を守りつつ処理を組み直せるかを調べます。 -->
---
# 機能以外に確認する三つの項目

| 確認する項目 | Amazon Bedrock (`bedrock-runtime`) | Google Cloud (Google managed) |
| --- | --- | --- |
| モデル ID の例 | `global.anthropic.claude-opus-5-5` | `claude-opus-5-5` |
| 認証に使う情報 | AWS の認証情報 | Google Cloud の認証情報 |
| モデルの廃止日を決める運営元 | AWS | Google |

<!-- ノート: Bedrock の例は、接頭辞と基本のモデル ID をピリオドでつないだ推論プロファイル ID です。Claude API の API キーで呼び出していた箇所は、移行先の認証に合わせます。廃止日は移行先の運営元の案内を見ます。 -->
---
<!-- _class: summary -->
# まとめ
使う機能がその基盤で使えるかを公式のページで確かめてから、動かす場所を選びます。
<!-- ノート: 機能のページで提供先を見て、移行先の基盤のページで照合します。 -->
