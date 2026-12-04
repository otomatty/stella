# 開発ラボG 第1部 04章 文と例外 — カリキュラム

8 単元・18 レッスン・75 トピックと、発展問題の単元 1 つです。課題は q01〜q08 (各 20 問と応用問題または総合問題 1 問) と発展問題 2 問の計 170 問です。動画は 6 本が新方式で、69 本が未作成です。

## 作り方の方針

1. **新しい書き方 1 つにトピック 1 つ。** 動画 1 本で書き方を 1 つ見せ、その書き方を使う問題を出します。問題の `after` には必要な最後のトピックの ID を書きます。既習だけで解ける後続問題も、前の問題より前のトピックへ戻しません。
2. **動画 1 本にゴールを 1 つ決めます。** 表のゴールを絵コンテの `brief.goal` に写します。スライドの `takeaway` は 1 文にします。
3. **章を通して題材は「町の図書室」です。** 本、会員、貸出、返却、予約、閲覧席、棚、延滞、開館時間を例にします。動画 1 本で同じ例を通します。問題と同じ関数名や、問題と同じ型・プロパティの組み合わせは教材例に使いません。
4. **実物を見せます。** スライドは 4〜6 枚で、各コード例は必要な定義を添え、`console.log` と処理行のコメントで結果を追える形にします。主な処理は 5 行以内を目安にします。診断文を載せるときは、課題環境 `ts-test-02` の TypeScript 7.0.2 と `strict`・`noUncheckedIndexedAccess` で出る英語の文を確認します。変数名にトップレベルの `name`・`status`・`length` は使いません。
5. **01〜03章で習った書き方は既習として使います。** 語彙台帳はステージごとです。04章の `requires` には、04章の先行トピックで導入した語だけを書きます。03章で各 `case` を `return` で終えた `switch` は、04章では処理の行き先を増やす際に使います。
6. **新しい用語や考え方を見せたら、その直後に確認の問題を出します (2026-12-03 オーナー決定)。** 問題は 3 択です。考える時間を 5 秒取り、答えを言ってから A・B・C の順に選択肢を一つずつ解説します。

## 03章までに無く、04章で説明が要る書き方

04章の全 170 問について、課題の定義、雛形のコメントと型、解答例、テストを照合しました。01〜03章で見た構文を組み合わせる際に、新しい判断や処理の流れが必要になる箇所も含めます。

| 書き方 | 最初に要る問題 | 説明するトピック |
| --- | --- | --- |
| 重なるしきい値を判定する順序、片側を確かめてからもう片側を判定する範囲、外れ値を先に除いたあとの分岐 | q01 問4・問10・問12 | 1-1-1・1-1-2・1-1-3 |
| 日付をまたぐ時間帯を 2 区間の `\|\|` で表す | q01 問19 | 1-2-1 |
| 分岐で決めた値を後段で使う、`-=` で引いた値を入れ直す | q01 応用問題 | 1-2-2・1-2-3 |
| 候補を限定していない入力を `default` で扱う | q02 問1 | 2-1-1 |
| 空の `case` を重ねて同じ処理に進む、`default` で例外を投げる | q02 問2 | 2-1-2 |
| `case` の中のブロックにローカル変数を置く | q02 応用問題 | 2-1-3 |
| `break` で `switch` を抜けて後続処理に進む | q07 問15 (q02 で先に扱います) | 2-1-4 |
| `for` の添字で最良の位置を更新する、末尾から逆向きに走査する、一定の幅で添字を進める | q03 問4・問6・問8 | 3-1-1・3-1-2・3-1-3 |
| 配列の `entries()` と分割代入で添字と値を受け取る | q03 問9 | 3-1-4 |
| 文字列の添字を走査し、一致した位置を集める | q03 問11 | 3-1-5 |
| 更新後の累計を毎回保存する、短い配列の長さまで 2 配列を同じ添字で読む | q03 問15・問16 | 3-2-1・3-2-2 |
| 入れ子の配列を二重ループで読む、結果配列を使って既出の値を見分ける、歩幅に合わせて `slice` する | q03 問17・問19・応用問題 | 3-2-3・3-2-4・3-2-5 |
| 更新が止まる初期値をループの前に除く、`/=` で割った値を入れ直す | q04 問2 | 4-1-1・4-1-2 |
| 次の更新を含めて上限を判定する、取り出した桁を数値の末尾に足す、補助関数の判定で反復を続ける | q04 問5・問6・問8 | 4-1-3・4-1-4・4-1-5 |
| `continue` で 1 回分の残りを飛ばす、`break` でループを抜けて結果を使う | q04 問10・問11 | 4-2-1・4-2-2 |
| 外側の反復ごとに内側の集計をやり直す、`do-while` で最初の 1 回を実行する | q04 問14・問15 | 4-2-3・4-2-4 |
| `unshift` で先頭に追加する、基数で割った余りを先頭へつなぐ | q04 問20・応用問題 | 4-3-1・4-3-2 |
| 正規表現の `^`・`$` で全体を検査する、`?`・`+` で出現回数を指定する | q05 問3 | 5-1-1・5-1-2 |
| `try`・`catch` で例外を受けて戻り値を変える、`JSON.parse` で文字列を値に戻す | q05 問5 | 5-1-3・5-1-4 |
| `new URL` で URL を読む、`hostname` を取り出す、`decodeURIComponent` で符号化された部分を戻す | q05 問6・問7・問9 | 5-2-1・5-2-2・5-2-3 |
| `unknown` の値を確認するまで操作を保留する、`instanceof Error` で絞って `message` を読む、`Error.name` を読む | q05 問10・問11 | 5-2-4・5-2-5・5-2-6 |
| `BigInt(text)` の変換失敗を捕まえる、戻り値を使わない検証に `void` を書く、`RangeError` で範囲外を示す | q05 問12・問13・問14 | 5-3-1・5-3-2・5-3-3 |
| `typeof value === "object"` と `null` の確認、`in` でプロパティの有無を確かめる、JSON の結果を `unknown` として受けてプロパティの型まで確かめる | q05 問16 | 5-3-4・5-3-5・5-3-6 |
| 1 件ずつ例外を処理して後続も続ける、`Error` の `cause` に元の例外を残す、`finally` で後片付けをする | q05 問17・問18・問19 | 5-4-1・5-4-2・5-4-3 |
| `Array.isArray` で配列を識別する、個別の確認を先にして `typeof` で残りの種類を返す | q06 問2・問4 | 6-1-1・6-1-2 |
| `readonly unknown[]` の各要素を絞る、配列と確認したあとも中身を `unknown` として調べる | q06 問9・問14 | 6-1-3・6-1-4 |
| `object` の候補から `null` と配列を外す、入力の型ごとに変換して有限な数値にそろえる | q06 問19・応用問題 | 6-2-1・6-2-2 |
| 値を返さず終了する関数の `never`、`JSON.stringify` で診断用の値を文字列にする、`default` から `never` 型の引数に渡す | q07 問1 | 7-1-1〜7-1-3 |
| 判別可能なユニオンの残りをオブジェクトごと確認する、ループ内の `switch` で網羅性を確認しながら集計する | q07 問7・問15 | 7-1-4・7-1-5 |
| 最初の区切りの位置だけで分ける、区切った数値候補を 1 つずつ検証する、分割後の数を確認して固定長の値にする | q08 問1・問2・問4 | 8-1-1〜8-1-3 |
| `split().map(Number)` で各要素を数値に変える | q08 問5 | 8-1-4 |
| 正規表現に候補を `\|` で並べる、`exec` とキャプチャグループで部分を取り出す | q08 問6 | 8-2-1・8-2-2 |
| 末尾 1 文字と残りに分ける、`{n}` で桁数を厳密に指定する、`Number.parseInt(text, 16)` で 16 進数を読む | q08 問7・問9・問9 | 8-2-3・8-2-4・8-2-5 |
| 区切った組をインデックスシグネチャの辞書に足す、`\.` でドットそのものと照合する、数値の列を先頭から比較する | q08 問11・問13・問14 | 8-3-1〜8-3-3 |
| `split(/\s+/)` で空白のまとまりを区切りにする、解析と実行で出る例外を共通の結果に変える | q08 問16・総合問題 | 8-3-4・8-3-5 |
| ラベル付き `break` で二重ループを抜ける、JSON の構文エラーと値の不一致を入れ子の例外処理で分ける | 発展1・発展2 | 発展問題の節 (自習) |

