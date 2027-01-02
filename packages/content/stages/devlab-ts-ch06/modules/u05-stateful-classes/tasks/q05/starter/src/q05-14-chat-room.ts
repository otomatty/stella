// 問14 チャットの参加者と投稿を記録し、投稿者で絞り込む
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス ChatRoom
//   条件: 参加者と投稿は private のフィールドに持つ（名前は自由）
//
// メソッド join
//   引数: name（string）
//   戻り値: void
//     name を参加者に加える
//
// メソッド leave
//   引数: name（string）
//   戻り値: void
//     name を参加者から外す。投稿は残す
//
// メソッド post
//   引数: name（string）※ 投稿者の名前
//   引数: text（string）※ 本文。空文字も受け付ける
//   戻り値: void
//     name と text を投稿として記録する
//   条件: 参加していなければ、"参加していません: 山田" の形の Error を投げる（山田は name）
//
// メソッド messages
//   引数: なし
//   戻り値: string[]
//     各投稿を "山田: こんにちは" の形にし、投稿順に並べた新しい配列
//   例:
//     const room = new ChatRoom();
//     room.join("山田");
//     room.post("山田", "こんにちは");
//     room.messages() → ["山田: こんにちは"]
//
// メソッド postsBy
//   引数: name（string）※ 探す投稿者の名前
//   引数: accept（(text: string) => boolean）※ 本文を受け取り、残すなら true を返す
//   戻り値: string[]
//     name の投稿で accept が true を返した本文を、古い順に並べた配列。該当がなければ []
//   条件:
//     - 投稿者が退室していても、同じように探す
//     - 名前や本文に ": " が含まれても、元の名前と本文で判定する
//   例:
//     const room = new ChatRoom();
//     room.join("山田");
//     room.post("山田", "予定: 会議");
//     room.leave("山田");
//     room.postsBy("山田", (s) => s !== "") → ["予定: 会議"]
//
// 復習 問4、問7、問9、06章Q02問15、06章Q03問12

export class ChatRoom {}
