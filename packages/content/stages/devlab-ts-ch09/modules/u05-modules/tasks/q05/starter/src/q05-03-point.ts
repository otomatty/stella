// 問3 下の型 Point を export する
//
// 入力: なし（このファイルの型 Point を export する問題）
// 出力: ほかのファイルから import { type Point } で使える型 Point（{ x: number; y: number }）。
// 型の中身は変えない
// 例:
//   import { type Point } from "./q05-03-point" で使える
// 条件:
//   - 名前付き export にする
//   - 型の中身は変えない
//
// 復習　問1、問2、03章Q01問1

type Point = { x: number; y: number };