## 問題の並びについて気づいたこと (問題は変えていません)

- **q01** の `else if`、条件演算子、`&&`・`\|\|`、`Math.ceil`・`Math.round`、`Number.isInteger`、`throw new Error` は 01章で扱っています。問4・問5の解答例は `else if` を使わず、当てはまるたびに `return` します。応用問題では分岐後に使う値を `else if` でも設定します。
- **q02 問1・問2** は、03章 4-1-3 の全候補を `return` する例から広がります。問1に `default`、問2に複数の `case` の共有と未知の値に対する例外があります。通常問と応用問題の解答例は `return` と `throw` で分岐を終えます。`switch` 内での `break` を実際に使う最初の解答例は q07 問15 です。
- **q03 問4** は 01章のカウンター付き `for` と 02章の添字アクセスを組み合わせます。解答例が保存するのは最大値の位置で、同値なら先に見つけた位置、空配列なら `-1` です。問9 の配列の `entries()` は、02章の `Object.entries()` と受け取る組が異なります。
- **q04 問10・問11** は、01章の `while` に途中の行き先が加わります。問10 は `continue` より前にカウンターを進めます。問15・問20 は入力が 0 のときも 1 回処理するため `do-while` を使います。
- **q05 問3・問5・問10・問16** に合わせ、文字列全体を判定する正規表現、例外を捕まえる基本、`unknown`、オブジェクトの絞り込みの順に置きます。`typeof` 自体は 03章で既習です。問16 で `in` とプロパティの型の確認まで済ませ、q06 問12・問13 はその練習にします。
- **q06 問2・問14・問17** は配列の外形を確認する問題と、要素の型まで確認する問題に分かれます。問19 の解答例で確かめるのは `null` でも配列でもないオブジェクトです。プロトタイプまで確認する例には広げません。
- **q07 問1〜問11** の解答例は最初から `never` の引数と戻り値を使います。問12・問13 を待たずに導入し、問7 から判別可能なユニオンのオブジェクト全体を渡します。`JSON.stringify` も問1の補助関数に出るため、ここで扱います。
- **q08** の `split` は 02章、`Number`・`Number.isNaN`・`Number.isFinite` は 01〜03章で既習です。04章の解答例は `Number.isNaN` を使わず、必要に応じて有限性や整数性を確かめます。問6・問9・問13・問16 に合わせ、正規表現で取り出す部分、回数を固定する形、文字どおりのドット、空白区切りを順に扱います。

## 表の読み方

ID は単元・レッスン・トピックの順です。パスは各単元の `modules/<単元>/` からの相対パスです。「導入する語」は `slides.md` の `introduces` に書く語です。「あとに出す問題」は `task.json` の `after` にその行の ID を書く問題です。「—」の行では問題の公開を待ち、次のトピックへ進みます。「動画」の列は作成状況を示します。

