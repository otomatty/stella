# 開発ラボG 第1部 06章 クラス — カリキュラム

通常の 5 単元と発展問題の 1 単元で、10 レッスン・37 トピックです。提出する問題は、q01〜q05 のドリルと応用問題または総合問題が各 1 件、発展問題が 2 件の計 12 件です。各ドリルには問1〜問20があり、小問を個別に数えると章全体で 107 問です。動画 37 本はすべて未着手です。

## 作り方の方針

1. **新しい書き方 1 つにトピック 1 つ。** 動画 1 本で書き方や判断を 1 つ示します。ドリル全体が 1 件の `problem` です。ドリルの `after` には、ドリル内の全問に必要な最後のトピックの ID を書きます。応用問題・総合問題の `after` も、それぞれに必要な最後の ID を書きます。同じ ID を使う場合は、課題の定義順にドリル、応用問題と並べます。
2. **動画 1 本にゴールを 1 つ決めます。** 表のゴールを絵コンテの `brief.goal` に写します。スライドの `takeaway` は 1 文にします。
3. **章を通して題材は「町の図書室」です。** 本、会員、貸出、返却、予約、閲覧席、棚、延滞、開館時間を例にします。動画 1 本で同じ例を通します。課題と同じクラス名や、課題と同じ型・プロパティの組み合わせは教材例に使いません。
4. **実物を見せます。** スライドは 4〜6 枚です。コード例には必要な定義を添え、`console.log` と処理行のコメントで結果を追えるようにします。主な処理は 5 行以内を目安にします。ステージの環境は `ts-test-01`、配布する 6 課題は `ts-test-02` です。課題は TypeScript 7.0.2、`target: ES2022`、`module: ESNext`、`moduleResolution: Bundler` で、`strict`・`noUncheckedIndexedAccess`・`noImplicitOverride`・`noEmit`・`skipLibCheck` が有効です。診断文を載せるときは、この設定で出る英語の文を確かめます。トップレベルの変数名に `name`・`status`・`length` は使いません。
5. **01〜05章で習った書き方は既習として使います。** `メソッド`、`readonly`、`instanceof` は既習です。06章ではクラスでの使い方を確かめます。語彙台帳はステージごとなので、06章の `requires` には06章の先行トピックで導入した語を書きます。
6. **新しい用語や考え方を見せた直後に、3 択で確かめます。** 考える時間を 5 秒取り、答えを言ってから A・B・C の順に選択肢を一つずつ解説します。

## 05章までに無く、06章で説明が要る書き方

課題の定義、雛形のコメント、解答例、テストを照合しました。既習の構文をクラスで使うときに、新しい判断が要る箇所も表に入れています。

