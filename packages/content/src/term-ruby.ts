export interface TermRubySegment {
  text: string;
  ruby?: string;
}

/** かなを読みの目印にし、漢字・英字などのまとまりにだけ読みを付ける。 */
export function termRubySegments(text: string, ruby: string): TermRubySegment[] {
  const kana = /^[ぁ-ゖゝ-ゟァ-ヺヽ-ヿー]+$/u;
  const parts = text.match(/[ぁ-ゖゝ-ゟァ-ヺヽ-ヿー]+|[^ぁ-ゖゝ-ゟァ-ヺヽ-ヿー]+/gu) ?? [];
  const hiragana = (value: string) =>
    value.replace(/[ァ-ヶヽヾ]/gu, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
  const reading = Array.from(ruby);
  const failed = new Set<string>();
  const split = (index: number, offset: number): TermRubySegment[] | undefined => {
    if (index === parts.length) return offset === reading.length ? [] : undefined;
    const key = `${index}:${offset}`;
    if (failed.has(key)) return undefined;
    const part = parts[index];
    if (kana.test(part)) {
      const end = offset + Array.from(part).length;
      if (hiragana(reading.slice(offset, end).join("")) === hiragana(part)) {
        const rest = split(index + 1, end);
        if (rest) return [{ text: part }, ...rest];
      }
    } else {
      // 短い読みから試し、後ろのかなが合わなければ割り当てをやり直す。
      for (let end = offset + 1; end <= reading.length; end++) {
        const rest = split(index + 1, end);
        if (rest) return [{ text: part, ruby: reading.slice(offset, end).join("") }, ...rest];
      }
    }
    failed.add(key);
    return undefined;
  };
  return split(0, 0) ?? [{ text, ruby }];
}
