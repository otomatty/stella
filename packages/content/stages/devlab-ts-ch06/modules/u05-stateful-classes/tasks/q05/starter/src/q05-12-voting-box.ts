// 問12 投票を集計し、票が最も多い選択肢を出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス VotingBox
//   コンストラクタの引数: options（readonly string[]）※ 選択肢。コピーを private のフィールドに入れる（名前は自由）
//   条件: 選択肢ごとの票数も private のフィールドに持つ（名前は自由）
//
// メソッド vote
//   引数: option（string）※ 投票先
//   戻り値: void
//     option に1票足す
//   条件: 選択肢にない値なら、"選択肢にありません: C" の形の Error を投げる（C は option）
//
// メソッド winner
//   引数: なし
//   戻り値: string | undefined
//     票がある → 最も票が多い選択肢
//     票がない → undefined
//   条件: 同じ票数なら、作ったときの options で先に並んでいた選択肢を返す
//   例:
//     const box = new VotingBox(["A", "B"]);
//     box.vote("B");
//     box.vote("A");
//     box.winner() → "A"
//
// 復習 問6、問8、問11、06章Q02問12、06章Q03問16

export class VotingBox {}
