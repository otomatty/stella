import { describe, expect, it } from "vitest";
import { exerciseEvidence } from "../../../shared/scripts/exercise-evidence.js";
import { type Practice, courseProgressionIssues, progressionIssues } from "./devlab-progression.js";

function example(q: number): Practice {
  const problems = Array.from({ length: 21 }, (_, index) => {
    const n = index + 1;
    const id = `q0${q}-${n === 21 ? "final" : String(n).padStart(2, "0") + "-sample"}`;
    const links = n < 6 ? "" : `// 復習 問1、問2${q === 1 ? "" : "、02章Q01問1"}\n`;
    const logic =
      n <= 5
        ? "return a+1;"
        : n <= 10
          ? "return a>0?a+1:0;"
          : n <= 15
            ? "return Math.round(a>0?a+1:0);"
            : n === 21
              ? "const count=Math.abs(a);return count>3?count:0;"
              : `if(a<0){return 0;}return Math.${["round", "floor", "ceil", "trunc", "abs"][n - 16]}((a+1)*2);`;
    return {
      id,
      after: `${q}-1-1`,
      refs: q === 1 ? [] : ["1-1-1"],
      starter: `// 問${n} 集計\n${links}export function sample() {}`,
      solution: `export function sample(a: number):number {${q === 1 ? "" : "a=Math.abs(a);"}${logic}}`,
      test: `import {sample} from "../src/${id}";test("例",()=>{expect(sample(0)).toBe(2);expect(sample(-1)).toBe(0);expect(sample(2)).toBe(6);})`,
    };
  });
  return { chapter: 2, q, problems, order: problems.map((p) => p.id) };
}

