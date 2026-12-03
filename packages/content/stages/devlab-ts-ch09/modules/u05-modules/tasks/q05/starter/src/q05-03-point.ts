// 問3 下の型 Point を export する
//
// 入力: なし（このファイルの型 Point を export する問題）
// 出力: ほかのファイルから import { type Point } で使える型 Point（{ x: number; y: number }）。型の中身は変えない
// 例:
//   import { type Point } from "./q05-03-point" で使える
// 条件:
//   - 名前付き export にする
//   - 型の中身は変えない
type Point = { x: number; y: number };
