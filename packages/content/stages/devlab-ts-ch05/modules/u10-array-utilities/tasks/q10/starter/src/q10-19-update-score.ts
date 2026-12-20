// 問19 name の生徒の点数だけを score にした新しい配列を返す。元の配列と生徒は変えない
//     例: updateScore(students, "山田", 90) → 山田の点数が 90 の新しい配列
// 引数と戻り値には型注釈を付けてください。
// ファイル内に定義済みの Student 型を使ってください。
//
// 追加する関数も同じファイルから export します。
// corrected(students: readonly Student[], { name, score }: { name: string; score: number },
//   log: string[]): Student[]
// 更新点が0〜100の整数でなければ Error。対象がなければログに「未登録」を加えコピーを返します。
// 対象があれば名前と件数をログに追加し、updateScore で同名の全員を更新します。元の一覧は変更しません。
//
// 復習 問13、問17、問18、05章Q02問1、05章Q06問10、05章Q07問2

export type Student = { name: string; grade: number; score: number };

export function updateScore() {}
