// 問19 ランプを切り替え、前の状態に戻せるようにする
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
// false で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス Lamp
//   フィールド: on（boolean）※ 点灯中なら true。始めは false
//   条件: 点灯状態と切り替えの履歴はランプごとに持つ
//
// メソッド toggle
//   引数: なし
//   戻り値: boolean
//     on を反転し、反転した後の値を返す
//   条件: 反転する前の on を履歴に残す
//
// メソッド run
//   引数: ...ops（("toggle" | "undo" | "reset")[]）※ 操作。個数は自由
//   戻り値: boolean[]
//     各操作の直後の on を順に並べた配列。操作がなければ []
//   条件:
//     - "toggle" は toggle() で切り替える
//     - "undo" は直前の切り替えを1つ取り消す。履歴がなければ何もしない
//     - "reset" は on を false にし、切り替えの履歴も消す
//     - ops を前から順に実行する。点灯状態と履歴は呼び出しをまたいで保つ
//   例:
//     const l = new Lamp();
//     l.toggle() → true
//     l.run("toggle", "undo", "undo", "undo") → [false, true, false, false]
//     l.run("toggle", "reset", "undo") → [true, false, false]
//
// 復習 問9、問12、問18、04章Q02問3、05章Q05問18

export class Lamp {}
