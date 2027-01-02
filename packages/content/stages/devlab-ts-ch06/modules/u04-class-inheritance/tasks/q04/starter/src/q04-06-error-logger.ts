// 問6 ログの先頭に付ける印をエラー用に差し替える
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Logger
//   コンストラクタの引数: なし
//
// メソッド prefix
//   引数: なし
//   戻り値: string
//     "[LOG]"
//
// メソッド format
//   引数: message（string）
//   戻り値: string
//     印と message を半角スペース1つでつないだ文字列
//   条件: 印は prefix() を呼んで求める
//   例:
//     const logger = new Logger();
//     logger.prefix() → "[LOG]"
//     logger.format("起動") → "[LOG] 起動"
//
// 2. クラス ErrorLogger extends Logger
//   条件: prefix だけを上書きし、format は引き継ぐ
//
// 上書きするメソッド prefix
//   引数: なし
//   戻り値: string
//     "[ERROR]"
//   例:
//     const logger = new ErrorLogger();
//     logger.prefix() → "[ERROR]"
//     logger.format("失敗") → "[ERROR] 失敗"
//
// 復習 問1、問3、06章Q03問9

// ここから下に書く
