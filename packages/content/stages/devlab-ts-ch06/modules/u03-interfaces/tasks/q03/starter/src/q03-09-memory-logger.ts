// 問9 メッセージを受け取った順に記録する
// インターフェースを1つ、クラスを1つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース Logger
//   メソッド: log(message: string): void
//
// 2. クラス MemoryLogger implements Logger
//   フィールド: lines（string[]）※ 公開のフィールド。始めは []
//
// メソッド log
//   引数: message（string）
//   戻り値: void
//     空文字も含め、受け取ったメッセージを lines の末尾に足す
//   例:
//     const logger = new MemoryLogger();
//     logger.log("a");
//     logger.log("");
//     logger.lines → ["a", ""]
//
// 復習 問1、問3、06章Q02問15

// ここから下に書く
