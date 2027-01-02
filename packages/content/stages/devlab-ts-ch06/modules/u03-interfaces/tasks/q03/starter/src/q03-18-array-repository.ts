// 問18 番号で値を探し、見つからなければ予備の検索先を使う
// インターフェースを1つ、クラスを1つ、関数を1つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース Repository
//   メソッド: findById(id: number): string | undefined
//
// 2. クラス ArrayRepository implements Repository
//   コンストラクタの引数: items（readonly string[]）
//   条件: items のコピーを保存し、元の配列が後で変わっても検索結果に影響させない
//
// メソッド findById
//   引数: id（number）※ 1から数えた番号
//   戻り値: string | undefined
//     id の位置に要素がある → その文字列
//     id の位置に要素がない → undefined
//   例: new ArrayRepository(["a", "b"]).findById(2) → "b"
//
// 3. lookup
//   引数: ids（readonly number[]）
//   引数: main（Repository）※ 最初の検索先
//   引数: backup（Repository）※ 予備の検索先
//   戻り値: (string | undefined)[]
//     ids の順に、番号ごとの検索結果を並べた配列。番号がなければ []
//   条件:
//     - 各番号を main で探し、undefined のときだけ backup を使う
//     - 空文字は見つかった値として扱い、両方になければ undefined を残す
//     - 同じ番号が繰り返し出ても、結果をその位置に残す
//     - Repository と同じ形のオブジェクトリテラルも使える
//   例:
//     const main = new ArrayRepository(["", "海"]);
//     const backup = new ArrayRepository(["山", "川", "空"]);
//     lookup([1, 3, 4], main, backup) → ["", "空", undefined]
//
// 復習 問1、問6、問10、06章Q01問10、06章Q02問12

// ここから下に書く
