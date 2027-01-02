import { describe, expect, it } from "vitest";
import {
  PROBLEM_FIGURE_MARKER,
  problemCommentMarkdown,
  problemFigureMarkerLines,
  problemInlineCode,
  splitProblemIntroduction,
} from "./problem-markdown.js";
import { problemStatementFromSource } from "./problem-steps.js";

const markdown = (...lines: string[]) => lines.join("\n");

describe("雛形のコメントを Markdown に変換する", () => {
  it.each([0, 1, 2, 3])("手書きの見出しと表は%d字下げでもそのまま保つ", (spaces) => {
    const indent = " ".repeat(spaces);
    for (const marker of ["## 手順", "| 場合 | 返す値 |"]) {
      const lines = [indent + marker, indent + "値を返す。"];
      expect(problemCommentMarkdown(lines)).toBe(lines.join("\n"));
    }
  });

  it("入れ子の箇条書き・番号・チェック欄を保ち、本文だけを装飾する", () => {
    expect(
      problemCommentMarkdown([
        "1. 手順",
        "   - runTask(input) を呼ぶ。",
        "   - [x] readValue() を呼ぶ。",
        "     1. [ ] saveValue() を呼ぶ。",
      ]),
    ).toBe(
      markdown(
        "1. 手順",
        "   - `runTask(input)` を呼ぶ。",
        "   - [x] `readValue()` を呼ぶ。",
        "     1. [ ] `saveValue()` を呼ぶ。",
      ),
    );
  });

  it.each(["## 手順", "### 型", "#### 確認", "| 型 | 例 |", "```ts"])(
    "Markdown の書式があれば行の内容を保つ (%s)",
    (marker) => {
      expect(problemCommentMarkdown(["", "条件: null を返す", marker, "  続き", ""])).toBe(
        markdown("条件: null を返す", marker, "  続き"),
      );
    },
  );

  it("書かれたコードフェンスの中では連続する空行を保つ", () => {
    expect(
      problemCommentMarkdown([
        "",
        "## 手順",
        "",
        "",
        "````ts",
        "",
        "",
        "  ```",
        "",
        "",
        "````",
        "",
        "",
        "条件: 値",
        "",
      ]),
    ).toBe(markdown("## 手順", "", "````ts", "", "", "  ```", "", "", "````", "", "条件: 値"));
  });

  it("続く例をまとめ、括弧と引用符の外にある最後の矢印で改行する", () => {
    expect(
      problemCommentMarkdown([
        '例: inspect("左 → 右", ({ key: "a\\" → b" })) → 中間 → true',
        "例　foo([1,",
        "  2]) → false",
        "例:",
        "  bar(3) → 4",
        "  bar([4,",
        "    5]) → 6",
        "例 田中さんの場合です。",
      ]),
    ).toBe(
      markdown(
        "**例**",
        "",
        "```ts",
        'inspect("左 → 右", ({ key: "a\\" → b" })) → 中間',
        "→ true",
        "",
        "foo([1,",
        "  2])",
        "→ false",
        "",
        "bar(3)",
        "→ 4",
        "",
        "bar([4,",
        "  5])",
        "→ 6",
        "```",
        "",
        "**例**　田中さんの場合です。",
      ),
    );
  });

  it("開いた例は空行で区切り、続く条件を別のブロックにする", () => {
    expect(problemCommentMarkdown(["例: foo([1,", "", "", "条件: true の場合です。"])).toBe(
      markdown("**例**", "", "```ts", "foo([1,", "```", "", "- **条件**　`true` の場合です。"),
    );
  });

  it("関数の型を見出し付きで、ほかの宣言をフェンスで表示する", () => {
    const declarations = [
      "async function load(): Promise<string>",
      "export function find(): string",
      "type Choice = '右' | '左'",
      "interface Item { name: string }",
      'const value = "日本語 | *"',
    ];
    expect(
      problemCommentMarkdown([
        "lookup<T extends { value: string }>(input: T): {",
        "  read: () => T | undefined",
        "}",
        "wrap<T>(value: T)",
        ...declarations,
        "const を使います。",
        "save(value): 値を保存する。",
      ]),
    ).toBe(
      markdown(
        "### `lookup`",
        "",
        "```ts",
        "lookup<T extends { value: string }>(input: T): {",
        "  read: () => T | undefined",
        "}",
        "```",
        "",
        "### `wrap`",
        "",
        "```ts",
        "wrap<T>(value: T)",
        "```",
        "",
        ...declarations.flatMap((code) => ["```ts", code, "```", ""]),
        "const を使います。",
        "",
        "`save(value):` 値を保存する。",
      ),
    );
  });

  it("ラベルのある条件と既存のリストをまとめ、項目の幅に応じて続きの行を字下げする", () => {
    expect(
      problemCommentMarkdown([
        "条件: 値を使う。",
        "引数: 型を付ける。",
        "入力: 日本語です。",
        "出力: true を返す。",
        "戻り値： null も許す。",
        "- [ ] checkValue を確かめる",
        "   さらに確認。",
        "123. bioLength(profile)",
        "  戻り値は number | null",
      ]),
    ).toBe(
      markdown(
        "- **条件**　値を使う。",
        "- **引数**　型を付ける。",
        "- **入力**　日本語です。",
        "- **出力**　`true` を返す。",
        "- **戻り値**　`null` も許す。",
        "- [ ] `checkValue` を確かめる",
        "  さらに確認。",
        "123. `bioLength(profile)`",
        "     戻り値は `number | null`",
      ),
    );
  });

  it("同じ段落の文の途中だけをつなぎ、復習を最後に残す", () => {
    expect(
      problemCommentMarkdown([
        "",
        "復習 問1、問2",
        "長い文を",
        "ここで折り返す。",
        "文字を付ける。",
        "道具を使う。",
        "値を扱う。",
        "",
        "",
        "説明は plain",
        "text です。",
        "「表示」",
        "（注記）",
        "(note)",
        "最後の文。",
        "",
      ]),
    ).toBe(
      markdown(
        "長い文をここで折り返す。",
        "",
        "文字を付ける。",
        "",
        "道具を使う。",
        "",
        "値を扱う。",
        "",
        "説明は plain text です。",
        "",
        "「表示」",
        "",
        "（注記）",
        "",
        "(note)",
        "",
        "最後の文。",
        "",
        "復習　問1、問2",
      ),
    );
    expect(problemCommentMarkdown(["", "   ", ""])).toBe("");
  });
});

