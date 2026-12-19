// 問13 { city, building? } を、building があれば「city building」、なければ「city」にする
//     例: addressText({ city: "渋谷区", building: "渋谷ビル" }) → "渋谷区 渋谷ビル"
// 引数と戻り値には型注釈を付けます。
// 値が省略されたかどうかは undefined と比較して確かめます。
//
// 追加する関数も同じファイルから export します。
// deliveryLabel(address: { city: string; building?: string }, contact?: string): string
// addressText の前に宛名と「宛 」を付けます。前後の空白を除いた宛名が空か、省略されたら「ご担当者」とします。
// 例　deliveryLabel({city:"京都",building:"A棟"}," 空 ") → "空宛 京都 A棟"
//
// 復習　問3、問9、問10、01章Q05問9、02章Q01問12

export function addressText() {}