予定時間は 03章と同じく、4〜6 本は 1.5 時間、7〜9 本は 1.75 時間、10 本以上は 2 時間です。通常の 8 単元は計 14 時間、発展問題を含めて 15 時間です。通常単元の `unit.json` は現行の各 1.25 時間から表の時間に変わり、ステージの `plannedHours` は 12.5 時間から 15 時間に変わる設計です。発展問題は現行どおり 1 時間です。

## 第 1 単元 q01 if-else文

この単元が終わると、受講者は、数値の境界と判定する順序を決め、条件に合った値を返せます。

単元は `u01-if-else`、6 トピック、予定時間は 1.5 時間です。`SRC-typescriptbook-statements-if-else` は条件を調べる順序、`SRC-typescriptbook-statements-ternary-operator` は式で値を選ぶ場合、`SRC-typescriptbook-values-types-variables-number` は数値の比較と計算の根拠に使います。`-=` は台帳候補の MDN を参照します。

### レッスン 1-1 境界を決めて分ける

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 1-1-1 | `l1-boundaries/t1-first-match` | 重なる条件を順に調べる | 延滞 30 日以上を先に判定し、次に 7 日以上を判定して、最初に当てはまる案内を返せる。 | — | 問1〜問9 | 新方式 |
| 1-1-2 | `l1-boundaries/t2-bounded-range` | 両端を確かめる | 閲覧席を利用できる時間を `opens <= hour && hour < closes` と書ける。 | — | 問10・問11 | 新方式 |
| 1-1-3 | `l1-boundaries/t3-dependent-choice` | 先に除外してから場合を分ける | 閉室時の案内を先に返し、開室中は予約の有無に応じた案内を返せる。 | — | 問12〜問18 | 新方式 |

問1〜問3は既習の復習です。問12の解答例は早期 `return` のあとで一つ目の条件を調べ、分岐の内外で二つ目の条件から値を選びます。教材例でも、最初に除いた入力が後続の判定に来ないことを追います。

### レッスン 1-2 分岐で決めた値を使う

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 1-2-1 | `l2-follow-up/t1-across-midnight` | 日付をまたぐ時間帯を判定する | 夜間の返却受付を `hour >= 20 \|\| hour < 7` と書き、両端の時刻で確かめられる。 | — | 問19・問20 | 新方式 |
| 1-2-2 | `l2-follow-up/t2-choose-then-use` | 決めた値を分岐のあとで使う | 会員区分ごとに貸出上限を変数に入れ、分岐のあとで貸出中の冊数と比較できる。 | — | — | 新方式 |
| 1-2-3 | `l2-follow-up/t3-subtract-assignment` | 引いた値を同じ変数へ入れる | 返却の受付後に `borrowedCopies -= returnedCopies` で貸出冊数を更新できる。 | -= | 応用問題 | 新方式 |

応用問題の入力検証は 01章の `Number.isInteger` と `throw new Error` を使います。例では営業時間や判定値の境界の直前・境界上・直後を確認します。

## 第 2 単元 q02 switch文

この単元が終わると、受講者は、値ごとに処理を割り当て、同じ処理を使う候補や、どの候補にも合わない値を扱えます。

単元は `u02-switch`、4 トピック、予定時間は 1.5 時間です。`SRC-typescriptbook-statements-switch` は分岐と `default`、`SRC-typescriptbook-statements-switch-fallthrough` はフォールスルーと `break`、`SRC-mdn-js-switch-20261130` は `case` のブロック、`SRC-typescriptbook-statements-exception` は分岐から例外を投げる場合の根拠に使います。

### レッスン 2-1 候補ごとの行き先を決める

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 2-1-1 | `l1-switch-flow/t1-default` | どの候補にも合わない値を扱う | 数値の閲覧室コードを `switch` で調べ、どの `case` にも一致しないときは `default` で案内を返せる。 | switch・default | 問1 | 新方式 |
| 2-1-2 | `l1-switch-flow/t2-shared-cases` | 複数の case から同じ処理へ進む | 紙の申込書と窓口申請の `case` を続けて書き、同じ案内を 1 か所から返せる。 | case・フォールスルー | 問2〜問20 | 新方式 |
| 2-1-3 | `l1-switch-flow/t3-case-block` | case の中だけで変数を使う | 予約延長の `case` を波かっこで囲み、その中だけで必要な残り日数を計算できる。 | — | — | 新方式 |
| 2-1-4 | `l1-switch-flow/t4-switch-break` | switch のあとへ進む | `case` で返却先の表示を決めて `break` し、`switch` の外で共通の案内を表示できる。 | break | 応用問題 | 新方式 |

2-1-2 では同じ処理を共有する空の `case` を追います。未知の値を拒む場合は、既習の `throw new Error` を `default` に置けます。2-1-4 は `return` なら関数を終え、`break` なら `switch` のあとへ進むことを実行で確かめます。応用問題の前には両方の終了位置を区別できるようにします。

## 第 3 単元 q03 for文と for-of文

この単元が終わると、受講者は、要素だけが必要か位置も必要かを判断し、配列や文字列を走査して結果を組み立てられます。

単元は `u03-for-loops`、10 トピック、予定時間は 2 時間です。`SRC-typescriptbook-statements-for-of` は反復と更新式、`SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array` は添字と要素の有無、`SRC-typescriptbook-values-types-variables-array-destructuring-assignment-from-array` は組の取り出しに使います。`SRC-mdn-js-array-push` は結果の追加、`SRC-mdn-js-array-slice-20261203` は区間の終端、`SRC-mdn-js-string-repeat-20261130` は問20の既習の文字列操作を確認する出典です。配列の `entries()` は台帳候補の MDN を参照します。

