// 問16 原点からの距離を求め、条件に合う最も近い点を選ぶ
// インターフェースを2つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース Point2D
//   プロパティ: x（number）
//   プロパティ: y（number）
//
// 2. インターフェース Point3D extends Point2D
//   プロパティ: z（number）
//
// 3. length3d
//   引数: p（Point3D）
//   戻り値: number
//     原点から p までの距離
//   条件: Math.hypot を使う
//   例: length3d({ x: 1, y: 2, z: 2 }) → 3
//
// 4. nearest
//   引数: points（readonly Point3D[]）
//   引数: accept（(p: Point2D) => boolean）※ 候補に残す点なら true を返す
//   戻り値: Point3D | undefined
//     候補がある → 原点に最も近い点をそのまま（同じオブジェクト）返す
//     候補がない → undefined
//   条件:
//     - accept が true の点だけを、length3d で比べる
//     - 距離が同じなら、先に出た点を選ぶ
//   例:
//     const a = { x: 0, y: 0, z: 3 };
//     const b = { x: 3, y: 0, z: 0 };
//     nearest([a, b], (p) => p.x >= 0) === a → true
//
// 復習 問5、問7、問8、06章Q01問18、06章Q02問10

// ここから下に書く
