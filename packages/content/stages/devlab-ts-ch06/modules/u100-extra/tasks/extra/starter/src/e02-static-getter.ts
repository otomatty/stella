// 問題
// クラスを2つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
// getter は、メソッドの前に get を付けたもの。t.fahrenheit のように () なしで読める。
// setter は、メソッドの前に set を付けたもの。t.fahrenheit = 32 のように代入すると動く。
// static を付けたフィールドとメソッドは、new せずに Temperature.created のように使う。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// 1. クラス Temperature
//   コンストラクタの引数: celsius（number）※ 摂氏。private のフィールドに入れる（フィールドの名前は自由）
//   フィールド: static created（number）※ これまでに作った Temperature の数。始めは 0
//   条件: constructor で created を1増やす
//
// static メソッド fromFahrenheit
//   引数: value（number）※ 華氏
//   戻り値: Temperature
//     華氏を摂氏に直して作った Temperature
//   例: Temperature.fromFahrenheit(212).celsius → 100
//
// getter celsius
//   戻り値: number
//     摂氏
//
// getter fahrenheit
//   戻り値: number
//     華氏（摂氏 × 9 ÷ 5 + 32）
//
// setter fahrenheit
//   引数: value（number）※ 華氏
//   条件: 摂氏（(value - 32) × 5 ÷ 9）に直して持つ
//   例:
//     const t = new Temperature(100);
//     t.fahrenheit → 212
//     t.fahrenheit = 32;
//     t.celsius → 0
//
// 2. クラス QueryBuilder
//   条件: 条件と件数は private のフィールドに持つ（名前は自由）
//
// メソッド where
//   引数: condition（string）※ 足す条件
//   戻り値: this
//     条件を足した自分自身
//
// メソッド limit
//   引数: n（number）※ 件数
//   戻り値: this
//     件数を決めた自分自身
//
// メソッド build
//   引数: なし
//   戻り値: string
//     "WHERE a AND b LIMIT 10" の形
//   条件:
//     - where で足した条件がなければ、WHERE の部分を付けない
//     - limit で件数を決めていなければ、LIMIT の部分を付けない
//   例:
//     new QueryBuilder().where("age > 20").where("active").limit(10).build()
//       → "WHERE age > 20 AND active LIMIT 10"
//     new QueryBuilder().limit(5).build() → "LIMIT 5"
//     new QueryBuilder().build() → ""
//
// 3. temperatureQuery
//   引数: min（Temperature）※ 下限
//   引数: max（Temperature）※ 上限
//   引数: limit?（number）※ 件数。0のときも LIMIT を付ける。省略すると LIMIT を付けない
//   戻り値: string
//     "WHERE celsius >= 0 AND celsius <= 10 LIMIT 5" の形。数値は摂氏
//   条件:
//     - QueryBuilder を使う
//     - min が max より高ければ Error を投げる（メッセージは自由）
//   例:
//     temperatureQuery(Temperature.fromFahrenheit(32), new Temperature(10), 0)
//       → "WHERE celsius >= 0 AND celsius <= 10 LIMIT 0"
//
// 復習 06章Q01問11、06章Q02問8、06章Q03問14、06章Q04問15

export class Temperature {}

export class QueryBuilder {}