### レッスン 3-1 位置を使って取り出す

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 3-1-1 | `l1-positions/t1-best-index` | 条件に合う位置を覚える | 棚を前から走査し、空きが最も少ない棚が見つかるたびに位置を記録できる。 | — | 問1〜問5 | 新方式 |
| 3-1-2 | `l1-positions/t2-descending-index` | 末尾から前へたどる | 返却記録を `length - 1` から 0 まで添字で読み、新しい記録から順に表示できる。 | — | 問6・問7 | 新方式 |
| 3-1-3 | `l1-positions/t3-step` | 一定の間隔で進む | `shelfIndex += 3` を更新式にして、棚を 3 つおきに点検できる。 | — | 問8 | 新方式 |
| 3-1-4 | `l1-positions/t4-array-entries` | 配列から位置と値を一緒に受け取る | `for (const [position, bookTitle] of returns.entries())` で返却の順番と書名を一緒に読める。 | entries | 問9・問10 | 新方式 |
| 3-1-5 | `l1-positions/t5-text-positions` | 文字列から当てはまる位置を集める | 棚番号の文字列を添字で読み、数字の位置だけを新しい配列に集められる。 | — | 問11〜問14 | 新方式 |

問1〜問3と問5は `for-of` や累積の復習です。3-1-1・3-1-2 では範囲内のループでも添字アクセスの型に `undefined` が残るため、取り出した値を確認します。3-1-4 で導入する配列の `entries` は、02章の `Object.entries` とは別の語として扱います。3-1-5 は半角の棚番号で実行します。文字列の添字と `for-of` の反復単位が常に一致するとは扱いません。問13・問14 は条件に当たった時点で関数から返す練習です。

### レッスン 3-2 配列を組み立てる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 3-2-1 | `l2-build-arrays/t1-running-values` | 更新のたびに途中の値を残す | 購入費を足すたびに残り予算を配列へ追加し、各注文後の残額を残せる。 | — | 問15 | 新方式 |
| 3-2-2 | `l2-build-arrays/t2-paired-indices` | 同じ位置の要素を組にする | 棚札と点検記録の配列を短い方の長さまで走査し、同じ位置の情報を組にできる。 | — | 問16 | 新方式 |
| 3-2-3 | `l2-build-arrays/t3-nested-loops` | 外側の要素ごとに中を走査する | 部屋ごとに棚の並びを取り出し、二重ループで全室の棚札を 1 枚の一覧にできる。 | 二重ループ | 問17・問18 | 新方式 |
| 3-2-4 | `l2-build-arrays/t4-seen-values` | 先に記録した値を見分ける | 貸出記録の会員番号を前から調べ、結果の配列にまだ無い番号だけを追加できる。 | — | 問19・問20 | 新方式 |
| 3-2-5 | `l2-build-arrays/t5-slice-by-step` | 次の開始位置まで切り出す | 予約一覧の開始位置を 3 つずつ進め、`slice` で表示用のページに分けられる。 | — | 応用問題 | 新方式 |

3-2-2 は両側の値が取れるところまでを対象にし、添字アクセスへの型の確認も行います。3-2-5 では末尾の短い区間を残します。応用問題の解答例は、位置が進まなくなる入力を先に例外にします。

## 第 4 単元 q04 while文と break・continue

この単元が終わると、受講者は、次の状態と終了条件を決め、繰り返しの途中で処理を飛ばしたり抜けたりできます。

単元は `u04-while-loops`、11 トピック、予定時間は 2 時間です。`SRC-typescriptbook-statements-for-of` はループからの終了や制御の根拠、`SRC-typescriptbook-values-types-variables-number` は割り算と余り、`SRC-typescriptbook-values-types-variables-array-array-operations` は `unshift` が配列を変更することに使います。`while`・`do-while`・`continue`・`break`・`/=` は台帳候補の MDN も参照します。

### レッスン 4-1 条件を満たす間だけ進める

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 4-1-1 | `l1-progress/t1-no-progress` | 更新が止まる初期値を先に扱う | 返却箱の冊数が 0 のときは、冊数を割って仕分けるループに入る前に返せる。 | — | 問1 | 新方式 |
| 4-1-2 | `l1-progress/t2-divide-assignment` | 割った結果を同じ変数へ入れる | `copiesPerCart /= 3` で、1 台あたりの冊数を 3 分の 1 に更新できる。 | /= | 問2〜問4 | 新方式 |
| 4-1-3 | `l1-progress/t3-next-value-limit` | 次の更新が上限内かを調べる | 新しい本を載せたあとの重さを条件にして、棚の耐荷重に収まる間だけ冊数を増やせる。 | — | 問5 | 新方式 |
| 4-1-4 | `l1-progress/t4-append-digit` | 数の末尾に桁を足す | 整理番号の数字を数値として集め、これまでの値を 10 倍して次の 1 桁を足せる。 | — | 問6・問7 | 新方式 |
| 4-1-5 | `l1-progress/t5-predicate-loop` | 補助関数の判定で繰り返す | 予約番号が使用中かを調べる関数を条件に使い、空き番号が見つかるまで候補を進められる。 | — | 問8・問9 | 新方式 |

問1 は 01章の桁を落とす `while` の復習です。問2 は 0 を割っても 0 のままなので、4-1-1 と 4-1-2 を両方使います。問7 の終了条件も、次に試す候補が範囲に入るかという見方で追います。

