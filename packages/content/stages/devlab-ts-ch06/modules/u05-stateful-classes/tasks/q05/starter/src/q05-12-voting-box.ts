// 問12 VotingBox(options: readonly string[])。
// vote(option) で投票する（選択肢にないものは "選択肢にありません: <option>" の Error。何も返さない）。
// winner() で最多得票の選択肢を返す（同数なら options の先の方。票がなければ undefined）
//     例: new VotingBox(["A", "B"]) で vote("B") → winner() は "B"
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 選択肢は初期化時にコピーして保持します。
//
// 復習 問6、問8、問11、06章Q02問12、06章Q03問16

export class VotingBox {}
