---
sourceRefs: [SRC-typescriptbook-object-oriented-class-access-modifiers, SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-mdn-js-class-constructor-20261206, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptbook-object-oriented-class-fields]
id: 2-2-2
title: 子クラスから値を読む
takeaway: "親クラスのフィールドに protected を付けると、親と子のクラスの中でその値を読めます。"
introduces: [protected]
requires: [クラス, フィールド, コンストラクタ, this, アクセス修飾子, public, private, 親クラス, 子クラス, extends]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-2-2 子クラスから値を読む

<!-- ノート: 町の図書室で、書庫の棚の場所を案内します。 -->

---

# 書庫の棚は案内文を返す

書庫の棚は、棚番号を使って「書庫 C7」と案内します。
画面に渡す値は、できあがった案内文です。

<!-- ノート: 案内文を組み立てるクラスには棚番号が要ります。画面の側は、案内文を受け取れば表示できます。 -->

---

# 覚えること

親クラスのフィールドに protected を付けると、親と子のクラスの中でその値を読めます。

<!-- ノート: protected はアクセス修飾子の一つです。親のフィールドに指定すると、子のメソッドからも this を使って読めます。 -->

---

# 子のメソッドで棚番号を使う

```ts
class CatalogShelf {
  protected shelfCode: string;

  constructor(code: string) {
    this.shelfCode = code;
  }
}

class ArchiveShelf extends CatalogShelf {
  location(): string {
    return `書庫 ${this.shelfCode}`; // 子クラスで棚番号を読む
  }
}

const shelf = new ArchiveShelf("C7");
console.log(shelf.location()); // => "書庫 C7"
// console.log(shelf.shelfCode); // 型エラー
```

<!-- ノート: location は子クラスの中で shelfCode を読み、案内文を返します。クラスの外で shelfCode を読む行のコメントを外すと、型エラーになります。 -->

---

# 棚番号を読める範囲を確かめる

| 指定 | 親の中 | 子の中 | クラスの外 |
| --- | --- | --- | --- |
| `public` | 読める | 読める | 読める |
| `protected` | 読める | 読める | 型エラー |
| `private` | 読める | 型エラー | 型エラー |

説明とコード例は教材用に作成しています。参考資料は [サバイバルTypeScriptの「アクセス修飾子」](https://typescriptbook.jp/reference/object-oriented/class/access-modifiers)、[サバイバルTypeScriptの「クラスの継承」](https://typescriptbook.jp/reference/object-oriented/class/class-inheritance)

<!-- ノート: 書庫の棚が棚番号を使うので、親のフィールドには protected を選びます。画面は公開されている location を呼びます。 -->

---

<!-- _class: summary -->
# まとめ

親クラスのフィールドに protected を付けると、親と子のクラスの中でその値を読めます。

<!-- ノート: 親クラスのフィールドに protected を付けると、親と子のクラスの中でその値を読めます。 -->