| 書き方 | 最初に要る問題 | 説明するトピック |
| --- | --- | --- |
| `class` を宣言し、自作クラスから `new` で値を作る | q01 問1 | 1-1-1 |
| 型を付けてフィールドを宣言し、宣言時に固定の初期値を置く | q01 問1・問4 | 1-1-2 |
| `constructor` で受け取った値を `this` のフィールドに入れる | q01 問1 | 1-1-3 |
| クラスの中に型を付けてメソッドを書き、フィールドを読む | q01 問1 | 1-1-4 |
| インスタンスごとに空配列を用意する、メソッドで変更した値を次の呼び出しで使う | q01 問9・問4 | 1-2-1・1-2-2 |
| `shift()` で先頭を取り出し、空なら `undefined` を返す | q01 問10 | 1-2-3 |
| 自作クラスの名前を引数と戻り値の型に使い、新しいインスタンスを返す | q01 問17 | 1-2-4 |
| 作ったときの値を別のフィールドに残して復元する | q01 応用問題 | 1-2-5 |
| クラスのフィールドに `readonly` を付ける | q02 問1 | 2-1-1 |
| `private` で公開範囲を絞り、既定の `public` と使い分ける | q02 問2（既定の公開は q01 問1 から使います） | 2-1-2 |
| 修飾子付きのコンストラクタ引数でフィールドも宣言する | q02 問1（解答例で使います） | 2-1-3 |
| 受け取る配列と返す配列をコピーして内部の配列を守る | q02 問12・問15 | 2-1-4・2-1-5 |
| `extends` で親クラスのフィールドと初期化を引き継ぐ、`protected` を子クラスで読む | q02 問20 | 2-2-1・2-2-2 |
| コンストラクタで受け取った初期値を確かめてから保存する | q02 応用問題 | 2-2-3 |
| `interface` で必要なフィールドを書く、`implements` でクラスが形を満たすか確かめる | q03 問1 | 3-1-1・3-1-2 |
| インターフェースにメソッドの引数と戻り値の型を書く | q03 問2 | 3-1-3 |
| 異なる実装を共通のインターフェースの配列で受け取る | q03 問6 | 3-1-4 |
| インターフェースのプロパティに `readonly` を付ける、`extends` で必要な項目を足す | q03 問7・問8 | 3-2-1・3-2-2 |
| オブジェクトの形を表す `interface` と `type` の使い分けを説明する | q03 応用問題 | 3-2-3 |
| `override` で親のメソッドを上書きする、子の `constructor` から `super(…)` を呼ぶ | q04 問1・問2 | 4-1-1・4-1-2 |
| 親から引き継いだメソッドの `this` が子の上書きを呼ぶ | q04 問6 | 4-1-3 |
| `super.メソッド()` で親の処理を再利用する | q04 問7 | 4-2-1 |
| 既習の `instanceof` で自作クラスのインスタンスを見分ける | q04 問11（親のクラスに当てはまることは問1のテストで確認します） | 4-2-2 |
| 親クラス型の配列に子を混ぜ、各インスタンスのメソッドを呼ぶ | q04 問12（親の型で受け取る形は問2のテストでも使います） | 4-2-3 |
| 同じキーの記録があれば更新し、無ければ追加する | q05 問3 | 5-1-1 |
| 選んだ位置から `splice` で 1 件を取り除いて返す | q05 問8 | 5-1-2 |
| 値を確かめ、読み出した記録に状態の変更を残す | q05 問9 | 5-1-3 |
| 期限を過ぎた記録を内部の履歴から落としてから、受付の可否を決める | q05 問18 | 5-1-4 |
| 別のクラスのインスタンスをフィールドに持たせ、処理を任せる | q05 総合問題 | 5-2-1 |
| 複数のメソッドが使う検索と失敗時の処理を `private` なメソッドにまとめる | q05 総合問題（解答例で使います） | 5-2-2 |
| 戻り値を通じた書き換えを防ぐため、配列の中のオブジェクトもコピーする | q05 総合問題 | 5-2-3 |
| `abstract class` と本体のない `abstract` メソッドを使う | 発展1 | 発展問題の節（自習） |
| `static` フィールド・メソッド、getter・setter、戻り値の型 `this` でメソッドをつなぐ | 発展2 | 発展問題の節（自習） |

## 問題の並びについて気づいたこと (問題は変えていません)

- **q01** は問1でクラス・フィールド・初期化・メソッドを一緒に使います。固定の初期値は問4、空配列での初期化は問9で初めて要ります。先頭を取り出す `shift` は問10、同じクラスの値を受け取って新しい値を返す形は問17で初めて要ります。応用問題は初期値を別に保存すれば解けます。解答例の `private readonly` は q02 の学習事項で、q01 の問題文とテストはこの修飾を求めていません。
- **q02** の問1で読み取り専用のフィールド、問2で `private` が初めて要ります。問12では受け取った配列を保存する前、問15では内部の配列を返す前にコピーします。問20で初めてクラスの継承が要るので、`protected` の直前で `extends` の最小形を扱います。応用問題では操作前の検証に加え、作る時点でも初期値を検証します。
- **q03** は問1で `interface` と `implements` を使います。問2でメソッドの形、問6で異なる実装の混在、問7で読み取り専用、問8でインターフェースの継承が初めて要ります。問4・問15のオブジェクトリテラルは既習の構造的型付けで読めます。応用問題の集計や最大値の選択は既習です。最後に `interface` と `type` の選び方を扱います。
- **q04** は問1で `override`、問2で `super(…)`、問7で `super.メソッド()` が初めて要ります。`protected` は問5で再利用します。問11では自作クラスを `instanceof` で見分け、問12では親の型の配列に入った値のメソッドを呼びます。応用問題の集計と人数の数え上げにも同じ書き方を使うため、ドリルと応用問題は同じトピックのあとに置きます。
- **q05** の問1の番号と添字の変換、問2の余りによる循環、問4のエラー、問5の並べ替え、問6の配列のコピーは既習です。問8で添字を指定して取り出す `splice`、問9で読み出しに伴う記録の更新、問18で古い記録を捨ててからの受付判定が初めて要ります。総合問題では q01 のクラスを組み込み、削除後も番号を再利用しません。一覧は配列とその要素をコピーします。解答例では追加時に返す 1 件もコピーします。

