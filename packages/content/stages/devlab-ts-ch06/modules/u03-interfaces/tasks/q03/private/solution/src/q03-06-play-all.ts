// 問6 interface Instrument（play(): string）と、それを実装する class Bell と class Drum、関数 playAll(instruments: readonly Instrument[]): string[] を書く。Bell は "チリン"、Drum は "ドン"
//     例: playAll([new Bell(), new Drum()]) → ["チリン", "ドン"]
// 型は interface で宣言し、クラスには implements Instrument を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Instrument {
  play(): string;
}

export class Bell implements Instrument {
  play(): string {
    return "チリン";
  }
}

export class Drum implements Instrument {
  play(): string {
    return "ドン";
  }
}

export function playAll(instruments: readonly Instrument[]): string[] {
  return instruments.map((instrument) => instrument.play());
}
