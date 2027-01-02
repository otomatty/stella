// 問20 文字列をタグで囲み、最近の履歴を残す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. makeTagger
//   引数: tag（string）※ 開始タグと終了タグに使う名前
//   戻り値: (text: string) => string
//     text を tag で囲み、"<b>太字</b>" の形の文字列を返す関数
//   例: makeTagger("b")("太字") → "<b>太字</b>"
//
// 2. makeFeed
//   引数: { tag, limit }（{ tag: string; limit?: number }）※ limit は0以上の整数。省略すると 3
//   引数: format（(text: string) => string）※ 前後の空白を除いても空でない各文字列を入力順に1回ずつ変換する
//   戻り値: (...texts: string[]) => string[]
//     渡した文字列を処理して履歴に足し、その時点の履歴のコピーを返す関数
//     履歴は最新の limit 件を古い順に並べる。limit が 0 なら []
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - 各文字列の前後の空白を除き、空になった文字列は飛ばす
//     - 作成時に makeTagger を使い、format の結果にタグを付ける
//     - 作った関数ごとに履歴を分ける。返した配列を変更しても履歴は変わらない
//     - 引数なしで呼んだときは履歴を更新しない
//   例:
//     const a = makeFeed({ tag: "b", limit: 2 }, (s) => s.toUpperCase());
//     const b = makeFeed({ tag: "i" }, (s) => s);
//     const first = a(" x ", " ", "y");
//     first → ["<b>X</b>", "<b>Y</b>"]
//     a("z") → ["<b>Y</b>", "<b>Z</b>"]
//     first.push("変更");
//     a() → ["<b>Y</b>", "<b>Z</b>"]
//     b("a", "b", "c", "d") → ["<i>b</i>", "<i>c</i>", "<i>d</i>"]
//
// 復習 問10、問11、問19、05章Q02問9、05章Q05問18、05章Q06問5、05章Q07問11

export function makeTagger() {}