## 表の読み方

ID は単元・レッスン・トピックの順です。パスは各単元の `modules/<単元>/` からの相対パスです。「導入する語」は `slides.md` の `introduces` に書きます。「あとに出す問題」は、その行の ID を `task.json` の `after` に書く問題です。「—」の行は次のトピックへ進みます。

予定時間は既存の課題時間 1.25 時間に、動画とスライドを合わせて 1 トピック約 10 分を足します。単元ごとに 0.25 時間刻みで切り上げます。発展問題は既存の 1 時間で見積もります。単元とステージの予定時間は教材を置くときに反映します。

## 第 1 単元 q01 クラスの基本

この単元が終わると、受講者は、クラスから値を作り、初期化したフィールドをメソッドで読み書きできます。

単元は `u01-class-basics`、9 トピック、予定時間は 2.75 時間です。`SRC-typescriptbook-object-oriented-class-constructor` と `SRC-typescriptbook-object-oriented-class-fields` はクラスを作って値を入れる説明、`SRC-typescriptbook-object-oriented-class-methods` はメソッドと `this`、`SRC-typescriptbook-object-oriented-class-field-initializers` は宣言時の初期化の根拠に使います。

### レッスン 1-1 クラスから値を作る

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 1-1-1 | `l1-create-instances/t1-class-new` | クラスから値を作る | `class ReturnDesk {}` を宣言し、`new ReturnDesk() === new ReturnDesk()` が `false` になることを確かめられる。 | クラス、インスタンス | — | 未着手 |
| 1-1-2 | `l1-create-instances/t2-typed-field` | フィールドに値を持たせる | `ShelfMarker` に `shelfCode: string = "A3"` と書き、`new ShelfMarker().shelfCode` から `"A3"` を読める。 | フィールド | — | 未着手 |
| 1-1-3 | `l1-create-instances/t3-constructor` | 作るときに値を渡す | `ShelfMarker` の `constructor(code: string)` で `this.shelfCode = code` と書き、`new ShelfMarker("B2").shelfCode` を `"B2"` にできる。 | コンストラクタ、this | — | 未着手 |
| 1-1-4 | `l1-create-instances/t4-class-method` | メソッドで値を読む | `ShelfMarker` に `notice(): string` を書き、`new ShelfMarker("B2").notice()` で `"棚 B2"` を返せる。 | — | — | 未着手 |

1-1-2 の固定値は問4で初めて要ります。1-1-3 では固定値の代わりに引数を使い、`strict` の下で宣言したフィールドを作成時に初期化します。問1のメソッドは 1-1-4 の形で書けます。

### レッスン 1-2 作った値を使い分ける

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 1-2-1 | `l2-use-instances/t1-own-array` | 作るたびに配列を用意する | `ReturnBasket` の `shelfCodes: string[] = []` を使い、2 個のかごの片方に `"B2"` を足しても、もう片方は空のままだと確かめられる。 | — | — | 未着手 |
| 1-2-2 | `l2-use-instances/t2-update-field` | 更新した値を次に使う | `ReadingSession` の `useMinutes(15)` と `useMinutes(10)` で `this.usedMinutes` を順に更新し、`minutesLeft()` が 60 分枠の残り 35 分を返すようにできる。 | — | — | 未着手 |
| 1-2-3 | `l2-use-instances/t3-shift-first` | 配列の先頭を取り出す | `ReturnBasket` の `takeNext(): string \| undefined` で `this.shelfCodes.shift()` を使い、`["B2"]` から `"B2"`、次の呼び出しで `undefined` を返せる。 | shift | — | 未着手 |
| 1-2-4 | `l2-use-instances/t4-class-as-type` | 新しいインスタンスを返す | `new OpeningHours(9, 12).endWith(new OpeningHours(13, 18))` で、2 つの開館枠から 9〜18 時の新しい `OpeningHours` を返せる。 | — | ドリル | 未着手 |
| 1-2-5 | `l2-use-instances/t5-restore-initial` | 作成時の値を覚えて戻す | `DisplaySetting` で作成時の表示 `"返却窓口"` を別のフィールドに保存し、`setNotice("閉室中")` のあとに `restore()` で元の表示へ戻せる。 | — | 応用問題 | 未着手 |

