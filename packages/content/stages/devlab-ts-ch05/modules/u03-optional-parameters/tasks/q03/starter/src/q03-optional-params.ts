// 問題
// 省略できる引数（オプション引数。name?: string のように ? を付ける）を使って、次の3つの関数を書いてください。
// 引数と戻り値には型注釈を付けること。省略された引数の値は undefined になる。
//
// 1. greet(name, title?)
//    title があれば "山田部長、こんにちは"、なければ "山田さん、こんにちは"
//
// 2. formatName(last, first?, middle?)
//    渡された部分だけを半角スペースでつなぐ。順番は last、middle、first
//    例: formatName("Kennedy", "John", "F") → "Kennedy F John"、formatName("山田") → "山田"
//
// 3. createTag(name, color?)
//    { name, color } を返す。color がなければ "gray"
//
// 説明すること（答えは、この下に // のコメントで書く）
// - オプション引数を、必須の引数より前に置けない理由
//
// 追加する関数も同じファイルから export します。
// visitorLine(last: string, first?: string, middle?: string, title?: string, color?: string): string
// formatName で作った名前を greet と createTag の両方に渡し、あいさつの後ろに「 [色]」を続けます。
// 空文字と引数の省略を区別します。
// 例　visitorLine("山田") → "山田さん、こんにちは [gray]"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問10、問12、問16、05章Q01問17、05章Q02問14

export function greet() {}

export function formatName() {}

export function createTag() {}
