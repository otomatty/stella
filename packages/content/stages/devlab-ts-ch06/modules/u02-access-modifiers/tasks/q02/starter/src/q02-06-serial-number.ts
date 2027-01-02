// 問6 先頭の文字列が付いた連番を発行する
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
// 1 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス SerialNumber
//   コンストラクタの引数: prefix（string）※ 番号の前に付ける文字列。private readonly のフィールドに入れる（名前は自由）
//   フィールド: private 次の番号（number）※ 始めは 1。名前は自由
//
// メソッド next
//   引数: なし
//   戻り値: string
//     prefix と今の番号を "A-1" の形にした文字列
//   条件: 発行するたびに次の番号を1増やす。同じ prefix でも連番はインスタンスごとに持つ
//   例:
//     const s = new SerialNumber("A");
//     s.next() → "A-1"
//     s.next() → "A-2"
//     new SerialNumber("A").next() → "A-1"
//
// 復習 問1、問3、06章Q01問4

export class SerialNumber {}