中身を持つ配列は問9で、同じインスタンスに更新を残す処理は問4で初めて要ります。問17では計算結果を新しい値に入れ、元の値を保ちます。応用問題では 05章の既定値のある引数を `constructor` に使います。

## 第 2 単元 q02 アクセス修飾子と readonly

この単元が終わると、受講者は、クラスの外から読めるものと、決めた操作でだけ変えられるものを分けられます。

単元は `u02-access-modifiers`、8 トピック、予定時間は 2.75 時間です。`SRC-typescriptbook-object-oriented-class-access-modifiers` は公開範囲、`SRC-typescriptbook-object-oriented-class-readonly-modifier-in-classes` はフィールドの再代入、`SRC-typescriptbook-object-oriented-class-constructor-shorthand` はコンストラクタ引数のプロパティ宣言の根拠に使います。`SRC-typescriptbook-object-oriented-class-class-inheritance` と `SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array` は継承の最小形と配列のコピーに使います。

### レッスン 2-1 外に出す値を選ぶ

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 2-1-1 | `l1-member-access/t1-readonly-field` | フィールドの再代入を防ぐ | `ShelfLabel` の `readonly aisle: number` をコンストラクタで 3 に設定し、外から読めても `label.aisle = 4` は型エラーになると確かめられる。 | — | — | 未着手 |
| 2-1-2 | `l1-member-access/t2-private-field` | 外から触る範囲を決める | `OverdueNotice` の `private overdueDays: number` に 3 日を入れ、外からは `public needsReminder()` の `true` を読めるようにできる。 | アクセス修飾子、public、private | — | 未着手 |
| 2-1-3 | `l1-member-access/t3-parameter-property` | 引数からフィールドを作る | `ShelfLabel` を `constructor(readonly aisle: number) {}` で書き、`new ShelfLabel(3).aisle` から 3 を読める。 | パラメータープロパティ | — | 未着手 |
| 2-1-4 | `l1-member-access/t4-copy-on-entry` | 受け取った配列をコピーする | `Closures` が受け取った休室曜日を `this.closedWeekdays = [...weekdays]` で保存し、元の配列に `"水"` を加えても休室曜日は `["月"]` のままだと確かめられる。 | — | — | 未着手 |
| 2-1-5 | `l1-member-access/t5-copy-on-exit` | 配列をコピーして返す | `DeskCheckLog` の `checkedDesks()` で点検済みの座席番号 `[12]` のコピーを返し、戻り値に 13 を足しても内部の記録は `[12]` のままだと確かめられる。 | — | — | 未着手 |

問1のフィールドは通常の宣言でも書けます。解答例はコンストラクタ引数の位置でフィールドを宣言します。問5のように `private readonly` を組み合わせる場合は、公開範囲と再代入を別々に確かめます。問12・問15の配列コピーでは、配列のフィールドを `readonly` にしても、配列の中身を指す参照を渡せば変更できることを確かめます。

### レッスン 2-2 値へのアクセスを絞る

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 2-2-1 | `l2-access-boundaries/t1-extend-class` | 親クラスの値を引き継ぐ | `class ArchiveShelf extends CatalogShelf {}` と書き、`new ArchiveShelf("C7").shelfCode` から親の初期化で入った `"C7"` を読める。 | 継承、親クラス、子クラス、extends | — | 未着手 |
| 2-2-2 | `l2-access-boundaries/t2-protected-field` | 子クラスから値を読む | `CatalogShelf` の `protected shelfCode: string` を `ArchiveShelf` の `location()` から読み、`"書庫 C7"` を返せる。 | protected | ドリル | 未着手 |
| 2-2-3 | `l2-access-boundaries/t3-validate-initial-value` | 作る前に初期値を確かめる | `LoanRules` に `new LoanRules(14)` で貸出日数を保存し、`new LoanRules(0)` では保存前に `Error` を投げられる。 | — | 応用問題 | 未着手 |

`extends` と `protected` は問20で初めて要ります。ここでは子にコンストラクタを書かない形を使います。応用問題の金額の検証には、04章の `throw new Error` を使います。

## 第 3 単元 q03 インターフェース

この単元が終わると、受講者は、複数のクラスに共通の形を定義し、その形を通して値を扱えます。

