import { describe, expect, it } from "vitest";
import {
  problemCommentMarkdown,
  problemInlineCode,
  splitProblemIntroduction,
} from "./problem-markdown.js";
import { problemStatementFromSource } from "./problem-steps.js";

const markdown = (...lines: string[]) => lines.join("\n");

describe("雛形のコメントを Markdown に変換する", () => {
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
