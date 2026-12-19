// 問15 TextBuffer。フィールド text の初期値は ""。append(s) で末尾に足す（何も返さない）。clear() で空にする。length() で文字数を返す
//     例: append("ab")、append("c") の後の length() → 3
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
export class TextBuffer {
  text = "";

  append(s: string): void {
    this.text += s;
  }

  clear(): void {
    this.text = "";
  }

  length(): number {
    return this.text.length;
  }

  flush(separator = ","): string[] {
    const out = this.text
      .split(separator)
      .map((s) => s.trim())
      .filter((s) => s !== "");
    this.clear();
    return out;
  }
}