単元は `u03-interfaces`、7 トピック、予定時間は 2.5 時間です。`SRC-typescriptbook-object-oriented-interface-implementing-interfaces` は宣言と実装、`SRC-typescriptbook-object-oriented-interface-interface-inheritance` は項目の追加、`SRC-typescriptbook-object-oriented-interface-readonly-modifier-in-interfaces` は再代入の制約、`SRC-typescriptbook-object-oriented-interface-interface-vs-type-alias` は宣言の選び方の根拠に使います。

### レッスン 3-1 共通の形を決める

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 3-1-1 | `l1-common-shapes/t1-interface` | 必要な項目に名前を付ける | `interface SeatLocation { roomCode: string }` と書き、`const location: SeatLocation = { roomCode: "R2" }` から `"R2"` を読める。 | インターフェース、interface | — | 未着手 |
| 3-1-2 | `l1-common-shapes/t2-implements` | クラスの形を確かめる | `ReadingBooth implements SeatLocation` に `roomCode` を持たせ、`new ReadingBooth("R2")` を `SeatLocation` として受け取れる。 | implements | — | 未着手 |
| 3-1-3 | `l1-common-shapes/t3-method-signature` | メソッドの形を書く | `LoanPolicy` に `dueDay(checkoutDay: number): number` を宣言し、`StandardLoan` の `dueDay(3)` が 14 日後の 17 を返す形を確かめられる。 | — | — | 未着手 |
| 3-1-4 | `l1-common-shapes/t4-mixed-implementations` | 同じ型で別の実装を扱う | `readonly LoanPolicy[]` で `StandardLoan` と `ShortLoan` を受け取り、貸出日 3 に対する期日を `[17, 6]` と求められる。 | — | — | 未着手 |

問1では公開フィールドを照合し、問2でメソッドの形も照合します。`implements` は型を検査します。問4のように必要な項目を持つオブジェクトリテラルも同じ型に渡せます。問6で異なるクラスの値を 1 つのインターフェース型の配列に入れます。問15のオブジェクトのメソッドは、既習のアロー関数のプロパティでも表せます。

### レッスン 3-2 共通の形を広げる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 3-2-1 | `l2-extend-shapes/t1-readonly-property` | 読み取り専用の項目を書く | `SeatLocation` に `readonly roomCode: string` を書き、`SeatLocation` として受け取った値の `"R2"` を別の部屋へ書き換えると型エラーになると確かめられる。 | — | — | 未着手 |
| 3-2-2 | `l2-extend-shapes/t2-interface-extends` | 必要な項目を足す | `ReservedLocation extends SeatLocation` に `reservedUntil: number` を足し、部屋 `"R2"` と期限の 18 時を持つ値を受け取れる。 | — | ドリル | 未着手 |
| 3-2-3 | `l2-extend-shapes/t3-interface-or-type` | 型の宣言を選ぶ | 閲覧席の形 `{ roomCode: string }` を `SeatLocation` として宣言するとき、`interface` と `type` の両方が使える理由を説明し、選んだ形で `"R2"` を表せる。 | — | 応用問題 | 未着手 |

問7で読み取り専用を宣言し、問8で既存のインターフェースに項目を足します。問16も同じ形です。応用問題では、どちらで表せる場合もチームでそろえられます。型の形を分ける必要がある場合は、同名の宣言を足せる `interface` と、`type ServiceKind = "貸出" \| "返却"` のようなユニオンに名前を付けられる `type` を判断材料にします。`implements` はオブジェクトの形を表す型エイリアスにも使えます。

## 第 4 単元 q04 クラスの継承

この単元が終わると、受講者は、親の処理を引き継ぎ、子クラスで必要な箇所を上書きできます。

単元は `u04-class-inheritance`、6 トピック、予定時間は 2.25 時間です。`SRC-typescriptbook-object-oriented-class-class-inheritance` は追加の初期化・上書き・親の処理の再利用、`SRC-typescriptbook-object-oriented-class-instanceof-operator` は作ったクラスの判定の根拠に使います。