### レッスン 4-2 途中で行き先を変える

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 4-2-1 | `l2-loop-control/t1-continue` | その回の残りを飛ばす | 貸出記録の位置を先に進め、取消済みの記録は `continue` で集計から外せる。 | continue | 問10 | 新方式 |
| 4-2-2 | `l2-loop-control/t2-loop-break` | 見つけたらループのあとへ進む | 空きの閲覧席を見つけた時点で `break` し、ループの外で席番号を表示できる。 | — | 問11〜問13 | 新方式 |
| 4-2-3 | `l2-loop-control/t3-nested-while` | 外側の反復ごとに集計し直す | 未整理の部屋を 1 室ずつ選び、部屋が変わるたびに内側の棚の集計を 0 から始められる。 | — | 問14 | 新方式 |
| 4-2-4 | `l2-loop-control/t4-do-while` | 最初の 1 回を実行する | 最初の点検記録を付けてから継続条件を調べる処理を `do-while` で書ける。 | do-while | 問15〜問19 | 新方式 |

4-2-1 では `while` の更新を飛ばすと同じ入力を読み続けることを確認します。q04 問18 の `for-of` では次の要素に進みます。4-2-2 は 2-1-4 と同じ `break` を、ループの終了に使う例です。問12・問13では文字列の添字が範囲外になると `undefined` のため、条件が成り立たなくなることも確認します。

### レッスン 4-3 取り出した値を前へ足す

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 4-3-1 | `l3-prepend/t1-unshift` | 配列の先頭に追加する | 優先予約の札を `unshift` で作業用の配列の先頭に追加できる。 | unshift | 問20 | 新方式 |
| 4-3-2 | `l3-prepend/t2-remainder-digits` | 余りから別の基数の表記を作る | 棚の管理番号を 8 で繰り返し割り、余りを先頭に足して 8 進表記にできる。 | 基数 | 応用問題 | 新方式 |

4-3-1 では作業用に用意した配列だけを変更します。4-3-2 は 10 進の桁を取り出す既習の手順を別の基数で使い、0 の表記を先に確かめます。

## 第 5 単元 q05 例外処理

この単元が終わると、受講者は、失敗しうる処理を囲み、受け取った例外を確かめて、回復・伝達・後片付けの処理を書けます。

単元は `u05-exceptions`、19 トピック、予定時間は 2 時間です。`SRC-typescriptbook-statements-exception` は捕捉と `finally`、`SRC-typescriptbook-builtin-api-error` は `Error` の情報、`SRC-typescriptbook-statements-unknown` と `SRC-typescriptlang-handbook-narrowing-20261130` は `unknown` と各確認による絞り込み、`SRC-typescriptbook-functions-void-type` は戻り値、`SRC-typescriptbook-values-types-variables-bigint` は長整数への変換、`SRC-typescriptbook-builtin-api-regexp` は正規表現の根拠に使います。JSON、URL、URI の復号、エラーの原因と正規表現の詳細は台帳候補も参照します。

### レッスン 5-1 入力の形と例外を確かめる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 5-1-1 | `l1-input-checks/t1-regex-boundaries` | 文字列全体を照合する | `/^A\d$/` で棚札が A と数字 1 桁だけでできているか判定できる。 | アンカー | 問1・問2 | 新方式 |
| 5-1-2 | `l1-input-checks/t2-regex-quantity` | 文字の出現回数を決める | `/^R-?\d+$/` で R に任意のハイフンと 1 桁以上の数字が続く返却番号を確かめられる。 | 量指定子 | 問3・問4 | 新方式 |
| 5-1-3 | `l1-input-checks/t3-catch-failure` | 例外が出たときの処理を書く | 蔵書の読み込み関数を `try` で呼び、例外が出たときだけ `catch` で予備の案内を返せる。 | try・catch | — | 新方式 |
| 5-1-4 | `l1-input-checks/t4-read-json` | JSON の文字列から値を読み取る | 保存した棚の情報を `JSON.parse` で読み、JSON の形が崩れた場合は `catch` に進むことを説明できる。 | JSON.parse | 問5 | 新方式 |

問1・問2 は入力の範囲を確かめて例外を投げる復習です。5-1-3 では投げられた値を使わず `catch {}` の形から始めます。5-1-4 は JSON として読めることを確かめ、読み取ったプロパティを使うのは 5-3-6 で扱います。

### レッスン 5-2 失敗する操作を囲む

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 5-2-1 | `l2-handle-errors/t1-url` | URL の文字列を読み取る | 図書室の案内リンクを `new URL(text)` で読み、基準 URL なしで読めない入力の例外を捕まえられる。 | URL | 問6 | 新方式 |
| 5-2-2 | `l2-handle-errors/t2-hostname` | URL からホスト名を読む | 読めた案内リンクの `hostname` を取り出せる。 | hostname | 問7・問8 | 新方式 |
| 5-2-3 | `l2-handle-errors/t3-decode-component` | URL の一部を元の文字に戻す | URL に埋めた書名の一部分を `decodeURIComponent` で戻し、不正な符号化なら予備の表示にできる。 | decodeURIComponent | 問9 | 新方式 |
| 5-2-4 | `l2-handle-errors/t4-unknown` | 型が分からない値を受け取る | 外部の通知を `unknown` で受け、文字列だと確認した箇所でだけ文字列の操作を使える。 | unknown | — | 新方式 |
| 5-2-5 | `l2-handle-errors/t5-instanceof-message` | Error と確かめて理由を読む | 貸出端末の通知を `instanceof Error` で確かめ、絞り込んだ箇所で `message` を表示できる。 | instanceof・Error.message | 問10 | 新方式 |
| 5-2-6 | `l2-handle-errors/t6-error-name` | エラーの種類の名前を読む | 返却処理で受け取った `Error` の `name` を記録できる。 | Error.name | 問11 | 新方式 |

問8 は既習の `repeat` が負の回数で失敗するケースです。5-1-3 の戻り値への切り替えを使います。5-2-4 と 5-2-5 では、`strict` の `catch (error)` も `unknown` になることを確認します。問10 の解答例は `Error` 以外も既習の `String` で表示します。

