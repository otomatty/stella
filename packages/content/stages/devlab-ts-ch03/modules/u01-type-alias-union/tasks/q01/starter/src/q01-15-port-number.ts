// 問15 型 Port（数値か文字列）を定義して export し、portNumber(port: Port) を書く。
// 文字列なら Number.parseInt で数値にする
//     例: portNumber("8080") → 8080
// 引数と戻り値に型注釈を付ける。
// typeof で値の型を確かめて、場合を分ける。
//
// 追加する関数も同じファイルから export します。
// usablePort(port: Port): number | "無効"
// 文字列なら前後の空白を除いた全体が数字だけであることを確認します。
// portNumber の結果が1〜65535の整数なら返し、それ以外は「無効」。
// 例 usablePort(" 0080 ") → 80
//
// 復習 問6、問8、問14、01章Q04問11、01章Q06問18
// ここに型 Port と関数 portNumber を書く
