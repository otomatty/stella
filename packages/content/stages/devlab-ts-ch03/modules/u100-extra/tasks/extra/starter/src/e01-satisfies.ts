// 問題
//
// 関数を3つ作り、どれも同じファイルから export します。
//
// 画面の一覧 `ROUTES` には、型注釈 `{ [name: string]: Route }` が付いています。
// この型注釈では、キー名（`home`、`settings`、`admin`）が型に残りません。
// そのため、画面の名前を表す `RouteName` が `string | number` になっています。
// `RouteName` の書き方は07章で扱います。
//
// **`ROUTES` の条件**
//
// - 型注釈を外し、`satisfies` で `{ [name: string]: Route }` の形を確かめる
// - キー名を型に残し、`RouteName` が `"home" | "settings" | "admin"` になるようにする
//
// ## 1. `pathOf`
//
// `name` で指定した画面の `path` を返します。
//
// **条件**
//
// - 引数 `name` の型は `RouteName` にする
//
// ## 2. `protectedPaths`
//
// ログインが必要な画面の `path` を配列で返します。
//
// - `auth` が `true` の画面だけを入れます。
// - `ROUTES` に書かれている順に並べます。
//
// ## 3. `routeResult`
//
// 指定した画面をすべて開けるかを確かめ、開ける場合は画面のパスを、開けない場合は最初に止まった画面の名前を返します。
//
// ```ts
// routeResult(
//   names: readonly RouteName[],
//   loggedIn: boolean,
// ): { ok: true; paths: string[] } | { ok: false; blocked: RouteName }
// ```
//
// | 場合 | 返す値 |
// | --- | --- |
// | ログインしておらず、ログインが必要な画面がある | `ok: false` と、最初に止まった画面の名前を `blocked` に入れたオブジェクト |
// | すべて開ける | `ok: true` と、画面のパスの配列を `paths` に入れたオブジェクト |
//
// 1. `names` に並んだ順に、画面のパスを `pathOf` で取り出します。
// 2. `loggedIn` が `false` なら、そのパスが `protectedPaths` の結果にあるかを確かめます。最初に当てはまった画面で止まります。
// 3. すべて開ける場合は、同じパスの2回目以降を除き、入力順に並べます。
//
// - 下の例では、`home` は誰でも開けます。
// - `settings` と `admin` はログインが必要です。
//
// **例**
//
// ```ts
// routeResult(["home", "settings", "admin"], false)
// → { ok: false, blocked: "settings" }
// ```
//
// ## 説明すること
//
// 答えは、この下に `//` のコメントで書いてください。
//
// - 型注釈で書いた場合と `satisfies` で書いた場合で、`ROUTES` の型はどう違うか
//
// 復習 03章Q02問20、03章Q04問16、03章Q05問12、03章Q07問16

export type Route = { path: string; auth: boolean };

export const ROUTES: { [name: string]: Route } = {
  home: { path: "/", auth: false },
  settings: { path: "/settings", auth: true },
  admin: { path: "/admin", auth: true },
};

export type RouteName = keyof typeof ROUTES;

export function pathOf() {}

export function protectedPaths() {}
