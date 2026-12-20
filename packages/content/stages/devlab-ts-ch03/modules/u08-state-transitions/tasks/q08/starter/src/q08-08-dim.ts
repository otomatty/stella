// 問8 点いている照明の明るさを amount だけ下げる。0 以下になったら消す（off にする）。消えていればそのまま
//     例: dim({ state: "on", brightness: 80 }, 30) → { state: "on", brightness: 50 }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Light 型を使い、state で状態を見分ける。
// 状態を変えるときは、元のオブジェクトを変更せず、新しいオブジェクトを返す。
//
// 追加する関数も同じファイルから export します。
// dimBy(light: Light, amounts: readonly number[]): Light
// 0以上の調整量を順に dim に渡します。前の操作の結果が次の入力です。途中で消灯したら消えたままです。
// 元は変えません。
// 例 dimBy({state:"on",brightness:60},[10,20]) → {state:"on",brightness:30}
//
// 復習 問6、問7、03章Q01問14、03章Q04問5

export type Light = { state: "off" } | { state: "on"; brightness: number };

export function dim() {}
