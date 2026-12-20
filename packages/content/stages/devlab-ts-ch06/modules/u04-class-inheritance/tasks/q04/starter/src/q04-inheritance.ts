// 問題
// 1. 社員を表すクラス Employee を書いてください
//    - constructor(name, salary): 名前と月給。どちらも読み取り専用のフィールドにする
//    - describe(): "山田（月給 300,000円）" の形の文字列を返す
//    - annualSalary(): 年収（月給 × 12）を返す
//
// 2. Employee を継承した（extends Employee）クラス Manager を書いてください
//    - constructor(name, salary, teamSize): super(name, salary) を呼び、部下の人数 teamSize をフィールドにする
//    - describe(): 親の describe() の後ろに "・部下 5人" を足す。super.describe() を使う
//    - annualSalary(): 親の年収に、賞与として月給 × 2 を足す
//    親のメソッドを上書きするときは override を付けること（付けないと型エラーになる設定にしてある）
//
// 3. payroll(employees): 全員の年収の合計を返す。引数は readonly Employee[]。
//    Manager が混ざっていても、それぞれのクラスの annualSalary が呼ばれる
//
// 4. countManagers(employees): Manager の人数を返す。instanceof を使う
//
// 追加する関数も同じファイルから export します。
// department(employees: readonly Employee[], min: number): { managers: number; annual: number; names: string[] }
// 年収が min 以上の人を選んで countManagers と payroll で集計し、
// 対象者の describe の結果を年収の降順で names に入れます。同額なら入力順で、元の配列は変更しません。
// 例 department(Object.freeze([new Employee("林",10),new Manager("海",9,2),new Employee("山",9)]),
//   120) → {managers:1,annual:246,names:["海（月給 9円）・部下 2人","林（月給 10円）"]}
// countManagers は function で宣言します。
//
// 復習 問3、問15、問20、06章Q02問1、06章Q03問11

export class Employee {}

export class Manager {}

export function payroll() {}

export function countManagers() {}
