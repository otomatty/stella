// 問題
// 画面の一覧 ROUTES は、型注釈 { [name: string]: Route } を付けて宣言されています。
// このせいで、ROUTES のキー名（home、settings、admin）が型から消え、
// RouteName が string | number になってしまっています。
//
// 1. ROUTES の型注釈をやめ、satisfies を使って書き直す。
//    { [name: string]: Route } の形になっているかは確かめつつ、キー名が型に残るようにする
//    （RouteName が "home" | "settings" | "admin" になる。RouteName の書き方は07章で扱う）
//
// 2. pathOf(name) を書く。name の画面の path を返す。引数は RouteName
//
// 3. protectedPaths() を書く。auth が true の画面の path を、ROUTES に書いた順に配列で返す
//
// 説明すること（答えは、この下に // のコメントで書く）
// - 型注釈で書いた場合と satisfies で書いた場合で、ROUTES の型はどう違うか

// 型注釈だと ROUTES の型は { [name: string]: Route } になり、キー名が消える。
// satisfies は形を確かめるだけで、ROUTES の型は書いた中身から推論されたまま残る
export type Route = { path: string; auth: boolean };

export const ROUTES = {
  home: { path: "/", auth: false },
  settings: { path: "/settings", auth: true },
  admin: { path: "/admin", auth: true },
} satisfies { [name: string]: Route };

export type RouteName = keyof typeof ROUTES;

export function pathOf(name: RouteName): string {
  return ROUTES[name].path;
}

export function protectedPaths(): string[] {
  return Object.values(ROUTES)
    .filter((route) => route.auth)
    .map((route) => route.path);
}

export function routeResult(
  names: readonly RouteName[],
  loggedIn: boolean,
): { ok: true; paths: string[] } | { ok: false; blocked: RouteName } {
  const blocked = protectedPaths();
  const paths: string[] = [];
  for (const name of names) {
    const path = pathOf(name);
    if (!loggedIn && blocked.includes(path)) {
      return { ok: false, blocked: name };
    }
    if (!paths.includes(path)) {
      paths.push(path);
    }
  }
  return { ok: true, paths };
}