### レッスン 4-1 引き継いだ動きを変える

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 4-1-1 | `l1-override-methods/t1-override` | 親のメソッドを上書きする | `QuietBooth` の `override maxMinutes(): number` で、`BoothUse` の 60 分を 30 分に上書きできる。 | override | — | 未着手 |
| 4-1-2 | `l1-override-methods/t2-super-constructor` | 親の初期化を呼ぶ | `GroupBooth` のコンストラクタで先に `super("R2")` を呼び、そのあと `this.maxReaders = 4` を設定できる。 | super | — | 未着手 |
| 4-1-3 | `l1-override-methods/t3-inherited-call` | 親の処理から子の動きを呼ぶ | `BoothUse` の `notice()` から `this.maxMinutes()` を呼び、`new QuietBooth().notice()` で `"30 分まで"` を表示できる。 | — | — | 未着手 |

`override` は問1で初めて要ります。`noImplicitOverride` を有効にした課題では、親の具体的なメソッドを上書きするときに明示します。子が独自のコンストラクタを持つのは問2からです。親が引数を取らなくても `super()` を呼び、`this` を使う前に親を初期化します。問6で、引き継いだ処理の中から上書きしたメソッドが呼ばれます。

### レッスン 4-2 親の処理と型を使う

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 4-2-1 | `l2-use-base-class/t1-super-method` | 親の計算を再利用する | `WeekendHours` の `override closingHour()` で `super.closingHour() + 1` と書き、親の `DeskHours` が返す閉館時刻 17 時を 18 時に延ばせる。 | — | — | 未着手 |
| 4-2-2 | `l2-use-base-class/t2-custom-instanceof` | 子クラスの値を見分ける | `hours instanceof WeekendHours` で土日の開館時間を見分け、土日の値を渡した場合に `"週末枠"` を返せる。 | — | — | 未着手 |
| 4-2-3 | `l2-use-base-class/t3-base-class-array` | 親の型でまとめて呼び出す | `readonly DeskHours[]` に通常と週末の開館時間を入れ、各値の `closingHour()` を呼んで `[17, 18]` を得られる。 | — | ドリル・応用問題 | 未着手 |

親のメソッドを選んで呼ぶ形は問7で初めて要ります。問11の `instanceof` は04章の `instanceof Error` と同じ演算子を使います。子の値に対して親クラスの判定も真になることは、問1のテストで確かめています。応用問題では親の型でメソッドを呼び、子だけを数えるときは既習の `filter` に判定を渡します。

## 第 5 単元 q05 状態を持つクラス

この単元が終わると、受講者は、複数の操作にまたがる状態をクラスに持たせ、必要な範囲だけ外へ返せます。

単元は `u05-stateful-classes`、7 トピック、予定時間は 2.5 時間です。`SRC-typescriptbook-object-oriented-class-constructor`・`SRC-typescriptbook-object-oriented-class-fields`・`SRC-typescriptbook-object-oriented-class-field-initializers` はインスタンスごとの状態、`SRC-typescriptbook-object-oriented-class-methods`・`SRC-typescriptbook-object-oriented-class-access-modifiers` は公開操作と内部の処理の根拠に使います。`SRC-mdn-js-array-find-20261205` と `SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object` は検索と要素のコピーに使います。

### レッスン 5-1 操作に合わせて記録を更新する

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 5-1-1 | `l1-update-records/t1-update-or-add` | 記録を更新するか追加する | `ReturnBatch` の `record("A3", 2)` に続けて `record("A3", 3)` を呼び、棚 `"A3"` の 1 件に返却 5 冊を記録できる。 | — | — | 未着手 |
| 5-1-2 | `l1-update-records/t2-splice-one` | 選んだ位置から取り出す | `HoldSlipTray` で `this.slipCodes.splice(1, 1)` を使い、`["R4", "R2", "R7"]` から `"R2"` を返して残りを `["R4", "R7"]` にできる。 | splice | — | 未着手 |
| 5-1-3 | `l1-update-records/t3-read-and-mark` | 読み出した記録に印を残す | `ReturnSlipDesk` の `collectSlip(12)` で控え番号 12 があることを確かめ、`collected` を `true` にして控えの棚番号 `"B2"` を返せる。 | — | — | 未着手 |
| 5-1-4 | `l1-update-records/t4-expire-records` | 期限切れの記録を除く | `DeskPasses` の `acceptAt(30)` で期限が 30 分以下の利用記録を `filter` で除き、残った 1 件を定員 2 件と比べて受付できる。 | — | ドリル | 未着手 |