### レッスン 5-3 失敗の種類を区別する

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 5-3-1 | `l3-validate-values/t1-bigint-conversion` | 長い整数の文字列を変換する | 数値に丸めず `BigInt` で長い資料番号を整数として読み、読めない入力の例外を捕まえられる。 | BigInt | 問12 | 新方式 |
| 5-3-2 | `l3-validate-values/t2-void-validator` | 値を返さない検証を書く | 棚札を確認する関数に戻り値の型 `void` を書き、条件を満たせば処理を終えられる。 | void | 問13 | 新方式 |
| 5-3-3 | `l3-validate-values/t3-range-error` | 範囲外を例外の種類で伝える | 閲覧室の座席番号が決まった範囲から外れた場合に `RangeError` を投げられる。 | RangeError | 問14・問15 | 新方式 |
| 5-3-4 | `l3-validate-values/t4-non-null-object` | null を除いてオブジェクトに絞る | 外部から来た蔵書情報について `typeof` と `!== null` を合わせ、プロパティを調べられる値に絞れる。 | — | — | 新方式 |
| 5-3-5 | `l3-validate-values/t5-property-in` | プロパティの有無を確かめる | 絞り込んだ蔵書情報に `"loanDays" in entry` と書き、キーがある側で値を取り出せる。 | in 演算子 | — | 新方式 |
| 5-3-6 | `l3-validate-values/t6-validate-json-field` | JSON から読んだプロパティの型も確かめる | JSON から得た値を `unknown` として受け、存在と型を確認した貸出日数だけを数値として使える。 | — | 問16 | 新方式 |

`bigint` と `123n` は 01章の発展問題に出ています。5-3-1 は文字列からの変換と失敗に絞ります。5-3-3 のあとでは 5-2-5 を使って `instanceof RangeError` で確認します。5-3-4 は `typeof null` が `"object"` になること、5-3-5 は `in` が継承したプロパティも含めて確認し、値の型はまだ決まらないことを見せます。

### レッスン 5-4 例外のあとに必要な処理をする

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 5-4-1 | `l4-recover-and-clean-up/t1-catch-each` | 1 件失敗しても次の記録を読む | 貸出記録の読取りをループの中で 1 件ずつ囲み、その件の失敗を控えて次の記録へ進める。 | — | 問17 | 新方式 |
| 5-4-2 | `l4-recover-and-clean-up/t2-error-cause` | 元の例外を残して伝える | 棚一覧を読み込めなかったとき、案内用の `Error` の `cause` に受け取った値を残せる。 | Error.cause | 問18 | 新方式 |
| 5-4-3 | `l4-recover-and-clean-up/t3-finally` | どちらの経路でも後片付けする | 貸出処理の成否にかかわらず `finally` で端末の使用中表示を解除できる。 | finally | 問19・問20・応用問題 | 新方式 |

5-4-3 では `try` や `catch` が `return` する経路でも、戻る前に `finally` が動くことを確かめます。応用問題は、確認関数、失敗時の戻り値、1 件ごとの捕捉を組み合わせます。

## 第 6 単元 q06 unknown型と型の絞り込み

この単元が終わると、受講者は、入力の種類と中身を確かめ、確認できた値だけを使えます。

単元は `u06-unknown-narrowing`、6 トピック、予定時間は 1.5 時間です。`SRC-typescriptbook-statements-unknown` は未確認の入力、`SRC-typescriptbook-statements-control-flow-analysis-and-type-guard` と `SRC-typescriptlang-handbook-narrowing-20261130` は各分岐で残る型、`SRC-typescriptbook-values-types-variables-array-readonly-array` は引数の配列、`SRC-mdn-js-number-20261119` は数値変換と有限性の根拠に使います。配列の識別は台帳候補の MDN も参照します。

### レッスン 6-1 配列と要素を確かめる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 6-1-1 | `l1-check-arrays/t1-is-array` | 配列かを確かめる | 図書室の受取記録を `Array.isArray` で調べ、配列だと分かった側で件数を読める。 | Array.isArray | 問1〜問3 | 新方式 |
| 6-1-2 | `l1-check-arrays/t2-classify-values` | 個別の種類を先に拾う | 値が `null` か配列かを先に調べ、残った読取値には `typeof` の結果を使える。 | — | 問4〜問8 | 新方式 |
| 6-1-3 | `l1-check-arrays/t3-unknown-elements` | 要素ごとに型を確認する | `readonly unknown[]` で受け取った棚札候補から、文字列の値だけを表示できる。 | — | 問9〜問13 | 新方式 |
| 6-1-4 | `l1-check-arrays/t4-preserve-element-unknown` | 配列の中身の確認を続ける | 配列だと分かった返却記録を `readonly unknown[]` として読み、各要素の型を確かめられる。 | — | 問14〜問18 | 新方式 |

問1 は 5-2-4 の復習です。問7・問8 は既習の `Date` に 5-2-5 の `instanceof` を使い、有効な日時を入力例にします。6-1-4 では `Array.isArray` の判定から要素の型までは分からないことを確かめ、単独の要素に `unknown` の注釈を付ける問17 ともつなげます。

### レッスン 6-2 使う値を選ぶ

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 6-2-1 | `l2-select-values/t1-object-without-array` | null と配列を除く | 読み込んだ蔵書情報が `object` に当たり、かつ `null` と配列のどちらでもないことを確かめられる。 | — | 問19・問20 | 新方式 |
| 6-2-2 | `l2-select-values/t2-normalize-number` | 違う型の値から有限な数値を得る | 延滞日数の入力を数値か空でない文字列に分け、有限な数値にできる場合だけ採用できる。 | — | 応用問題 | 新方式 |

問20では `JSON.parse` と `unknown` を 5-3-6 と同じ要領で使います。6-2-2 は空文字列や空白だけの文字列を変換前に外します。数値型になったことと有限であることはそれぞれ確かめます。

