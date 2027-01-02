// 問18 名前で生徒を探し、点数と合否を表示する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Student 型は定義済み。
//
// 1. findByName
//   引数: students（readonly Student[]）
//   引数: name（string）
//   戻り値: Student | undefined
//     名前が一致する生徒がいる → 最初の生徒
//     一致する生徒がいない → undefined
//   条件:
//     - find を使う
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "山田", grade: 1, score: 80 },
//       { name: "佐藤", grade: 2, score: 95 },
//     ];
//     findByName(students, "佐藤") → students[1]
//
// 2. scoreLabel
//   引数: students（readonly Student[]）
//   引数: name（string）※ 探す名前
//   引数: border?（number）※ 合格点。省略すると合否を付けない
//   戻り値: string
//     該当する生徒がいない → "未登録"
//     border を省略した → "海：90点" の形
//     border 点以上 → "海：90点（合格）" の形
//     border 点未満 → "空：60点（不合格）" の形
//   条件:
//     - name の前後の空白を除き、findByName で探す
//     - border に渡された 0 も合格点として使う
//     - 元の配列や生徒のオブジェクトは変更しない
//   例:
//     const students = [
//       { name: "空", grade: 1, score: 60 },
//       { name: "海", grade: 2, score: 90 },
//     ];
//     scoreLabel(students, " 空 ", 61) → "空：60点（不合格）"
//     scoreLabel(students, "海") → "海：90点"
//
// 復習 問3、問5、問16、05章Q01問17、05章Q03問16、05章Q07問7

export type Student = { name: string; grade: number; score: number };

export function findByName() {}
