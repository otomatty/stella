// 問題
// 1. 温度を表すクラス Temperature を書いてください
//    - constructor(celsius): 摂氏を private に持つ
//    - get fahrenheit(): 華氏を返す（temperature.fahrenheit のように、() なしで読める）
//    - set fahrenheit(value): 華氏で受け取り、摂氏に直して持つ
//    - get celsius(): 摂氏を返す
//    - static fromFahrenheit(value): 華氏から Temperature を作って返す（new しなくても
// Temperature.fromFahrenheit(…) で呼べる）
//    - static created: これまでに作られた Temperature の数（static フィールド。constructor で1増やす）
//
// 2. 文字列を組み立てるクラス QueryBuilder を書いてください
//    - where(condition): 条件を足して this を返す（戻り値の型は this）
//    - limit(n): 件数を決めて this を返す
//    - build(): "WHERE a AND b LIMIT 10" の形の文字列を返す。
// 条件がなければ WHERE を、件数がなければ LIMIT を付けない
//    例: new QueryBuilder().where("age > 20").where("active").limit(10).build()
//        → "WHERE age > 20 AND active LIMIT 10"
//
// 追加する関数も同じファイルから export します。
// temperatureQuery(min: Temperature, max: Temperature, limit?: number): string
// QueryBuilder を使い、摂氏の下限と上限を順に条件に加えます。件数を指定した場合だけ LIMIT を付け、
// 0も反映します。下限が上限を超える場合は Error です。
// 例 temperatureQuery(Temperature.fromFahrenheit(32),new Temperature(10),0) →
//   "WHERE celsius >= 0 AND celsius <= 10 LIMIT 0"
//
// 復習 06章Q01問11、06章Q02問8、06章Q03問14、06章Q04問15

export class Temperature {}

export class QueryBuilder {}