## 第 7 単元 q07 never型と網羅性のチェック

この単元が終わると、受講者は、型に候補を足したときに、書き忘れた分岐を TypeScript の型の確認で見つけられます。

単元は `u07-never-exhaustiveness`、5 トピック、予定時間は 1.5 時間です。`SRC-typescriptbook-statements-never` は値を返さない関数と網羅性、`SRC-typescriptlang-handbook-narrowing-20261130` は残った候補が `never` になる仕組み、`SRC-typescriptbook-values-types-variables-discriminated-union` はオブジェクト全体の絞り込み、`SRC-typescriptbook-statements-switch` は分岐を抜ける流れに使います。文字列化は台帳候補の MDN を参照します。

### レッスン 7-1 残った候補を型で確かめる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 7-1-1 | `l1-exhaustiveness/t1-never-return` | 呼び出し元へ値を返さない関数を書く | 読取を中断する `stopCatalogRead` に戻り値 `never` を書き、必ず例外を投げる関数を作れる。 | never | — | 新方式 |
| 7-1-2 | `l1-exhaustiveness/t2-json-stringify` | 記録に添える値を JSON 文字列にする | 文字列の棚コードを `JSON.stringify` に渡し、引用符を含む表示で記録できる。 | JSON.stringify | — | 新方式 |
| 7-1-3 | `l1-exhaustiveness/t3-check-unhandled` | 残りの候補が無いことを確かめる | 閲覧券の区分を `switch` で分け、`default` に残る値を `never` 型の引数に渡して分岐の漏れを検出できる。 | 網羅性のチェック | 問1〜問6 | 新方式 |
| 7-1-4 | `l1-exhaustiveness/t4-check-tagged-record` | オブジェクト全体の候補を確かめる | `{ channel: "desk"; counterCode: string }` と `{ channel: "box"; binCode: string }` を分け、残るオブジェクト全体を `never` 型の引数に渡せる。 | — | 問7〜問14 | 新方式 |
| 7-1-5 | `l1-exhaustiveness/t5-count-with-switch` | 分岐を確認しながら分類ごとに数える | 資料の貸出経路を `switch` で集計し、各回は `break` でその分岐を出て、未処理の経路は `default` の型の確認で見つけられる。 | — | 問15〜問20・応用問題 | 新方式 |

7-1-1 では `void` の検証からは呼び出し元へ戻れることも、実行の行き先で振り返ります。7-1-2 の例には JSON にできる文字列を使います。7-1-3 の補助関数には問題と異なる名前 `rejectUnlistedPass` を使い、候補を 1 つ増やしたときに `default` の呼び出しが型検査で止まる箇所を示します。7-1-5 では `break` のあと次の資料へ進みます。問14 の一般の文字列の検証と問20の優先順は既習の組み合わせです。

## 第 8 単元 q08 文字列の解析

この単元が終わると、受講者は、入力を区切って形と値を確かめ、読み取りと実行の成功・失敗を結果として返せます。

単元は `u08-string-parsing`、14 トピック、予定時間は 2 時間です。`SRC-mdn-js-string-indexof-20261130` と `SRC-mdn-js-string-slice` は位置と切り出し、`SRC-mdn-js-string-split-20261203` と `SRC-mdn-js-array-map-20261203` は分割と変換、`SRC-mdn-js-number-20261119` は数値への変換と検証に使います。`SRC-typescriptbook-builtin-api-regexp` は照合の基本、`SRC-typescriptbook-statements-exception` と `SRC-typescriptbook-values-types-variables-discriminated-union` は例外を結果に変える根拠に使います。正規表現の各記号と `exec`、基数つきの `parseInt` は台帳候補の MDN を参照します。

### レッスン 8-1 区切った値を検証する

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 8-1-1 | `l1-delimited-input/t1-first-separator` | 最初の区切りだけで分ける | 閲覧席の番号とメモを、最初の `:` の位置で分け、メモの中の `:` を残せる。 | — | 問1 | 新方式 |
| 8-1-2 | `l1-delimited-input/t2-check-number-parts` | 数値候補を 1 つずつ確かめる | 区切った棚の計測値を、空の欄と有限な数にできない欄を断りながら数値にできる。 | — | 問2・問3 | 新方式 |
| 8-1-3 | `l1-delimited-input/t3-check-part-count` | 欄の数を確かめる | 書架の「室／列／段」を区切り、3 欄がそろうときだけ組にできる。 | — | 問4 | 新方式 |
| 8-1-4 | `l1-delimited-input/t4-map-number` | 分割した要素を数値に変える | 棚の寸法の文字列配列から `.map(Number)` で数値の配列を作り、変換結果を確認できる。 | — | 問5 | 新方式 |

8-1-3 は余分な値を残余の配列で見つける形と、配列の長さを調べる形を同じ欄数の判定として扱います。分割後の長さだけで添字アクセスや分割代入から `undefined` が消えるとは限らないので、必要なら値の有無も確認します。8-1-4 では、問5の解答例が分割後の個数と整数性を確かめる範囲を扱います。月日が実在するかまでの検証には広げません。

