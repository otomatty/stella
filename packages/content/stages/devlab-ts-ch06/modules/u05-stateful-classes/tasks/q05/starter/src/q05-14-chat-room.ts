// 問14 ChatRoom。join(name) と leave(name)（何も返さない）。
// post(name, text) で投稿する（参加していなければ "参加していません: <name>" の Error。何も返さない）。
// messages() で "name: text" の配列を返す
//     例: join("山田")、post("山田", "こんにちは") → messages() は ["山田: こんにちは"]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中の配列のコピーを返してください。
// postsBy(name: string, accept: (text: string) => boolean): string[] は退室後も、
//   投稿者名が一致し本文が判定を通る投稿の本文だけを古い順に返します。
//   名前や本文には「: 」が含まれることもあります。
//
// 復習　問4、問7、問9、06章Q02問15、06章Q03問12

export class ChatRoom {}
