// 問6 add は "+"、sub は "-"、mul は "×" を返す
//     例: opSymbol("sub") → "-"
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Op = "add" | "sub" | "mul";

export function opSymbol(op: Op): "+" | "-" | "×" {
  switch (op) {
    case "add":
      return "+";
    case "sub":
      return "-";
    case "mul":
      return "×";
    default:
      return assertNever(op);
  }
}

export function formula(a: number, op: Op, b: number): string {
  let value: number;
  switch (op) {
    case "add":
      value = a + b;
      break;
    case "sub":
      value = a - b;
      break;
    case "mul":
      value = a * b;
      break;
    default:
      return assertNever(op);
  }
  return `${a} ${opSymbol(op)} ${b} = ${value}`;
}
