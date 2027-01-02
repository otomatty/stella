// 問19 文字列を集め、今回実際に増えた項目だけを返す
// クラスを2つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Collection
//   フィールド: items（string[]）※ 公開のフィールド。始めは []
//
// メソッド add
//   引数: item（string）
//   戻り値: void
//     item を items の末尾に足す。同じ文字列もそのまま足す
//   例:
//     const collection = new Collection();
//     collection.add("a");
//     collection.add("a");
//     collection.items → ["a", "a"]
//
// 2. クラス UniqueCollection extends Collection
//   条件: Collection の items を引き継いで使う
//
// 上書きするメソッド add
//   引数: item（string）
//   戻り値: void
//     item がまだ items にないときだけ末尾に足す
//   例:
//     const collection = new UniqueCollection();
//     collection.add("a");
//     collection.add("a");
//     collection.items → ["a"]
//
// 3. appendItems
//   引数: target（Collection）※ 追加先
//   引数: accept（(s: string) => boolean）※ 追加してよい文字列なら true を返す
//   引数: ...values（string[]）※ 追加の候補。個数は自由
//   戻り値: string[]
//     今回実際に増えた分だけを入れた新しい配列。増えなければ []
//   条件:
//     - 前後の空白を除き、空になった文字列を飛ばす
//     - accept が true の文字列だけを、入力順に target.add に渡す
//   例:
//     const target = new UniqueCollection();
//     target.add("空");
//     appendItems(target, (s) => s !== "海", "空", " 山", "海", "山") → ["山"]
//     target.items → ["空", "山"]
//
// 復習 問8、問16、問17、06章Q01問20、06章Q02問12、06章Q03問15

// ここから下に書く