### レッスン 8-2 形で切り出す

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 8-2-1 | `l2-patterns/t1-regex-alternatives` | 正規表現で候補を選べるようにする | `/^(紙\|電子)券$/` で 2 種類の閲覧券の表記に一致するか調べられる。 | 選言 | — | 新方式 |
| 8-2-2 | `l2-patterns/t2-capture-parts` | 一致した文字列の一部を取り出す | `/^棚(\d+)$/.exec(text)` で棚番号の数字部分を取り出し、一致が無ければ別の案内を出せる。 | exec・キャプチャグループ | 問6 | 新方式 |
| 8-2-3 | `l2-patterns/t3-trailing-unit` | 末尾 1 文字を分ける | 返却通知の末尾の区分符号を `slice(-1)` で読み、残りの文字列を `slice(0, -1)` で取り出せる。 | — | 問7・問8 | 新方式 |
| 8-2-4 | `l2-patterns/t4-fixed-width` | 桁数を決めて照合する | `/^T\d{4}$/` で臨時の資料番号が T と半角数字 4 桁かを確かめられる。 | — | — | 新方式 |
| 8-2-5 | `l2-patterns/t5-hexadecimal` | 16 進表記を数値として読む | 桁を確認した棚バーコードの一部を `Number.parseInt(code, 16)` で数値に直せる。 | 16 進数 | 問9・問10 | 新方式 |

8-2-2 では一致しなければ `null`、一致すれば添字 0 が一致全体で、添字 1 以降が捕まえた部分です。添字から読み出した値の有無も確かめます。8-2-4 は 5-1-2 の量指定子を固定回数に使います。8-2-5 は 01章の基数 10 の `Number.parseInt` を基数 16 で使います。

### レッスン 8-3 解析した値を使う

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 8-3-1 | `l3-use-parsed-values/t1-build-lookup` | 分割した組から辞書を作る | 棚の案内を 1 組ずつ読み、棚番号をキーにして表示名を書き足せる。 | — | 問11・問12 | 新方式 |
| 8-3-2 | `l3-use-parsed-values/t2-escape-dot` | ドットそのものを照合する | 資料の整理番号 `A.12` の区切りを `\.` で指定し、別の記号が入った入力を見分けられる。 | エスケープ | 問13 | 新方式 |
| 8-3-3 | `l3-use-parsed-values/t3-compare-parts` | 最初に異なる番号で順序を決める | 区切って数値にした分類番号を先頭から比べ、最初に違う値で棚順を決められる。 | — | 問14・問15 | 新方式 |
| 8-3-4 | `l3-use-parsed-values/t4-whitespace-separator` | 空白のまとまりを区切りにする | 返却受付の入力を `trim().split(/\s+/)` で分け、続く空白を 1 か所の区切りとして扱える。 | — | 問16〜問20 | 新方式 |
| 8-3-5 | `l3-use-parsed-values/t5-return-outcome` | 解析と処理の失敗を同じ形で返す | 貸出延長の申込みを読み取って処理し、どちらで例外が出ても `{ done: false, notice }` の形で返せる。 | — | 総合問題 | 新方式 |

8-3-1 の題材は図書室内の案内用データです。問11の区切り規則を URL 全般の解析規則として扱いません。8-3-4 は空の入力と不足・余分な欄も確かめます。総合問題の型と関数の構成は、q02・q05・q06・q07 と 03章の Result 型を使う練習です。

## 発展問題

単元は `u100-extra` (2 問) で、予定時間は 1 時間です。8 単元を終えたあとに調べながら解きます。トピックとトピックを指す `after` は設けません。

- **発展1 ラベル付き break。** 二重ループで最初に見つかった組や位置を残して外側まで抜けます。関数からの早期 `return` でも書けることを、雛形の指定どおりコメントで説明します。`SRC-typescriptbook-statements-for-of` と台帳候補の MDN のラベル・`break` を参照します。
- **発展2 finally。** 1 件ずつ JSON を読み、JSON の形が崩れた場合と、読めた値が数値でない場合を別の理由として記録します。どちらの経路でも 1 件処理した記録を残します。入れ子の `try` は、内側で読み取りの失敗だけを受け取るために使います。`SRC-typescriptbook-statements-exception` と台帳候補の `JSON.parse` を参照します。

## 台帳に足す候補

- q01・q04 の複合代入。 [MDN Subtraction assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction_assignment)、[MDN Division assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division_assignment)
- q03 の配列の位置と値の組、q06 の配列の識別。 [MDN Array.prototype.entries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/entries)、[MDN Array.isArray()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray)
- q04 の条件を調べる位置とループの移動、発展1のラベル。 [MDN while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while)、[MDN do...while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/do...while)、[MDN continue](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/continue)、[MDN break](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/break)、[MDN Labeled statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/label)
- q05・q06・発展2の JSON の読取りと構文エラー、q07 の文字列化。 [MDN JSON.parse()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)、[MDN JSON.stringify()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
- q05 の URL の読取り、ホスト名、復号、変換時の例外、例外の原因。 [MDN URL()](https://developer.mozilla.org/en-US/docs/Web/API/URL/URL)、[MDN URL.hostname](https://developer.mozilla.org/en-US/docs/Web/API/URL/hostname)、[MDN decodeURIComponent()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent)、[MDN BigInt()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt)、[MDN Error.cause](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause)
- q05・q08 の正規表現の記号と一致からの取出し、q08 の基数指定。 [MDN Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)、[MDN Input boundary assertion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion)、[MDN Quantifier](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Quantifier)、[MDN RegExp.prototype.exec()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec)、[MDN Number.parseInt()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseInt)

## 動画を作るとき

- 1 本ずつ作って確認します (絵コンテ → `video:verify-sources` → 静止画 → 動画 → アップロード)。
- 絵コンテの `brief.goal` に表のゴールを写します。冒頭の自動タイトルで題を伝え、コードと出力を使って同じ図書室の例を最後まで追います。
- 3 択の確認問題は新しい用語や考え方を見せた直後に置きます。場面の `sources` には、資料の該当箇所から確認した引用を書きます。
- スライドの参考リンクの近くに「説明とコード例は教材用に作成しています。」と書きます。
- 作った動画の列を「新方式」に直します。