問3で記録があれば更新し、無ければ新規に足す判断が初めて要ります。問8では既習の走査で位置を選び、同点なら先の記録を残します。`splice` が返すのは取り除いた要素の配列です。対象が無ければ `undefined` を返します。問9では範囲を確かめてから読んだ要素を更新し、その変更を残します。問18では仕様どおりに境界時刻と同じ記録も除きます。

### レッスン 5-2 内部の処理を組み立てる

| ID | パス | テーマ (題) | ゴール | 導入する語 | あとに出す問題 | 動画 |
| --- | --- | --- | --- | --- | --- | --- |
| 5-2-1 | `l2-protect-records/t1-class-as-field` | 別のクラスに処理を任せる | `HoldNoticeDesk` に `private readonly stamp = new NoticeStamp()` を持たせ、`this.stamp.nextCode()` で `"R-01"`、`"R-02"` の順に控えを発行できる。 | — | — | 未着手 |
| 5-2-2 | `l2-protect-records/t2-private-method` | 内部の検索処理を共用する | `ReturnSlipDesk` の `private requireSlip(code: number)` を `collectSlip` と `checkShelf` から呼び、控え番号 99 が無ければどちらも同じ `Error` を投げられる。 | — | — | 未着手 |
| 5-2-3 | `l2-protect-records/t3-copy-records` | 配列の中の記録もコピーする | `ShelfAudit` から `this.auditRows.map((row) => ({ ...row }))` で一覧を返し、受け取った行の `aisle` を 9 に変えても内部の値が 3 のままだと確かめられる。 | — | 総合問題 | 未着手 |

総合問題では内部に番号発行の役割を持たせます。解答例の内部検索は失敗の処理も引き受けるため、完了と削除で同じエラーを返せます。一覧で配列だけをコピーしても、要素のオブジェクトは共有されます。総合問題の要素はプリミティブ値を持つため、各要素の展開で十分です。追加結果の 1 件にも同じ考え方を使います。

## 発展問題

単元は `u100-extra`（2 問）で、予定時間は 1 時間です。通常の 5 単元を終えたあとに調べながら解きます。トピックとトピックを指す `after` は設けません。

- **発展1 抽象クラス。** 共通の整形処理を親に置き、タイトルと本文は本体のない抽象メソッドにします。子クラスで実装し、親を直接 `new` できないことを確かめます。具体的なメソッドの上書きと、抽象メソッドの実装を区別します。`SRC-typescriptbook-object-oriented-class-abstract-class` を参照します。
- **発展2 static、getter・setter、メソッドチェーン。** `static` のメソッドで値を作り、クラスで共有する `static` フィールドで作成数を数えます。`get` と `set` を使い、プロパティを読むときと代入するときに単位を変換します。組み立て用のメソッドは戻り値の型を `this` にして、同じインスタンスを返すことで呼び出しをつなげます。`SRC-typescriptbook-object-oriented-class-static-fields`・`SRC-typescriptbook-object-oriented-class-static-methods`・`SRC-typescriptbook-object-oriented-class-return-this-type` を参照します。

## 台帳に足す候補

次の資料は、使う箇所を絞って台帳に `draft` で足す候補です。

- q01 問10の先頭の取り出しと、空の配列での戻り値。 [MDN Array.prototype.shift()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/shift)
- q04 の上書き宣言を要求する設定。 [TypeScript TSConfig noImplicitOverride](https://www.typescriptlang.org/tsconfig/noImplicitOverride.html)
- q05 問8の位置指定による削除と、取り除いた要素を含む戻り値。 [MDN Array.prototype.splice()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)
- 発展2のプロパティの読み書きに対応する `get`・`set`。 [TypeScript Handbook Getters / Setters](https://www.typescriptlang.org/docs/handbook/2/classes.html#getters--setters)

## 動画を作るとき

- 絵コンテを 1 本ずつ作り、`video:verify-sources`、静止画、動画の順に確認してからアップロードします。
- 絵コンテの `brief.goal` に表のゴールを写します。冒頭の自動タイトルで題を伝え、同じ図書室の例をコードと出力で追います。
- 3 択の確認問題は新しい用語や考え方を見せた直後に置きます。場面の `sources` には資料の該当箇所で確認した引用を書きます。
- スライドの参考リンクの近くに「説明とコード例は教材用に作成しています。」と書きます。
- 作った動画の列を「新方式」に直します。

## 章全体の予定時間

通常の 5 単元は 12.75 時間です。発展問題の 1 時間を含め、章全体の予定時間は **13.75 時間**です。
