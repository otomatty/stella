---
sourceRefs: [SRC-typescriptbook-object-oriented-class-constructor, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptbook-functions-default-parameters, SRC-mdn-js-class-constructor-20261206, SRC-typescriptlang-handbook-overriding-methods-20261206, SRC-mdn-js-comparison-20261119]
id: 1-2-5
title: 作成時の値を覚えて戻す
takeaway: "作成時の値を別のフィールドに残しておくと、更新したフィールドを元の値に戻せます。"
introduces: []
requires: [クラス, インスタンス, フィールド, コンストラクタ, this]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 1-2-5 作成時の値を覚えて戻す

<!-- ノート: 町の図書室では、返却窓口の案内を一時的に切り替えることがあります。 -->

---

# 窓口を開け直したら案内を戻す

ふだんは「返却窓口」と表示し、閉室中は「閉室中」に切り替えます。
窓口を開け直したら、作成時の案内に戻します。

<!-- ノート: 窓口によって最初の表示が違う場合もあります。元の表示に戻す処理はどの窓口でも共通にします。 -->

---

# 覚えること

作成時の値を別のフィールドに残しておくと、更新したフィールドを元の値に戻せます。

<!-- ノート: コンストラクタで、同じ文字列を作成時の値と現在の表示の二か所に入れます。引数を省いた場合は「返却窓口」が入ります。 -->

---

# 元の表示と現在の表示を分ける

```ts
class DisplaySetting {
  initialNotice: string;
  notice: string;
  constructor(notice = "返却窓口") {
    this.initialNotice = notice;
    this.notice = notice;
  }
  setNotice(notice: string): void {
    this.notice = notice;
  }
  restore(): void {
    this.notice = this.initialNotice;
  }
}
```

<!-- ノート: setNotice は現在の表示だけを書き換えます。restore は保存しておいた initialNotice を読み、notice に入れます。 -->

---

# 表示を切り替えてから戻す

前のスライドのコードに続けて実行します。

```ts
const display = new DisplaySetting();
display.setNotice("閉室中");
console.log(display.notice); // => 閉室中
display.restore();
console.log(display.notice); // => 返却窓口
```

<!-- ノート: 閉室中に切り替えても、initialNotice には作成時の「返却窓口」が残っています。restore のあとに notice を読むと、「返却窓口」に戻っています。 -->

---

<!-- _class: summary -->
# まとめ

作成時の値を別のフィールドに残しておくと、更新したフィールドを元の値に戻せます。

<!-- ノート: 作成時の値を別のフィールドに残しておくと、更新したフィールドを元の値に戻せます。 -->