describe("開発ラボGの段階的な演習", () => {
  it("既習の問と動画が対応し、後半に処理を組み合わせる構成を受け入れる", () => {
    expect(progressionIssues([example(2), example(1)])).toEqual([]);
  });
  it("教材から消えた章、Q、発展、分割した応用問題を検出する", () => {
    const issues = courseProgressionIssues([
      example(1),
      { chapter: 9, q: 5, problems: [] },
      { chapter: 3, q: "extra", problems: [] },
    ]).join();
    expect(issues).toContain("00章Q01　課題が見つかりません");
    expect(issues).toContain("02章Q08　課題が見つかりません");
    expect(issues).toContain("03章発展　発展問題は2問必要");
    expect(issues).toContain("09章Q05　モジュール");
    expect(issues).toContain("09章　発展問題が見つかりません");
  });

  it("別のQで同じ手順を使い回したり、問20の処理が中盤まで戻ったりすれば落とす", () => {
    const first = example(1),
      second = example(2);
    second.problems[17].solution = first.problems[17].solution;
    second.problems[19].solution = second.problems[12].solution;
    const issues = progressionIssues([first, second]).join();
    expect(issues).toContain("02章Q01問18 と実装の構造が同じ");
    expect(issues).toContain("問20が問11〜15");
  });

  it("前のQを応用だけで復習しても、通常の20問で扱わなければ検出する", () => {
    const q = example(2);
    for (const p of q.problems.slice(0, 20)) p.starter = p.starter.replace("、02章Q01問1", "");
    const issues = progressionIssues([example(1), q]).join();
    expect(issues).toContain("02章Q01 の演習が問1〜20で一度も使われていません");
    expect(issues).toContain("問11〜15の少なくとも3問");
  });

  it("別のQの題材やコメントだけを使っても、前のQの操作を自分で書かなければ検出する", () => {
    const prior = example(2);
    const current = example(3);
    prior.chapter = current.chapter = 4;
    const given = "function label(n:number) {switch(n){case 1:return 2;default:return 0}}";
    prior.problems[0].solution += given;
    for (const p of current.problems) {
      p.starter = p.starter.replace("02章Q01問1", "04章Q02問1") + given;
      p.solution += given;
      p.refs = ["2-1-1"];
    }
    const issue = () =>
      progressionIssues([prior, current]).some((s) => s.includes("04章Q02 の復習先と同じ操作"));
    expect(issue()).toBe(true);
    current.problems[13].solution +=
      "function next(n:number){switch(n){case 0:return 5; default:return 6}}";
    expect(issue()).toBe(false);
  });

  it("問20の復習先を列挙するだけで、使った操作が1つのQに偏ると指摘する", () => {
    const a = example(1),
      b = example(2),
      c = example(3);
    b.problems[0].solution = "export function sample(n:number){return String(n).trim()}";
    const last = c.problems[19];
    last.starter = last.starter.replace("02章Q01問1", "02章Q01問1、02章Q02問1");
    last.refs = ["1-1-1", "2-1-1"];
    const issue = () =>
      progressionIssues([a, b, c]).some((s) => s.includes("問20で復習先の異なるQ"));
    expect(issue()).toBe(true);
    last.solution = last.solution.replace("a=Math.abs(a);", "a=Number(String(a).trim());");
    expect(issue()).toBe(false);
  });

  it("typeof と keyof を使った型定義を設問の実装量とは別に記録する", () => {
    const given = "const a={x:1};";
    const answer = given + "export type Key=keyof typeof a;";
    const e = exerciseEvidence("sample", given, answer, "");
    expect(e.practiced.has("const")).toBe(false);
    expect(e.practiced.has("type:typeof")).toBe(true);
    expect(e.practiced.has("type:keyof")).toBe(true);
  });

  it("fetch の課題で、通信先をテスト側で置き換えることを確認する", () => {
    const p = example(1).problems[0];
    p.solution = "export async function sample(url:string){return (await fetch(url)).status}";
    p.test = `import {sample} from "../src/${p.id}";test("応答",async()=>{expect(await sample("/")).toBe(200)})`;
    const issue = () =>
      progressionIssues([{ chapter: 8, q: 3, problems: [p] }]).some((s) =>
        s.includes("fetch の応答"),
      );
    expect(issue()).toBe(true);
    p.test = `beforeEach(()=>vi.stubGlobal("fetch",vi.fn()));` + p.test;
    expect(issue()).toBe(false);
  });

  it("採点を飛ばしたテスト、別問題の関数、結果の自己比較を見逃さない", () => {
    const q = example(1);
    const [a, b, c, d] = q.problems;
    a.test = a.test.replace("test(", "test.skip(");
    b.test = b.test.replace("test(", "test.only(");
    c.test = c.test.replace(c.id, b.id);
    d.test = `import {sample} from "../src/${d.id}";it("自己比較",()=>{expect(sample(1)).toEqual(sample(1));})`;
    const issues = progressionIssues([q]);
    expect(issues.filter((s) => s.includes("採点を省略"))).toHaveLength(2);
    for (const p of [c, d])
      expect(issues.some((s) => s.includes(p.id) && s.includes("検査してください"))).toBe(true);
  });

  it("制約の異なる各関数で型引数を検査する", () => {
    const first = example(1).problems[0];
    first.solution = "export function a<T>(v:T):T{return v} export function b<T>(v:T):T{return v}";
    first.test = `import {a,b} from "../src/${first.id}";test("2種類",()=>{
       expectTypeOf(a).toEqualTypeOf<<T>(v:T)=>T>();
       expectTypeOf(a<string>).returns.toEqualTypeOf<string>();
       expectTypeOf(a<number>).returns.toEqualTypeOf<number>();
       expectTypeOf(b).toEqualTypeOf<<T>(v:T)=>T>();
       expectTypeOf(b<string>).returns.toEqualTypeOf<string>();
       expect(a("A")).toBe("A");expect(b(2)).toBe(2);
    })`;
    const issues = progressionIssues([{ chapter: 7, q: 7, problems: [first] }]).join();
    expect(issues).toContain("b の総称型");
    expect(issues).not.toContain("a の総称型");
  });

  it("課題の配列が正しくても、動画で受講順が逆になれば検出する", () => {
    const q = example(1);
    q.order?.reverse();
    expect(progressionIssues([q]).join()).toContain("出題順");
  });
  it("未習の復習先、同じ参照の水増し、動画の参照忘れを検出する", () => {
    const q = example(2);
    q.problems[18].starter = q.problems[18].starter.replace("問1、問2", "問1、問1、問20");
    q.problems[19].refs = [];
    const issues = progressionIssues([example(1), q]).join();
    expect(issues).toContain("復習先が重複");
    expect(issues).toContain("未習または存在しない");
    expect(issues).toContain("動画を refs");
  });
  it("コメントを残しても、実装が前半の名前と数値を変えた写しなら落とす", () => {
    const q = example(1);
    for (const p of q.problems.slice(15, 20)) {
      p.solution = "/* if (b) Math.round(b) */ export function sample(b: number) {return b+99;}";
    }
    const issues = progressionIssues([q]).join();
    expect(issues).toContain("実装の構造が同じ");
    expect(issues).toContain("中央値");
    expect(issues).toContain("単一操作");
  });
  it("区間の中央値が上がっていても途中の1問が単純な置き換えに戻ったら検出する", () => {
    const q = example(1);
    q.problems[12].solution = "export function sample(a:number){return a+1}";
    const issues = progressionIssues([q]).join();
    expect(issues).toContain("問13の操作数");
    expect(issues).not.toContain("中央値が伸びていません");
  });
  it("問16〜20も既出の関数の寄せ集めなら検出する", () => {
    const q = example(1);
    q.problems[17].solution =
      q.problems[7].solution + q.problems[12].solution.replace("sample", "combine");
    expect(progressionIssues([q]).some((s) => s.includes("問18") && s.includes("既出の解答"))).toBe(
      true,
    );
  });

  it("アロー関数や関数式で追加した処理の採点漏れも検出する", () => {
    const q = example(1);
    q.problems[10].solution +=
      " export const collect=(n:number)=>n-2; export const clean=function(s:string){return s.trim()}";
    const issues = progressionIssues([q]).join();
    expect(issues).toContain("collect に対応する検査");
    expect(issues).toContain("clean に対応する検査");
  });

  it("呼び出しただけの関数や別のテストの同名変数を採点の根拠にしない", () => {
    const q = example(1);
    const p = q.problems[10];
    p.solution += " export function extra(a:number) {return a + 2}";
    const body = `import {sample, extra} from "../src/${p.id}";
       test("集計",()=>{const result=sample(1);expect(result).toBe(2)});
       test("追加",()=>{const result=extra(2);expectTypeOf(extra).returns.toEqualTypeOf<number>();`;
    p.test = body + "})";
    expect(progressionIssues([q]).join()).toContain("extra の実行結果");
    p.test = body + "expect(result).toBe(4)})";
    expect(progressionIssues([q])).toEqual([]);
  });

  it("同じ関数の戻り値を3箇所調べても入力は1通り", () => {
    const evidence = exerciseEvidence(
      "entry",
      "",
      "export function entry(a:number){return {a,b:a+1}}",
      `
       import {entry} from "../src/entry";
       test("内訳",()=>{
         const row=entry(2);
         expect(row.a).toBe(2);
         expect(entry(2).b).toBe(3);
         expect(entry(2)).toEqual({a:2,b:3});
       })
    `,
    );
    expect(evidence.inputs.size).toBe(1);
  });

  it("Promise が解決したときに記録した変数を元の関数に対応付ける", () => {
    const evidence = exerciseEvidence(
      "delay",
      "",
      "export function delay(){return Promise.resolve(1)}",
      `
       import {delay} from "../src/delay";
       test("完了",async()=>{
         let result:number|undefined;
         await delay().then(value=>{result=value;});
         expect(result).toBe(1);
       })
    `,
    );
    expect(evidence.observed.has("delay")).toBe(true);
  });

  it("空白だけの値や bigint を扱い、同じ入力を別の表記やコメントで水増しできない", () => {
    const result = exerciseEvidence(
      "size",
      "",
      "export function size(v:unknown){return String(v).length}",
      `
     import {size} from "../src/size";
     test("入力",()=>{
      expect(size("")).toBe(0);
      expect(size(" ")).toBe(1);
      expect(size(1.0)).toBe(1);
      expect(size(1 /* 同じ */)).toBe(1);
      expect(size(1n)).toBe(1);
     })
    `,
    );
    expect(result.inputs.size).toBe(4);
  });

  it("応用問題に既出の関数を複数並べただけでは通らない", () => {
    const q = example(1);
    q.problems[20].solution =
      q.problems[1].solution + q.problems[9].solution.replace("sample", "another");
    expect(progressionIssues([q]).join()).toContain("既出の解答");
  });
  it("ダミーの比較、同じ入力の繰り返し、型検査だけでは問20の分岐を検査できない", () => {
    const q = example(1);
    const p = q.problems[19];
    p.test = `import {sample} from "../src/${p.id}";test("例",()=>{
      expect(sample(1)).toBe(1);expect(sample(1)).toEqual(1);expect(true).toBe(true);
      expectTypeOf(sample).returns.toEqualTypeOf<number>();
    })`;
    expect(progressionIssues([q]).join()).toContain("正常な入力");
    p.test = `import {sample} from "../src/${p.id}"; expectTypeOf(sample).toBeFunction();`;
    expect(progressionIssues([q]).join()).toContain("実行したときの値");
  });
  it("コメントや実行しない関数に書いただけの検査、ソースの読み込みだけでは通らない", () => {
    const e = exerciseEvidence(
      "sum",
      "",
      "export function sum(n:number){return n+1}",
      `
      import {sum} from "../src/sum";
      import raw from "../src/sum.ts?raw";
      import {declaration} from "./syntax";
      function unused(){expect(sum(4)).toBe(5); expect(declaration(raw, "sum")).toBeTruthy()}
      test("例",()=>{ /* expect(sum(1)).toBe(2) */ expect(raw).toBeDefined() });
    `,
    );
    expect(e.values.size).toBe(0);
    expect(e.invoked.size).toBe(0);
    expect(e.readsSource).toBe(false);
  });

  it("戻り値がない関数は、呼び出した後に変更された引数を検査する", () => {
    const grade = (body: string) =>
      exerciseEvidence(
        "record",
        "",
        "export function add(items:number[]):void{items.push(1)}",
        `import {add} from "../src/record"; test("追加",()=>{const items:number[]=[];${body}})`,
      );
    expect(grade("expect(items).toEqual([]);add(items)").values.size).toBe(0);
    expect(grade("add(items);expect(items).toEqual([1])").values.size).toBe(1);
    expect(grade("add(items);expect([1]).toEqual([1])").values.size).toBe(0);
  });

  it("待ち時間だけのテストや実処理に渡さない制御用の関数では並列性の証拠にならない", () => {
    const run = (load: string) =>
      exerciseEvidence(
        "load",
        "",
        "export async function load(){}",
        `
      import {load} from "../src/load";
      test("順序",async()=>{
        const r=controlled(id=>id);
        const promise=load([1,2],${load});
        expect(r.calls).toEqual([1]);
        r.at(0).finish();
        r.at(1).fail(new Error("中断"));
        await expect(promise).rejects.toThrow("中断");
      })
    `,
      );
    expect(run("r.load").checksTiming).toBe(true);
    expect(run("r.load").checksRejection).toBe(true);
    expect(run("async(id)=>id").checksTiming).toBe(false);
  });

  it("雛形から型だけを直した解答は新しい処理に数えない", () => {
    const given = "export function half(n:any):any { return n/2 }";
    const result = exerciseEvidence("half", given, given.replaceAll("any", "number"), "");
    expect(result.operations).toBe(0);
    expect(result.work).toHaveLength(0);
  });
  it("型引数と関係のない型検査は数えず、異なる具体化を区別する", () => {
    const result = exerciseEvidence(
      "id",
      "export function id(){}",
      "export function id<T>(v:T):T{return v}",
      `import {id} from "../src/id";it("呼び出し",()=>{expectTypeOf(id<number>).returns.toEqualTypeOf<number>();expectTypeOf(id<string>).returns.toEqualTypeOf<string>();expectTypeOf(other<Date>).returns.toEqualTypeOf<Date>()})`,
    );
    expect(result.genericFunctions).toEqual(["id"]);
    expect(result.concreteTypes.get("id")?.size).toBe(2);
  });
  it("値の検査を number の型述語に混ぜたため偽側が不正になる例を検出する", () => {
    const result = exerciseEvidence(
      "guard",
      "",
      "export function isNumber(v:unknown):v is number {return typeof v==='number'&&!Number.isNaN(v)}",
      "",
    );
    expect(result.unsafePredicates).toEqual(["isNumber"]);
  });
});
