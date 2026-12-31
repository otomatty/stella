// 問題
// ROUTES に型注釈があると個々のキー名が型に残らず、RouteName が string | number になる。
// 定数を1つ書き直し、関数を3つ書く。すべて export する。
// Route 型と RouteName 型は定義済み。
//
// 1. 定数 ROUTES
//   値:
//     home → { path: "/", auth: false }
//     settings → { path: "/settings", auth: true }
//     admin → { path: "/admin", auth: true }
//   条件:
//     - 型注釈を外し、satisfies で { [name: string]: Route } の形を確かめる
//     - 値や順番は変えず、キー名を型に残す
//   補足: RouteName は "home" | "settings" | "admin" になる。型の書き方は07章で扱う
//
// 2. pathOf
//   引数: name（RouteName）
//   戻り値: string
//     name に対応する画面の path
//   例: pathOf("home") → "/"
//
// 3. protectedPaths
//   引数: なし
//   戻り値: string[]
//     auth が true の画面の path を ROUTES に書いた順に並べた配列
//   例: protectedPaths() → ["/settings", "/admin"]
//
// 4. routeResult
//   引数: names（readonly RouteName[]）
//   引数: loggedIn（boolean）※ ログインしているか
//   戻り値: { ok: true; paths: string[] } | { ok: false; blocked: RouteName }
//     未ログインで保護された画面がある → 失敗。blocked は最初に該当した画面名
//     それ以外 → 成功。paths は重複を除いたパスの配列。names が空なら []
//   条件:
//     - 入力順に pathOf でパスを取得し、protectedPaths で保護の有無を調べる
//     - 同じパスは最初の1件を残す
//   例: routeResult(["home", "settings", "admin"], false) → { ok: false, blocked: "settings" }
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
