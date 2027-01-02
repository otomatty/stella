// 問題
// クラスを2つ、関数を3つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Employee
//   コンストラクタの引数: name（string）※ readonly のフィールド name に入れる
//   コンストラクタの引数: salary（number）※ 月給。readonly のフィールド salary に入れる
//
// メソッド describe
//   引数: なし
//   戻り値: string
//     "山田（月給 300,000円）" の形。月給はカンマで桁を区切る
//
// メソッド annualSalary
//   引数: なし
//   戻り値: number
//     月給 × 12
//   例:
//     const employee = new Employee("山田", 300000);
//     employee.describe() → "山田（月給 300,000円）"
//     employee.annualSalary() → 3600000
//
// 2. クラス Manager extends Employee
//   コンストラクタの引数: name（string）
//   コンストラクタの引数: salary（number）※ 月給
//   コンストラクタの引数: teamSize（number）※ 部下の人数。公開のフィールド teamSize に入れる
//   条件: constructor の最初に super(name, salary) を呼ぶ
//
// 上書きするメソッド describe
//   引数: なし
//   戻り値: string
//     親の結果の後ろに "・部下 5人" の形で部下の人数を足した文字列
//   条件: 親の結果は super.describe() で作る
//
// 上書きするメソッド annualSalary
//   引数: なし
//   戻り値: number
//     親の年収に、賞与として月給 × 2 を足した額
//   例:
//     const manager = new Manager("佐藤", 500000, 5);
//     manager.describe() → "佐藤（月給 500,000円）・部下 5人"
//     manager.annualSalary() → 7000000
//
// 3. payroll
//   引数: employees（readonly Employee[]）
//   戻り値: number
//     全員の年収の合計。社員がいなければ 0
//   条件: Manager が混ざっていても、社員ごとにその annualSalary() を呼ぶ
//   例: payroll([new Employee("林", 10), new Manager("海", 9, 2)]) → 246
//
// 4. countManagers
//   引数: employees（readonly Employee[]）
//   戻り値: number
//     Manager の人数
//   条件: function で宣言し、instanceof で Manager を見分ける
//   例: countManagers([new Employee("林", 10), new Manager("海", 9, 2)]) → 1
//
// 5. department
//   引数: employees（readonly Employee[]）
//   引数: min（number）※ 年収の下限
//   戻り値: { managers: number; annual: number; names: string[] }
//     managers → 対象者のうち Manager の人数
//     annual → 対象者の年収の合計
//     names → 対象者の describe() の結果。年収が多い順で、同額なら入力順
//   条件:
//     - 年収が min 以上の社員だけを対象にする
//     - 人数は countManagers、合計は payroll を使う
//     - 対象者がいなければ人数と合計は 0、names は []
//     - employees は変えない
//   例:
//     department([new Employee("林", 10), new Manager("海", 9, 2), new Employee("山", 9)], 120)
//       → { managers: 1, annual: 246, names: ["海（月給 9円）・部下 2人", "林（月給 10円）"] }
//
// 復習 問3、問15、問20、06章Q02問1、06章Q03問11

export class Employee {}

export class Manager {}

export function payroll() {}

export function countManagers() {}
