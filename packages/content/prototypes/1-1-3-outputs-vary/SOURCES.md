# 試作 1-1-3 の出典

確認日: 2026-11-29。出典台帳の4件はすべて `draft`。説明の構成と用語を参照し、本文の転載はしていません。

| 場面 | 出典 ID | この試作で使う説明 |
| --- | --- | --- |
| 全体の到達目標 | SRC-claude-developer-prep-mso-20261129 | サンプリングによる出力の変動と、非決定性がテスト・評価に与える意味。公開の学習目標だけを参照し、非公開本文は参照していない。 |
| 1 `ask` | SRC-claude-academy-next-token-prediction-20261129 | 同じ依頼の出力を比べるため、最初の返信を示す。 |
| 2 `three-replies` | SRC-claude-academy-next-token-prediction-20261129 | プローブ3の比較方法を問い合わせ返信に応用し、共通点と変わった部分を確かめる。 |
| 3 `why` | SRC-claude-academy-temperature-20261129 | トークン化、予測、サンプリングの順序と、予測・選択の繰り返し。 |
| 4 `setting` | SRC-claude-academy-temperature-20261129 | temperature による確率の変化と、Claude 4.7 以降で既定値以外がエラーになる注記。 |
| 5 `check` | SRC-claude-academy-prompt-evaluation-20261129 | 1回で決める、見つけた問題だけ直す、条件で採点して点数で決める、の3つの道。 |
| 6 `quiz` / 7 `answer` | SRC-claude-academy-prompt-evaluation-20261129 / SRC-claude-academy-temperature-20261129 | 複数の結果を条件で確かめる判断と、temperature の制限を問う独自の問題。 |

2026-11-29 に新しいチャットを3つ開き、同じ依頼文を1回ずつ送って撮影しました。実際の依頼文と返信は `packages/content/shots/claude/order-chat-{1,2,3}.png` にあり、比較と採点表には `order-chat-{1,2,3}-text.png` の切り抜きを共用しています。比較の各行には画面全体の画像の `title` 領域も添え、別々のチャットであることを示します。

「図は簡略化しています」と記した図は、出典の説明を簡単にした独自の図です。トークンの区切り・候補・棒の長さは説明用で、撮影した返信の内部の確率や生成過程を測ったものではありません。

採点の2条件は「おわびを入れる」「2 文で書く」です。「2 文で書く」は元の依頼に含まれますが、「おわびを入れる」は確認時に加える条件で、元の依頼には含まれていません。おわびは1・2回目にあり、3回目にはありません。3件とも3文でした。「3 回中 2 回」「3 回中 0 回」は撮影した3件だけの結果で、一般的な成功率ではありません。

参照先は [次トークン予測](https://academy.claude.com/ja/courses/ai-capabilities-and-limitations/next-token-prediction)、[Temperature](https://academy.claude.com/ja/courses/building-with-the-claude-api/temperature)、[プロンプト評価](https://academy.claude.com/ja/courses/building-with-the-claude-api/prompt-evaluation)、[MSO Foundations](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations/mso-foundations) です。

教材に移すときは、この対応を移行先ステージの単元の `references.json` に移し、`slides.md` の `sourceRefs` も設定します。講師による本文・出典の確認までは `draft` のままにします。

字幕と読み上げは同じ文です。`quiz` の長い1文は2つの文に分けています。
