// 問20 文字列を受け取り「<tag>文字列</tag>」を返す関数を返す
//     例: makeTagger("b")("太字") → "<b>太字</b>"
// 引数には型注釈を付け、戻り値の型は (x: number) => number のように書いてください。

export function makeTagger(tag: string): (text: string) => string {
  return (text) => `<${tag}>${text}</${tag}>`;
}

export function makeFeed(
  { tag, limit = 3 }: { tag: string; limit?: number },
  format: (text: string) => string,
): (...texts: string[]) => string[] {
  const wrap = makeTagger(tag);
  const history: string[] = [];
  return (...texts) => {
    for (const text of texts) {
      const s = text.trim();
      if (s !== "") {
        history.push(wrap(format(s)));
        if (history.length > limit) {
          history.shift();
        }
      }
    }
    return [...history];
  };
}
