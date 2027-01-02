// 問9 受け取ったメッセージを読み、未読の件数を数える
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Inbox
//   条件: メッセージと既読かどうかは private のフィールドに持つ（名前は自由）
//
// メソッド receive
//   引数: from（string）※ 送り主
//   引数: text（string）※ 本文
//   戻り値: void
//     新しいメッセージを未読として末尾に足す
//
// メソッド unreadCount
//   引数: なし
//   戻り値: number
//     未読のメッセージの件数
//
// メソッド read
//   引数: index（number）※ 受け取った順に0から数えた位置
//   戻り値: string
//     index にメッセージがある → 既読にし、"山田: こんにちは" の形で返す
//     index が範囲外 → "メッセージがありません" の Error を投げる
//   条件: 既読のメッセージも同じ形で返し、未読の件数は変えない
//   例:
//     const inbox = new Inbox();
//     inbox.receive("山田", "こんにちは");
//     inbox.read(0) → "山田: こんにちは"
//     inbox.read(0) → "山田: こんにちは"
//     inbox.unreadCount() → 0
//
// 復習 問1、問7、06章Q02問18

export class Inbox {}
