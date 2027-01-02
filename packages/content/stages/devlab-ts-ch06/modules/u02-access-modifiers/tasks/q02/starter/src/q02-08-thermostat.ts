// 問8 決められた範囲で温度を設定できるクラスを作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
// 20 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス Thermostat
//   フィールド: private 設定温度（number）※ 始めは 20。名前は自由
//
// メソッド setTarget
//   引数: n（number）※ 新しい設定温度
//   戻り値: void
//     n が 10 以上 30 以下 → 設定温度を n に変える
//     それ以外 → 設定温度を変えず、"10〜30度にしてください" の Error を投げる
//
// メソッド getTarget
//   引数: なし
//   戻り値: number
//     今の設定温度
//   例:
//     const t = new Thermostat();
//     t.setTarget(10);
//     t.setTarget(9) → Error "10〜30度にしてください" を投げる
//     t.getTarget() → 10
//
// 復習 問3、問7、04章Q05問6、06章Q01問8

export class Thermostat {}