describe("文中のコード", () => {
  it("型・呼び出し・リテラル・名前を囲み、周囲の空白と句読点を残す", () => {
    expect(
      problemInlineCode(
        '型は { value: "日本語 | *" } | null、関数は readValue(input), 次は getName. 値は true と false。',
      ),
    ).toBe(
      '型は `{ value: "日本語 | *" } | null`、関数は `readValue(input)`, 次は `getName`. 値は `true` と `false`。',
    );
    expect(problemInlineCode("`数値 null` と ``a ` b | *`` と undefined。")).toBe(
      "`数値 null` と ``a ` b | *`` と `undefined`。",
    );
  });

  it("英単語・数字・URL と、括弧や引用符が釣り合わない断片をそのまま残す", () => {
    const text =
      "英単語 plain text と 5、URL https://example.com/getValue?q=true#x、" +
      '断片 getValue([1) や "未閉鎖、型 Array<string。';
    expect(problemInlineCode(text)).toBe(text);
  });
});

function fromComment(source: string) {
  const { heading, details } = problemStatementFromSource(source) ?? { heading: "", details: [] };
  return { introduction: problemInlineCode(heading), body: problemCommentMarkdown(details) };
}

describe("開発ラボG 03章 Q03 の雛形コメント", () => {
  const q03_01 = `
// 問1 文字列か undefined を受け取り、文字数を返す。undefined なら 0
//     例: lengthOrZero(undefined) → 0
// 引数と戻り値に型注釈を付ける。
// ?. と ?? で、値がない場合を扱う。
`;

  const q03_20 = `
// 問20 { lastLoginAt: Date | null } を「2026-12-01」の形にする（toISOString の先頭10文字）。
// null なら「未ログイン」
//     例: lastLoginText({ lastLoginAt: null }) → "未ログイン"
// 引数と戻り値に型注釈を付ける。
// ?. と ?? で、値がない場合を扱う。
//
// 追加する関数も同じファイルから export します。
// loginSummary(users: readonly { name: string; lastLoginAt: Date | null }[]): { latest: string | null;
//   missing: string[] }
// 有効な日時か null が入ります。lastLoginText の日付（UTC、
// YYYY-MM-DD）のうち最も新しいものを latest にします。この形式なら文字列の大小で日付を比べられます。
// 全員未ログインなら null。未ログインの名前は前後の空白を取り入力順に並べます。
// 例 loginSummary([{name:" 海 ",lastLoginAt:null},{name:"A",
//   lastLoginAt:new Date("2026-01-01T01:00:00+09:00")}]) → {latest:"2025-12-31",missing:["海"]}
//
// 復習 問11、問15、問19、02章Q04問5、02章Q06問20、03章Q01問20、03章Q02問17
`;

  const q03_null_undefined = `
// 問題
// プロフィールを表す型 Profile は定義済みです。
// bio は書いていない人もいます。company は、会社に所属していない人では null になります。
//
// 次の4つの関数を書いてください。引数と戻り値には型注釈を付けること。
//
// 1. bioLength(profile)
//    bio の文字数を返す。bio がなければ 0。オプショナルチェーン（?.）と ?? を使うこと
//
// 2. departmentOf(profile)
//    部署名を返す。会社に所属していない、または部署がなければ "未設定"
//
// 3. companyLabel(profile)
//    会社があり部署もあれば "会社名（部署名）"、会社だけなら "会社名"、会社がなければ "フリー"
//
// 4. findEmail(emails, name)
//    名前からメールアドレスを探して返す。見つからなければ null を返す（undefined ではない）
//    emails の型は { [name: string]: string }、戻り値は string | null
//
// 説明すること（答えは、この下に // のコメントで書く）
// - このコードで、undefined（bio がない）と null（company がない）は、それぞれ何を表しているか
//
// 追加する関数も同じファイルから export します。
// profileRows(profiles: readonly Profile[], emails: { [name: string]: string }): { label: string;
//   complete: boolean }[]
// 利用者ごとに名前・companyLabel・departmentOf を「 / 」でつなぎます。
// bioLength が0より大きく findEmail が null でなければ complete は true です。空文字のメールは登録済みとします。
// 例 profileRows([{name:"空",company:null},{name:"月",bio:"A",company:{name:"星",department:"開発"}}],
//   {月:""}) → [{label:"空 / フリー / 未設定",complete:false},{label:"月 / 星（開発） / 開発",complete:true}]
//
// 復習 問11、問18、問20、02章Q08問1、03章Q01問7、03章Q02問17
`;

  it("問1の例を分け、短い条件はそれぞれ段落にする", () => {
    expect(fromComment(q03_01)).toEqual({
      introduction: "問1 文字列か `undefined` を受け取り、文字数を返す。`undefined` なら 0",
      body: markdown(
        "**例**",
        "",
        "```ts",
        "lengthOrZero(undefined)",
        "→ 0",
        "```",
        "",
        "引数と戻り値に型注釈を付ける。",
        "",
        "`?.` と `??` で、値がない場合を扱う。",
      ),
    });
  });

  it("問20の型と例の続き、復習を区切る", () => {
    const { introduction, body } = fromComment(q03_20);
    expect(introduction).toBe(
      "問20 `{ lastLoginAt: Date | null }` を「2026-12-01」の形にする（`toISOString` の先頭10文字）。",
    );
    expect(body).toContain(
      markdown(
        "### `loginSummary`",
        "",
        "```ts",
        "loginSummary(users: readonly { name: string; lastLoginAt: Date | null }[]): { latest: string | null;",
        "  missing: string[] }",
        "```",
        "",
      ),
    );
    expect(body).toContain(
      markdown(
        "有効な日時か `null` が入ります。`lastLoginText` の日付（UTC、YYYY-MM-DD）のうち最も新しいものを latest にします。この形式なら文字列の大小で日付を比べられます。",
        "",
        "全員未ログインなら `null`。未ログインの名前は前後の空白を取り入力順に並べます。",
      ),
    );
    expect(body).toContain(
      markdown(
        "```ts",
        'loginSummary([{name:" 海 ",lastLoginAt:null},{name:"A",',
        '  lastLoginAt:new Date("2026-01-01T01:00:00+09:00")}])',
        '→ {latest:"2025-12-31",missing:["海"]}',
        "```",
        "",
        "復習　問11、問15、問19、02章Q04問5、02章Q06問20、03章Q01問20、03章Q02問17",
      ),
    );
  });

  it("応用問題の番号と複数行のリスト項目を残す", () => {
    const { body } = fromComment(q03_null_undefined);
    expect(body.match(/^\d\. /gm)).toEqual(["1. ", "2. ", "3. ", "4. "]);
    expect(body.match(/^### .*/gm)).toEqual(["### `profileRows`"]);
    expect(body).toContain(
      markdown(
        "4. `findEmail(emails, name)`",
        "   名前からメールアドレスを探して返す。見つからなければ `null` を返す（`undefined` ではない）",
        "   emails の型は `{ [name: string]: string }`、戻り値は `string | null`",
      ),
    );
    expect(body).toContain(
      markdown(
        "```ts",
        'profileRows([{name:"空",company:null},{name:"月",bio:"A",company:{name:"星",department:"開発"}}],',
        '  {月:""})',
        '→ [{label:"空 / フリー / 未設定",complete:false},{label:"月 / 星（開発） / 開発",complete:true}]',
        "```",
      ),
    );
  });
});

describe("例・識別子と図の目印", () => {
  it("リスト内の例のラベルをコードと分ける", () => {
    expect(
      problemCommentMarkdown(["- 配列を分けます。", "  例: chunk([1, 2], 2) → [[1, 2]]"]),
    ).toBe("- 配列を分けます。\n\n  **例**　`chunk([1, 2], 2)` → `[[1, 2]]`");
  });

  it("文字列の外に矢印がある行を前後の段落とつなげない", () => {
    expect(
      problemCommentMarkdown([
        "次の値を返します",
        "factorial(0n)  → 1n",
        "factorial(25n) → 15511210043330985984000000n",
        "引数は非負です。",
      ]),
    ).toBe(
      [
        "次の値を返します",
        "`factorial(0n)`  → 1n",
        "`factorial(25n)` → 15511210043330985984000000n",
        "引数は非負です。",
      ].join("\n\n"),
    );
    expect(problemCommentMarkdown(['文字列は "左 → 右" を', "返します。"])).toBe(
      '文字列は `"左 → 右"` を返します。',
    );
  });

  it("ドット付きの名前と二重アンダースコアの名前を全体で囲む", () => {
    expect(
      problemInlineCode("Object.hasOwn と Object.fromEntries、Number.isNaN、__proto__。"),
    ).toBe("`Object.hasOwn` と `Object.fromEntries`、`Number.isNaN`、`__proto__`。");
  });

  it("文で書かれた例のコードだけを囲む", () => {
    expect(
      problemCommentMarkdown([
        "例: 201、299、400の順に応答したら { sent: 2, error: 400 } で解決します。",
      ]),
    ).toBe("**例**　201、299、400の順に応答したら `{ sent: 2, error: 400 }` で解決します。");
  });

  it.each(["", "## 説明"])("図の目印をリストや前後の段落と分ける (%j)", (heading) => {
    const marker = "（図は Web の問題ページにあります）";
    expect(problemCommentMarkdown([heading, "- 説明", "  " + marker, "値を返す。"])).toContain(
      `- 説明\n\n${marker}\n\n値を返す。`,
    );
  });
});

describe("雛形の見出しに続く本文", () => {
  it.each([
    [
      "JSON として読めない、",
      "のどれでも undefined を返す",
      "JSON として読めない、のどれでも undefined を返す",
    ],
    [
      "型を定義して export",
      "し、responseText(response: ApiResponse) を書く。",
      "型を定義して exportし、responseText(response: ApiResponse) を書く。",
    ],
    [
      "place(name: string,",
      "lat: number, lng: number) を書く。",
      "place(name: string, lat: number, lng: number) を書く。",
    ],
    ['（mon は "月"、', 'tue は "火"）', '（mon は "月"、tue は "火"）'],
    ["値は「有効", "な名前」です。", "値は「有効な名前」です。"],
    ["（値は named", "value を使う）", "（値は named value を使う）"],
    ["数値はそのまま", "それ以外は null を返す", "数値はそのままそれ以外は null を返す"],
  ])("文の折り返しをつなぐ (%s)", (heading, next, introduction) => {
    expect(splitProblemIntroduction(heading, [next, "入力: 値"])).toEqual({
      introduction,
      consumed: 1,
    });
  });

  it.each([
    "",
    "例: foo()",
    "条件: 値",
    "復習 問1",
    "- 手順",
    "1. 手順",
    "2)手順",
    "## 入力",
    "| 入力 | 出力 |",
    "```ts",
    "（図は Web の問題ページにあります）",
  ])("本文中の区切りを越えない (%j)", (next) => {
    expect(splitProblemIntroduction("値を", [next, "選びます。"])).toEqual({
      introduction: "値を",
      consumed: 0,
    });
  });

  it.each([
    ["運転体験会の受付と料金を表示する", "対象は18歳以上です。"],
    ["3つの数の平均を返す", "入力: a、b、c"],
    ["型 DefaultUser を DEFAULT_USER から作る", "定義済みの定数は書き換えません。"],
    ["", "し、次の関数を作ります。"],
  ])("独立した段落を残す (%s)", (introduction, next) => {
    expect(splitProblemIntroduction(introduction, [next])).toEqual({ introduction, consumed: 0 });
  });
});

it("リスト内の例を、文字列や括弧の外の読点で組ごとに分ける", () => {
  expect(
    problemCommentMarkdown([
      "- うるう年を調べる",
      "  例: isLeapYear(2024) → true、isLeapYear(1900) → false、isLeapYear(2000) → true",
      "- 値を調べる",
      '  例: format("月、火 → 水") → "木、金"、wrap((a、b)) → [1, 2]',
    ]),
  ).toBe(
    markdown(
      "- うるう年を調べる",
      "",
      "  **例**　`isLeapYear(2024)` → `true`、`isLeapYear(1900)` → `false`、`isLeapYear(2000)` → `true`",
      "- 値を調べる",
      "",
      '  **例**　`format("月、火 → 水")` → `"木、金"`、`wrap((a、b))` → `[1, 2]`',
    ),
  );
});

describe("型・定数・関数ごとに書かれた問題文", () => {
  it("定義済みの名前、分岐、定数のキー、構文、数値を装飾する", () => {
    const output = problemCommentMarkdown([
      "Named 型と 定数 FLAGS は定義済み（state でドアの状態を見分ける）。",
      "ID と Alice と YYYY-MM-DD は説明。URL は https://example.com/export/FLAGS。",
      "1. 定数 OPTIONS",
      "  値:",
      '    home → { path: "/", auth: false }',
      "  補足: home の path と auth を使う",
      "2. closeDoor",
      "  引数: なし",
      "  戻り値: number",
      '    state が "open" → 1',
      "    verified が true → -1",
      "  条件: type と | でユニオンを定義し、export する",
      "  補足: as const と satisfies と typeof と enum と readonly を確かめる",
      '  補足: `export` と "as const" の表記',
    ]);
    expect(output).toContain(
      "`Named` 型と 定数 `FLAGS` は定義済み（`state` でドアの状態を見分ける）。",
    );
    expect(output).toContain(
      "ID と Alice と YYYY-MM-DD は説明。URL は https://example.com/export/FLAGS。",
    );
    expect(output).toContain("- `home` の `path` と `auth` を使う");
    expect(output).toContain('| `state` が `"open"` | `1` |');
    expect(output).toContain("| `verified` が `true` | `-1` |");
    expect(output).toContain("- `type` と `|` でユニオンを定義し、`export` する");
    expect(output).toContain(
      "- `as const` と `satisfies` と `typeof` と `enum` と `readonly` を確かめる",
    );
    expect(output).toContain('- `export` と `"as const"` の表記');
    expect(problemCommentMarkdown(["export と as const と readonly を使う"])).toBe(
      "export と as const と readonly を使う",
    );
  });

  it("前置き、型の説明、関数の宣言と引数の説明を変換する", () => {
    expect(
      problemCommentMarkdown([
        "Vehicle 型を定義する。",
        "capacity と seatsLeft を書く。",
        "1. 型 Vehicle",
        "  乗り物のユニオン型",
        '  type が "car" → seats（number）',
        '  type が "bike" → ほかのプロパティなし',
        "2. capacity",
        "  引数: vehicle（Vehicle）",
        "  戻り値: number",
        "    seats が正 → seats",
        "3. seatsLeft",
        "  引数: vehicles（readonly Vehicle[]）",
        "  引数: passengers（number）※ 乗る人数（0も含む）",
        '  戻り値: number | "不足"',
        "    定員の合計が人数以上 → 定員の合計から人数を引いた数",
        "  条件: 各乗り物の定員は capacity で求める",
        "復習 問5、問7",
        "  補足: `passengers` と `Vehicle` を確かめる",
      ]),
    ).toBe(
      [
        "`Vehicle` 型を定義する。",
        "`capacity` と `seatsLeft` を書く。",
        "## 1. 型 `Vehicle`",
        "乗り物のユニオン型",
        markdown(
          "| 場合 | プロパティ |",
          "| --- | --- |",
          '| `type` が `"car"` | `seats`（`number`） |',
          '| `type` が `"bike"` | ほかのプロパティなし |',
        ),
        "## 2. `capacity`",
        markdown("```ts", "capacity(vehicle: Vehicle): number", "```"),
        markdown("| 場合 | 返す値 |", "| --- | --- |", "| `seats` が正 | `seats` |"),
        "## 3. `seatsLeft`",
        markdown(
          "```ts",
          'seatsLeft(vehicles: readonly Vehicle[], passengers: number): number | "不足"',
          "```",
        ),
        "- `passengers`: 乗る人数（0も含む）",
        markdown(
          "| 場合 | 返す値 |",
          "| --- | --- |",
          "| 定員の合計が人数以上 | 定員の合計から人数を引いた数 |",
        ),
        "**条件**",
        "- 各乗り物の定員は `capacity` で求める",
        "**補足**",
        "- `passengers` と `Vehicle` を確かめる",
        "復習　問5、問7",
      ].join("\n\n"),
    );
  });

  it("番号と引数のない関数の推論された型は本文に残す", () => {
    expect(
      problemCommentMarkdown([
        "closeDoor",
        "  引数: なし",
        '  戻り値: 型注釈は書かない。"closed" に推論される',
        "    いつ呼んでも同じ値を返す",
        "  条件:",
        '    - "closeDoor" の文字列と closedoor2 は区別する',
        "    - closeDoor を export する",
        '  例: closeDoor() → "closed"',
      ]),
    ).toBe(
      [
        "## `closeDoor`",
        markdown("```ts", "closeDoor()", "```"),
        "**戻り値**",
        markdown('- 型注釈は書かない。`"closed"` に推論される', "- いつ呼んでも同じ値を返す"),
        "**条件**",
        markdown(
          '- `"closeDoor"` の文字列と closedoor2 は区別する',
          "- `closeDoor` を `export` する",
        ),
        "**例**",
        markdown("```ts", "closeDoor()", '→ "closed"', "```"),
      ].join("\n\n"),
    );
  });

  it.each(["次のどちらか", "次のどれか"])("長い引数とユニオンを折り返す (%s)", (label) => {
    const result = problemCommentMarkdown([
      "registerPlace",
      "  引数: name（readonly PlacesWithRegisteredNames[]）",
      "  引数: location（readonly PlacesWithRegisteredLocations[]）",
      `  戻り値: ${label}`,
      "    { ok: true; value: Place & { id: string } }",
      '    { ok: false; error: "空欄" | "範囲外" }',
      "    名前が空 → 失敗",
    ]);
    expect(result).toContain(
      markdown(
        "registerPlace(",
        "  name: readonly PlacesWithRegisteredNames[],",
        "  location: readonly PlacesWithRegisteredLocations[]",
        "):",
        "  | { ok: true; value: Place & { id: string } }",
        '  | { ok: false; error: "空欄" | "範囲外" }',
      ),
    );
    expect(result).toContain("| 名前が空 | 失敗 |");
  });

  it("戻り値の表と文を順番どおりに出し、表内のコードにあるパイプを逃がす", () => {
    expect(
      problemCommentMarkdown([
        "summarize",
        "  引数: なし",
        "  戻り値: { count: number; max?: number | null }",
        "    count → 件数",
        "    値を返す",
        "    max → number | null",
        "    件数は0以上",
      ]),
    ).toBe(
      [
        "## `summarize`",
        markdown("```ts", "summarize(): { count: number; max?: number | null }", "```"),
        "| 返す項目 | 中身 |\n| --- | --- |\n| `count` | 件数 |",
        "**戻り値**",
        "値を返す",
        "| 返す項目 | 中身 |\n| --- | --- |\n| `max` | `number \\| null` |",
        "**戻り値**",
        "件数は0以上",
      ].join("\n\n"),
    );
  });

  it("定数の値と型を別に出し、名前別の値は表にする", () => {
    expect(
      problemCommentMarkdown([
        "1. 定数 DAYS",
        '  値: ["月", "火", "水"]',
        '  型: readonly ["月", "火", "水"]',
        "2. 定数 ROUTES",
        "  値:",
        '    home → { path: "/", auth: false }',
        '    admin → { path: "/admin", auth: true }',
      ]),
    ).toBe(
      [
        "## 1. 定数 `DAYS`",
        "**値**",
        markdown("```ts", '["月", "火", "水"]', "```"),
        "**型**",
        markdown("```ts", 'readonly ["月", "火", "水"]', "```"),
        "## 2. 定数 `ROUTES`",
        markdown(
          "| 名前 | 値 |",
          "| --- | --- |",
          '| `home` | `{ path: "/", auth: false }` |',
          '| `admin` | `{ path: "/admin", auth: true }` |',
        ),
      ].join("\n\n"),
    );
  });

  it("長い例を呼び出しに組み立て、例ごとにフェンスを分け、図を元の位置に残す", () => {
    const result = problemCommentMarkdown([
      "seatsLeft",
      "  引数: vehicles（readonly Vehicle[]）",
      "  引数: passengers（number）",
      "  戻り値: { remaining: number }",
      "  例:",
      '    vehicles: [{ type: "bike" }]',
      "    passengers: 1",
      "    結果: { remaining: 0 }",
      "  例:",
      "    vehicles: [",
      '      { type: "car", seats: 4 },',
      '      { type: "bike" },',
      "    ]",
      "    passengers: 5",
      "    結果: {",
      "      remaining: 0,",
      "    }",
      "    " + PROBLEM_FIGURE_MARKER,
      "  例: seatsLeft([], -1) → Error を投げる",
      "  形が決まっていない補足。",
    ]);
    expect(result.match(/^\*\*例\*\*$/gm)).toEqual(["**例**"]);
    expect(result).toContain(
      [
        markdown("```ts", 'seatsLeft([{ type: "bike" }], 1)', "→ { remaining: 0 }", "```"),
        markdown(
          "```ts",
          "seatsLeft(",
          "  [",
          '    { type: "car", seats: 4 },',
          '    { type: "bike" },',
          "  ],",
          "  5",
          ")",
          "→ {",
          "  remaining: 0,",
          "}",
          "```",
        ),
        PROBLEM_FIGURE_MARKER,
        markdown("```ts", "seatsLeft([], -1)", "→ Error を投げる", "```"),
        "形が決まっていない補足。",
      ].join("\n\n"),
    );
    const lines = result.split("\n");
    expect(problemFigureMarkerLines(lines)).toEqual([lines.indexOf(PROBLEM_FIGURE_MARKER)]);
  });

  it("形の外にある引数や例でも、書かれた内容は落とさない", () => {
    const result = problemCommentMarkdown([
      "f",
      "  引数: x の説明だけある",
      "  戻り値: string",
      "  例:",
      "    文で説明した例です。",
      "  - その他の条件",
    ]);
    expect(result).toContain("**引数**　x の説明だけある");
    expect(result).toContain("**例**\n\n文で説明した例です。\n\n- その他の条件");
  });

  it("従来の見出しとリストの書式を保つ", () => {
    expect(
      problemCommentMarkdown(["1. lookup(key)", "   引数: key は文字列", "   戻り値: number"]),
    ).toBe("1. `lookup(key)`\n\n   **引数**　key は文字列\n\n   **戻り値**　number");
    expect(
      problemCommentMarkdown(["## 手順", "1. lookup", "  引数: key（string）", "  戻り値: number"]),
    ).toBe("## 手順\n1. lookup\n  引数: key（string）\n  戻り値: number");
  });
});

describe("字下げされた戻り値と型の説明", () => {
  it("親の条件を見出しにし、項目の表を挟んで親の段の表を再開する", () => {
    const result = problemCommentMarkdown([
      "largestShape",
      "  戻り値: { label: string; area: number } | null",
      "    対象がない → null",
      "    対象がある → 面積が最大の図形について次の2つを返す",
      "      label → 図形の説明",
      "      area → 図形の面積",
      "    対象を選べない → null",
    ]);
    expect(result).toContain(
      [
        markdown(
          "| 場合 | 返す値 |",
          "| --- | --- |",
          "| 対象がない | `null` |",
          "| 対象がある | 面積が最大の図形について次の2つを返す |",
        ),
        "**対象がある**",
        markdown(
          "| 返す項目 | 中身 |",
          "| --- | --- |",
          "| `label` | 図形の説明 |",
          "| `area` | 図形の面積 |",
        ),
        markdown("| 場合 | 返す値 |", "| --- | --- |", "| 対象を選べない | `null` |"),
      ].join("\n\n"),
    );
  });

  it("入れ子の条件を別の表にし、見出しにもコードスパンを使う", () => {
    const result = problemCommentMarkdown([
      "stopAndRead",
      "  戻り値: [Timer, number]",
      "    1番目 → リセット後のタイマー",
      '    state が "idle" → リセット前の経過時間',
      '      mode が "fixed" → 0',
      '      mode が "custom" → 1',
    ]);
    expect(result).toContain(
      [
        markdown(
          "| 場合 | 返す値 |",
          "| --- | --- |",
          "| 1番目 | リセット後のタイマー |",
          '| `state` が `"idle"` | リセット前の経過時間 |',
        ),
        '**`state` が `"idle"`**',
        markdown(
          "| 場合 | 返す値 |",
          "| --- | --- |",
          '| `mode` が `"fixed"` | `0` |',
          '| `mode` が `"custom"` | `1` |',
        ),
      ].join("\n\n"),
    );
  });

  it("型の説明文が親なら、見出しを足さずに表を分ける", () => {
    expect(
      problemCommentMarkdown([
        "型 Timer",
        "  状態によって項目が変わる。",
        '    state が "idle" → elapsed は 0',
        '    state が "running" → startedAt を持つ',
        '  state が "paused" → pausedAt を持つ',
      ]),
    ).toBe(
      [
        "## 型 `Timer`",
        "状態によって項目が変わる。",
        markdown(
          "| 場合 | 返す値 |",
          "| --- | --- |",
          '| `state` が `"idle"` | elapsed は 0 |',
          '| `state` が `"running"` | `startedAt` を持つ |',
        ),
        markdown(
          "| 場合 | プロパティ |",
          "| --- | --- |",
          '| `state` が `"paused"` | `pausedAt` を持つ |',
        ),
      ].join("\n\n"),
    );
  });

  it("新形式の文中の switch・case と演算子をコードスパンにする", () => {
    const text = "switch と case を使う。?. と ?? も使う。";
    expect(problemCommentMarkdown(["run", "  戻り値: number", "  条件: " + text])).toContain(
      "- `switch` と `case` を使う。`?.` と `??` も使う。",
    );
    expect(problemCommentMarkdown([text])).toBe("switch と case を使う。`?.` と `??` も使う。");
  });
});

describe("新形式の例と複数行の戻り値", () => {
  it.each([
    [
      "largest",
      "  引数: first（number）",
      "...rest",
      "number[]",
      "number",
      "largest(first: number, ...rest: number[]): number",
      "残りの数。個数は自由",
      "rest を使う",
      "`rest` を使う",
    ],
    [
      "optionText",
      "",
      "{ size, color }",
      "{ size?: string; color?: string }",
      "string",
      "optionText({ size, color }: { size?: string; color?: string }): string",
      "表示に使う設定",
      "size と color を使う",
      "`size` と `color` を使う",
    ],
    [
      "sumTail",
      "",
      "[head, ...tail]",
      "readonly number[]",
      "number",
      "sumTail([head, ...tail]: readonly number[]): number",
      "先頭と残りの数",
      "head と tail を使う",
      "`head` と `tail` を使う",
    ],
  ])(
    "%s の引数の書き方を宣言と説明に残す",
    (name, firstArg, parameter, type, returns, declaration, note, condition, renderedCondition) => {
      expect(
        problemCommentMarkdown([
          `1. ${name}`,
          firstArg,
          `  引数: ${parameter}（${type}）※ ${note}`,
          `  戻り値: ${returns}`,
          `  条件: ${condition}`,
        ]),
      ).toBe(
        [
          `## 1. \`${name}\``,
          markdown("```ts", declaration, "```"),
          `- \`${parameter}\`: ${note}`,
          "**条件**",
          `- ${renderedCondition}`,
        ].join("\n\n"),
      );
    },
  );

  it.each([
    ["const w = makeWallet(1000);", "w.withdraw(300) → 700", "w.balance() → 700"],
    ["optionText({", '  color: "red → blue",', "})", '→ "M/red → blue"'],
  ])("%s で始まる例の行と相対的な字下げを1つのフェンスに保つ", (...sample) => {
    const output = problemCommentMarkdown([
      "1. run",
      "  戻り値: string",
      "  例:",
      ...sample.map((line) => "    " + line),
    ]);
    expect(output.split("**例**")[1]).toBe(markdown("", "", "```ts", ...sample, "```"));
  });

  it.each([
    ['log("値 → 1")', "check(value → 1)"],
    ["wrong: 1", "結果: f(1) → 2"],
  ])("%s で始まる例の文章への変換を保つ", (...sample) => {
    const output = problemCommentMarkdown([
      "f",
      "  引数: value（number）",
      "  戻り値: number",
      "  例:",
      ...sample.map((line) => "    " + line),
    ]);
    expect(output.split("**例**")[1]).toBe(markdown("", "", ...sample));
  });

  it("末尾の任意引数を省いた例を組み立て、宣言と引数の説明も表示する", () => {
    const output = problemCommentMarkdown([
      "format",
      "  引数: value（number）",
      "  引数: unit?（string）※ 単位",
      "  戻り値: string",
      "  例:",
      "    value: 5",
      '    結果: "5"',
      "  例:",
      "    value: 5",
      '    unit: "px"',
      '    結果: "5px"',
    ]);
    expect(output).toContain("format(value: number, unit?: string): string");
    expect(output).toContain("- `unit`: 単位");
    expect(output).toContain('```ts\nformat(5)\n→ "5"\n```');
    expect(output).toContain('```ts\nformat(5, "px")\n→ "5px"\n```');
  });

  it.each([
    ["unit（string）", ["value: 5"], "value: 5"],
    ["unit?（string）", ['unit: "px"'], 'unit: "px"'],
  ])("必須の引数が欠けた例は入力と結果の行を残す (%s)", (unit, rows, preserved) => {
    const output = problemCommentMarkdown([
      "format",
      "  引数: value（number）",
      `  引数: ${unit}`,
      "  戻り値: string",
      "  例:",
      ...rows.map((row) => `    ${row}`),
      '    結果: "5"',
    ]);
    expect(output.split("**例**")[1]).toBe(`\n\n${preserved}\n結果: "5"`);
  });

  it.each(["次のどちらか", "次のどれか"])(
    "空行を飛ばして括弧が閉じるまで型を読む (%s)",
    (label) => {
      const output = problemCommentMarkdown([
        "load",
        `  戻り値: ${label}`,
        "    {",
        "      ok: true",
        "",
        "      value: { text: string }",
        "    }",
        "",
        '    { ok: false; error: "}" }',
        "    成功 → 値",
        "    失敗 → エラー",
      ]);
      expect(output).toContain(
        markdown(
          "```ts",
          "load(): {",
          "  ok: true",
          "  value: { text: string }",
          '} | { ok: false; error: "}" }',
          "```",
        ),
      );
      expect(output).toContain("| 成功 | 値 |\n| 失敗 | エラー |");
    },
  );

  it("矢印のない日本語の例は文章にし、エラーを投げる例はコードで表示する", () => {
    const output = problemCommentMarkdown([
      "sum",
      "  引数: values（number[]）",
      "  戻り値: number",
      "  例: 空の配列なら 0 を返す",
      "  例: sum([-1]) → Error を投げる",
    ]);
    expect(output.split("**例**")[1]).toBe(
      "\n\n空の配列なら 0 を返す\n\n```ts\nsum([-1])\n→ Error を投げる\n```",
    );
  });
});

describe("箇条書きと空白のない比較", () => {
  it.each(["*", "+"])("%s と空白で始まる行を箇条書きにする", (marker) => {
    expect(
      problemCommentMarkdown([`${marker} 最初の条件`, `${marker} runTask(input) を呼ぶ。`]),
    ).toBe(markdown(`${marker} 最初の条件`, `${marker} \`runTask(input)\` を呼ぶ。`));
  });

  it("空白が続かないアスタリスクを箇条書きにしない", () => {
    expect(problemCommentMarkdown(["**強調**", "*2"])).not.toContain("\n");
  });

  it.each(["1<2", "n<0", "n=>n<0,n=>n+2"])(
    "%s を含む例で、後続の条件をコードに含めない",
    (comparison) => {
      expect(
        problemCommentMarkdown([`例: toFlag(${comparison}) → 1`, "条件: 入力を変更しない。"]),
      ).toBe(
        markdown(
          "**例**",
          "",
          "```ts",
          `toFlag(${comparison})`,
          "→ 1",
          "```",
          "",
          "- **条件**　入力を変更しない。",
        ),
      );
    },
  );

  it("ジェネリックと複数行の例の区切りを保つ", () => {
    expect(
      problemCommentMarkdown([
        "例: f<T>(",
        "  new Map<string, number>(),",
        "  new Array<number>(),",
        "  g<2>(),",
        ") → 1",
        "条件: 入力を変更しない。",
      ]),
    ).toBe(
      markdown(
        "**例**",
        "",
        "```ts",
        "f<T>(",
        "  new Map<string, number>(),",
        "  new Array<number>(),",
        "  g<2>(),",
        ")",
        "→ 1",
        "```",
        "",
        "- **条件**　入力を変更しない。",
      ),
    );
  });

  it("新形式の節と条件で箇条書きの記号とチェック欄を保つ", () => {
    expect(
      problemCommentMarkdown([
        "runTask",
        "  引数: input（string）",
        "  戻り値: number",
        "  - [ ] runTask(input) を呼ぶ。",
        "    + [x] input を確かめる。",
        "  条件:",
        "    - [ ] runTask(input) を呼ぶ。",
      ]),
    ).toBe(
      [
        "## `runTask`",
        markdown("```ts", "runTask(input: string): number", "```"),
        markdown("- [ ] `runTask(input)` を呼ぶ。", "  + [x] `input` を確かめる。"),
        "**条件**",
        "- [ ] `runTask(input)` を呼ぶ。",
      ].join("\n\n"),
    );
  });
});

describe("クラスとインターフェースの問題文", () => {
  it("Score のフィールド・メソッド・例を節に分け、戻り値の表を保つ", () => {
    expect(
      problemCommentMarkdown([
        "クラス Score",
        "  フィールド: points（number）※ 今の点数。始めは 0",
        "メソッド add",
        "  引数: n（number）※ 足す点数。負の数もある",
        "  戻り値: void",
        "    points に n を足す",
        "  例:",
        "    const s = new Score();",
        "    s.add(10);",
        "メソッド undo",
        "  引数: なし",
        "  戻り値: boolean",
        "    戻せる add がある → points を直前の add の前の値に戻して true",
        "    戻せる add がない → 何もせず false",
      ]),
    ).toBe(
      [
        "## クラス `Score`",
        "**フィールド**",
        "- `points: number`: 今の点数。始めは 0",
        "### メソッド `add`",
        markdown("```ts", "add(n: number): void", "```"),
        "- `n`: 足す点数。負の数もある",
        "**戻り値**",
        "`points` に `n` を足す",
        "**例**",
        markdown("```ts", "const s = new Score();", "s.add(10);", "```"),
        "### メソッド `undo`",
        markdown("```ts", "undo(): boolean", "```"),
        markdown(
          "| 場合 | 返す値 |",
          "| --- | --- |",
          "| 戻せる `add` がある | `points` を直前の `add` の前の値に戻して `true` |",
          "| 戻せる `add` がない | 何もせず `false` |",
        ),
      ].join("\n\n"),
    );
  });

  it("多角形の継承・実装と上書きを表示し、コンストラクタの引数を区別する", () => {
    const result = problemCommentMarkdown([
      "1. クラス Polygon implements Described",
      "  コンストラクタの引数: sides（number）※ 辺の数",
      "2. クラス Triangle extends Polygon",
      "  コンストラクタの引数: なし",
      "  例:",
      "    new Triangle()",
      "3. クラス NamedPolygon extends Polygon implements Described, Named",
      "  コンストラクタの引数: Polygon と同じ",
      "上書きするメソッド describe",
      "  戻り値: string",
      '  例: new NamedPolygon(5).describe() → "家（5角形）"',
    ]);
    expect(result).toContain("## 1. クラス `Polygon implements Described`");
    expect(result).toContain("new Polygon(sides: number)\n```\n\n- `sides`: 辺の数");
    expect(result).toContain(
      "## 2. クラス `Triangle extends Polygon`\n\n```ts\nnew Triangle()\n```",
    );
    expect(result).toContain("**例**\n\n```ts\nnew Triangle()\n```");
    expect(result).toContain(
      "## 3. クラス `NamedPolygon extends Polygon implements Described, Named`\n\n" +
        "**コンストラクタの引数**　`Polygon` と同じ\n\n### 上書きするメソッド `describe`",
    );
    expect(result).toContain('new NamedPolygon(5).describe()\n→ "家（5角形）"');
  });

  it("インターフェースを一つの宣言にまとめ、各メンバーの説明を続ける", () => {
    expect(
      problemCommentMarkdown([
        "インターフェース Figure extends Described",
        "  プロパティ: readonly name（string）※ 図形の名前",
        "  メソッド: describe(): string",
        "  メソッド: area(): number ※ name を持つ図形の面積",
        "  条件: area と describe を定義する。private と protected と static、constructor と abstract と override は不要",
      ]),
    ).toBe(
      [
        "## インターフェース `Figure extends Described`",
        markdown(
          "```ts",
          "interface Figure extends Described {",
          "  readonly name: string;",
          "  describe(): string;",
          "  area(): number;",
          "}",
          "```",
        ),
        "- `name`: 図形の名前\n- `area`: `name` を持つ図形の面積",
        "**条件**",
        "- `area` と `describe` を定義する。private と protected と static、constructor と abstract と override は不要",
      ].join("\n\n"),
    );
  });

  it("Temperature の getter・setter・static を宣言に反映する", () => {
    const result = problemCommentMarkdown([
      "static を付けたフィールドは Temperature.created のように使う。",
      "1. クラス Temperature",
      "  コンストラクタの引数: celsius（number）※ private readonly のフィールドに入れる",
      "  フィールド: static created（number）※ これまでに作った Temperature の数",
      "  条件: constructor で created を1増やす",
      "static メソッド fromFahrenheit",
      "  引数: value（number）※ 華氏",
      "  戻り値: Temperature",
      "getter fahrenheit",
      "  戻り値: number",
      "setter fahrenheit",
      "  引数: value（number）※ 華氏",
      "  例:",
      "    const t = new Temperature(100);",
      "    t.fahrenheit = 32;",
      "    t.celsius → 0",
    ]);
    expect(result).toContain("`static` を付けたフィールドは `Temperature.created` のように使う。");
    expect(result).toContain("- `celsius`: `private` `readonly` のフィールドに入れる");
    expect(result).toContain("- `constructor` で `created` を1増やす");
    expect(result).toContain("- `static created: number`: これまでに作った `Temperature` の数");
    expect(result).toContain(
      "### static メソッド `fromFahrenheit`\n\n```ts\nstatic fromFahrenheit(value: number): Temperature\n```",
    );
    expect(result).toContain("### getter `fahrenheit`\n\n```ts\nget fahrenheit(): number\n```");
    expect(result).toContain(
      "### setter `fahrenheit`\n\n```ts\nset fahrenheit(value: number)\n```",
    );
    expect(result).toContain(
      markdown(
        "```ts",
        "const t = new Temperature(100);",
        "t.fahrenheit = 32;",
        "t.celsius → 0",
        "```",
      ),
    );
  });

  it.each([
    "クラス Temperature",
    "クラス Temperature extends Measurement",
    "クラス Temperature<Unit> extends Measurement<Unit>",
  ])("長い static メソッドの例にクラス名を付ける (%s)", (heading) => {
    const result = problemCommentMarkdown([
      heading,
      "  コンストラクタの引数: celsius（number）",
      "static メソッド fromFahrenheit",
      "  引数: value（number）",
      "  戻り値: Temperature",
      "  例:",
      "    value: 32",
      "    結果: new Temperature(0)",
    ]);
    expect(result.split("**例**")[1]).toBe(
      markdown("", "", "```ts", "Temperature.fromFahrenheit(32)", "→ new Temperature(0)", "```"),
    );
  });

  it.each([
    ["メソッド setValue", ["  引数: value（number）"], ["value: 32"]],
    ["上書きするメソッド setValue", ["  引数: value（number）"], ["value: 32"]],
    ["abstract メソッド setValue", ["  引数: value（number）"], ["value: 32"]],
    ["getter celsius", ["  戻り値: number"], []],
    ["setter fahrenheit", ["  引数: value（number）"], ["value: 32"]],
  ])("%s の長い例は呼び出しに変換せず、行を保つ", (heading, labels, inputs) => {
    const rows = [...inputs, "結果: 0"];
    const result = problemCommentMarkdown([
      "抽象クラス Temperature",
      "  コンストラクタの引数: celsius（number）",
      heading,
      ...labels,
      "  例:",
      ...rows.map((line) => "    " + line),
    ]);
    expect(result.split("**例**")[1]).toBe(markdown("", "", "```ts", ...rows, "```"));
  });

  it("所属するクラスがない static メソッドの例は行を保つ", () => {
    const result = problemCommentMarkdown([
      "クラス Temperature",
      "  コンストラクタの引数: celsius（number）",
      "readTemperature",
      "  戻り値: number",
      "static メソッド fromFahrenheit",
      "  引数: value（number）",
      "  戻り値: Temperature",
      "  例:",
      "    value: 32",
      "    結果: new Temperature(0)",
    ]);
    expect(result.split("**例**")[1]).toBe(
      markdown("", "", "```ts", "value: 32", "結果: new Temperature(0)", "```"),
    );
  });

  it("長いコンストラクタ宣言を折り返し、自由なフィールド名と抽象メソッドを表示する", () => {
    const result = problemCommentMarkdown([
      "抽象クラス Tank",
      "  コンストラクタの引数: capacity（number）※ 容量",
      "  コンストラクタの引数: items（ReadonlyArray<InventoryItemWithAnInitialQuantity>）",
      "  フィールド: private 量（number）※ 始めは 0。名前は自由",
      "  フィールド: private 在庫 の記録（{ [item: string]: number }）※ 始めは {}。名前は自由",
      "  フィールド: protected readonly initialCapacity（number）",
      "  補足: protected の abstract メソッドには子クラスで override を付ける",
      "abstract メソッド title",
      "  戻り値: string",
    ]);
    expect(result).toContain(
      markdown(
        "new Tank(",
        "  capacity: number,",
        "  items: ReadonlyArray<InventoryItemWithAnInitialQuantity>",
        ")",
      ),
    );
    expect(result).toContain(
      markdown(
        "- private 量（`number`）: 始めは 0。名前は自由",
        "- private 在庫 の記録（`{ [item: string]: number }`）: 始めは `{}`。名前は自由",
        "- `protected readonly initialCapacity: number`",
      ),
    );
    expect(result).toContain(
      "### abstract メソッド `title`\n\n```ts\nabstract title(): string\n```",
    );
    expect(result).toContain(
      "- `protected` の `abstract` メソッドには子クラスで `override` を付ける",
    );
  });

  it("中身のない行を見出しにせず、普通の英単語を残す", () => {
    const result = problemCommentMarkdown([
      "クラス Example",
      "  使い方を説明する文",
      "1. インターフェース draft",
      "メソッド preview",
      "  条件: 先に読む",
      "クラス Score",
      "  フィールド: points（number）",
      "メソッド add",
      "  引数: n（number）",
      "  条件: score と example と draft はそのまま。Score の points に n を add する",
      "getter missing",
      "復習 問8",
    ]);
    expect(result.match(/^#{2,3} .+$/gm)).toEqual(["## クラス `Score`", "### メソッド `add`"]);
    expect(result).toContain(
      "score と example と draft はそのまま。`Score` の `points` に `n` を `add` する",
    );
    expect(result).toContain("getter missing");
    expect(result).not.toContain("new Score(");
  });
});
