import { describe, expect, it } from "vitest";

import type { SkillMapStageNode } from "@/lib/skill-map-api";

import {
  BRANCH_MIN_DIST,
  BRANCH_STEP,
  DEPTH_STEP,
  type LayoutFocus,
  MIN_SEPARATION,
  engagedSectorsOf,
  layoutRadialSkillTree,
} from "./radial-layout";

/** 星の核の直径 (`SkillTree.tsx` の `h-8 w-8`)。これより近いと円が重なる。 */
const STAR_CORE = 32;
const MIN_LEN = 80;
const MAX_LEN = 135;
const MIN_DIST = 75;
const LINE_GAP = 40;
/** 盤面全体の回転・平行移動で生じる丸め誤差の許容幅 (px)。 */
const EPSILON = 1e-6;

/** 盤面の全組み合わせのうち、いちばん近い 2 星の距離。同じ id の複製どうしも測る。 */
function closestPair(layout: Pick<ReturnType<typeof layoutRadialSkillTree>, "nodes">): number {
  let min = Number.POSITIVE_INFINITY;
  for (let i = 0; i < layout.nodes.length; i++) {
    for (let j = i + 1; j < layout.nodes.length; j++) {
      const a = layout.nodes[i];
      const b = layout.nodes[j];
      if (!a || !b) continue;
      min = Math.min(min, Math.hypot(a.x - b.x, a.y - b.y));
    }
  }
  return min;
}

const node = (over: Partial<SkillMapStageNode> & { id: string }): SkillMapStageNode => ({
  state: "locked",
  visibility: "full",
  category: "プログラミング",
  ...over,
});

/** 中心 root → b → c の一本道 + 別カテゴリの x (root 直下)。 */
const tree = (): SkillMapStageNode[] => [
  node({ id: "root", title: "入口", category: "基礎", state: "cleared" }),
  node({ id: "b", title: "B", state: "unlocked", parent_id: "root" }),
  node({ id: "c", title: "C", state: "locked", parent_id: "b" }),
  node({ id: "x", title: "X", category: "資格対策", parent_id: "root" }),
];

const distanceFromCenter = (layout: ReturnType<typeof layoutRadialSkillTree>, id: string) => {
  const p = layout.nodes.find((n) => n.node.id === id);
  if (!p) throw new Error(`missing node: ${id}`);
  return Math.hypot(p.x - layout.centerX, p.y - layout.centerY);
};

describe("layoutRadialSkillTree", () => {
  it("同じ入力なら常に同じ座標 (乱数を使わない)", () => {
    expect(layoutRadialSkillTree(tree())).toEqual(layoutRadialSkillTree(tree()));
  });

  it("前提が 2 つあっても線は親の 1 本 (線が複数入り込まない)", () => {
    const layout = layoutRadialSkillTree([
      node({ id: "root", title: "入口", category: "基礎", state: "cleared" }),
      node({ id: "a", title: "A", state: "cleared", parent_id: "root" }),
      node({ id: "b", title: "B", state: "unlocked", parent_id: "root" }),
      // 解放条件は a と b の両方 (lock_reasons はサーバが名前で持つ)。線は b から。
      node({ id: "x", title: "X", state: "locked", parent_id: "b", lock_reasons: ["B"] }),
    ]);
    const into = layout.edges.filter((e) => e.toId === "x");
    expect(into.map((e) => e.fromId)).toEqual(["b"]);
    // 点灯は「親をクリア済み」。b は unlocked なので破線。
    expect(into[0]?.satisfied).toBe(false);
  });

  it("星の並び順が入れ替わっても同じ座標になる", () => {
    const shuffled = [...tree()].reverse();
    const byId = (layout: ReturnType<typeof layoutRadialSkillTree>) =>
      new Map(layout.nodes.map((n) => [n.node.id, `${n.x},${n.y}`]));
    expect(byId(layoutRadialSkillTree(shuffled))).toEqual(byId(layoutRadialSkillTree(tree())));
  });

  it("唯一の入口 (前提なしが 1 つ) は中心に置く", () => {
    const layout = layoutRadialSkillTree(tree());
    expect(distanceFromCenter(layout, "root")).toBe(0);
  });

  it("前提が深いほど中心から遠いリングに置く (線が外向きに走る)", () => {
    const layout = layoutRadialSkillTree(tree());
    expect(distanceFromCenter(layout, "root")).toBeLessThan(distanceFromCenter(layout, "b"));
    expect(distanceFromCenter(layout, "b")).toBeLessThan(distanceFromCenter(layout, "c"));
    const ring = new Map(layout.nodes.map((n) => [n.node.id, n.ring]));
    expect(ring.get("root")).toBe(0);
    expect(ring.get("b")).toBe(1);
    expect(ring.get("c")).toBe(2);
  });

  it("前提なしが複数あれば、中心の 1 点ではなく内側のリングに散らす", () => {
    const layout = layoutRadialSkillTree([
      node({ id: "a", title: "A" }),
      node({ id: "b", title: "B" }),
    ]);
    expect(distanceFromCenter(layout, "a")).toBeGreaterThan(0);
    expect(distanceFromCenter(layout, "b")).toBeGreaterThan(0);
  });

  it("カテゴリごとに扇を分け、見出しを持つ", () => {
    const layout = layoutRadialSkillTree(tree());
    const keys = layout.sectors.map((s) => s.key);
    expect(keys).toContain("プログラミング");
    expect(keys).toContain("資格対策");
    const sectorOf = new Map(layout.nodes.map((n) => [n.node.id, n.sector]));
    expect(sectorOf.get("b")).toBe("プログラミング");
    expect(sectorOf.get("x")).toBe("資格対策");
  });

  it("前提の線は「前提の星がクリア済みか」で実線 / 破線を分ける", () => {
    const layout = layoutRadialSkillTree(tree());
    const edge = (from: string, to: string) =>
      layout.edges.find((e) => e.fromId === from && e.toId === to);
    // root はクリア済み → 充足。b は未クリア → 未充足。
    expect(edge("root", "b")?.satisfied).toBe(true);
    expect(edge("b", "c")?.satisfied).toBe(false);
  });

  it("応答に無い前提 id には線を引かない", () => {
    const layout = layoutRadialSkillTree([node({ id: "a", parent_id: "missing" })]);
    expect(layout.edges).toEqual([]);
    expect(layout.nodes).toHaveLength(1);
  });

  it("どの線にも触れていない霧の星は最外リングの先へ送る", () => {
    const layout = layoutRadialSkillTree([
      ...tree(),
      // 霧の星には parent_id が来ない (サーバが落としている)。
      { id: "fog", state: "locked", visibility: "fog", theme: "テーマZ" },
    ]);
    expect(distanceFromCenter(layout, "fog")).toBeGreaterThan(distanceFromCenter(layout, "c"));
    // カテゴリを持たない霧の星はテーマ名で扇になる。
    expect(layout.sectors.map((s) => s.key)).toContain("テーマZ");
  });

  it("線だけの段 (幽霊ノード) も座標を持つ — 線の終点が要るので落とさない", () => {
    const layout = layoutRadialSkillTree([
      node({ id: "a", title: "A", state: "cleared" }),
      // サーバは幽霊ノードに名前を返さない。扇 (category) と親だけが来る。
      { id: "ghost", state: "locked", visibility: "edge", category: "基礎", parent_id: "a" },
    ]);
    expect(layout.nodes.map((n) => n.instanceId)).toContain("ghost");
    expect(layout.edges.some((e) => e.fromId === "a" && e.toId === "ghost")).toBe(true);
    // 手前の星より外側 (「その先へ続く」向きに線が伸びる)。
    expect(distanceFromCenter(layout, "ghost")).toBeGreaterThan(0);
  });

  it("API が線を張れる扇だけを挙げるので、親の無い複製が生えない", () => {
    // `GET /api/skill-map/mine` は、親が応答に載らない扇を `appearances` から落とす
    // (BE 側の親が霧より先なら、Git の複製は FE 扇だけ)。その形で盤面を組むと、
    // 複製は 1 つだけになり、バックエンド扇は開かない。
    const layout = layoutRadialSkillTree([
      node({ id: "it", title: "IT", state: "unlocked" }),
      node({ id: "html", title: "HTML", category: "フロントエンド", parent_id: "it" }),
      {
        id: "js",
        state: "locked",
        visibility: "fog",
        title: "JS",
        category: "フロントエンド",
        parent_id: "html",
      },
      {
        id: "git",
        state: "locked",
        visibility: "edge",
        category: "基礎",
        appearances: ["フロントエンド"],
        appearance_parent_ids: { フロントエンド: "js" },
      },
    ]);
    expect(layout.nodes.filter((n) => n.node.id === "git")).toHaveLength(1);
    expect(layout.sectors.map((s) => s.key)).not.toContain("バックエンド");
    expect(layout.edges.some((e) => e.fromId === "js" && e.toId === "git")).toBe(true);
  });

  it("どの線にも触れていない幽霊ノードも最外リングの先へ送る", () => {
    const layout = layoutRadialSkillTree([
      ...tree(),
      { id: "ghost", state: "locked", visibility: "edge", category: "テーマZ" },
    ]);
    expect(distanceFromCenter(layout, "ghost")).toBeGreaterThan(distanceFromCenter(layout, "c"));
  });

  it("見えている星の前提として参照された霧の星は、その線に従って置く", () => {
    const layout = layoutRadialSkillTree([
      node({ id: "a", title: "A", state: "cleared" }),
      { id: "fog", state: "locked", visibility: "fog", theme: "テーマZ" },
      node({ id: "b", title: "B", parent_id: "fog" }),
    ]);
    expect(distanceFromCenter(layout, "fog")).toBeLessThan(distanceFromCenter(layout, "b"));
    expect(layout.edges.some((e) => e.fromId === "fog" && e.toId === "b")).toBe(true);
  });

  it("前提が循環していても止まらず何かを描く", () => {
    const layout = layoutRadialSkillTree([
      node({ id: "a", parent_id: "b" }),
      node({ id: "b", parent_id: "a" }),
    ]);
    expect(layout.nodes).toHaveLength(2);
    expect(layout.width).toBeGreaterThan(0);
  });

  it("同じ深さに星が増えても重ならない (角度が足りなければ半径を広げる)", () => {
    // 入口 1 つ + 直下に 12 星。深さ 1 が混む。
    const many = [
      node({ id: "root", title: "入口", category: "基礎", state: "cleared" }),
      ...Array.from({ length: 12 }, (_, i) =>
        node({ id: `n${i}`, title: `N${i}`, parent_id: "root" }),
      ),
    ];
    const layout = layoutRadialSkillTree(many);
    expect(layout.nodes.filter((n) => n.ring === 1)).toHaveLength(12);
    // 直線距離 (弦長) で見る。星は円弧ではなく直線で重なる。
    expect(closestPair(layout)).toBeGreaterThanOrEqual(MIN_SEPARATION);
  });

  /**
   * 本番のカテゴリ分布。星数の少ない扇は角度も狭いので、「扇の中の星数だけ」で
   * 半径を決めると隣とぶつかる。回帰の見張り役。島 (資格 / AI) も混ぜて全体で見る。
   * ラベル札は密集する星座では重なりうるので、核 (32px) が重ならないことだけ見る。
   */
  it("本番のカテゴリ分布でも、どの 2 星も核より近づかない", () => {
    const of = (category: string, count: number, prefix: string) =>
      Array.from({ length: count }, (_, i) =>
        node({ id: `${prefix}${i}`, title: `${prefix}${i}`, category, parent_id: "root" }),
      );
    const layout = layoutRadialSkillTree([
      node({ id: "root", title: "ITのきほん", category: "基礎", state: "unlocked" }),
      // it-basics 直下 (本土): フロントエンド 1 (html-css) /
      // バックエンド 2 (sql / cli)。Git は appearances で両ルートへ複製する。
      // 島: AWS資格 1 / Salesforce案件 1 / Anthropic認定資格 1 / DevOps 1。
      ...of("基礎", 1, "base"),
      ...of("フロントエンド", 1, "fe"),
      ...of("バックエンド", 2, "be"),
      ...of("AWS資格", 1, "aws"),
      ...of("Salesforce案件", 1, "sf"),
      ...of("Anthropic認定資格", 1, "ai"),
      ...of("DevOps", 1, "ops"),
    ]);
    expect(closestPair(layout)).toBeGreaterThanOrEqual(STAR_CORE);
  });

  /**
   * 本番の前提グラフそのもの (`packages/content/stages/<slug>/stage.json`)。
   * 「外周ほど星がまばらになる」の回帰の見張り役: 同心円は半径が深さに比例して
   * 伸びるので、角度を扇の幅で割ると深い星ほど離れていく。星座のように、深さに
   * 関係なく「親のすぐ先」に置けているかを距離で見る。
   */
  const productionGraph = (): SkillMapStageNode[] => {
    const rows: [string, string, string[], string[]?][] = [
      ["it-basics", "基礎", []],
      ["html-css-basics", "フロントエンド", ["it-basics"]],
      ["javascript-basics", "フロントエンド", ["html-css-basics"]],
      ["modern-css-basics", "フロントエンド", ["html-css-basics"]],
      ["ui-components-basics", "フロントエンド", ["modern-css-basics"]],
      ["page-composition-basics", "フロントエンド", ["ui-components-basics"]],
      ["typescript-basics", "フロントエンド", ["javascript-basics"]],
      ["fetch-api-basics", "フロントエンド", ["typescript-basics"]],
      ["web-a11y-basics", "フロントエンド", ["fetch-api-basics"]],
      ["npm-build-basics", "フロントエンド", ["git-basics"]],
      ["react-basics", "フロントエンド", ["typescript-basics", "npm-build-basics"]],
      ["frontend-testing-basics", "フロントエンド", ["npm-build-basics"]],
      ["sql-basics", "バックエンド", ["it-basics"]],
      ["cli-basics", "バックエンド", ["sql-basics"]],
      ["db-design-basics", "バックエンド", ["sql-basics"]],
      ["docker-basics", "バックエンド", ["cli-basics"]],
      ["node-basics", "バックエンド", ["cli-basics"]],
      ["typescript-node-basics", "バックエンド", ["node-basics"]],
      ["rest-api-basics", "バックエンド", ["typescript-node-basics"]],
      ["auth-basics", "バックエンド", ["rest-api-basics"]],
      ["web-security-basics", "バックエンド", ["rest-api-basics"]],
      ["python-basics", "バックエンド", ["typescript-node-basics"]],
      ["python-testing-ci-basics", "バックエンド", ["python-basics"]],
      ["test-design-basics", "バックエンド", ["python-testing-ci-basics"]],
      [
        "git-basics",
        "基礎",
        ["javascript-basics", "node-basics"],
        ["フロントエンド", "バックエンド"],
      ],
      ["aws-clf-c02-basics", "AWS資格", ["it-basics"]],
      ["ai-fluency-basics", "Anthropic認定資格", ["it-basics"]],
      ["claude-chat-basics", "Anthropic認定資格", ["ai-fluency-basics"]],
      ["claude-cowork-basics", "Anthropic認定資格", ["claude-chat-basics"]],
      ["claude-code-basics", "Anthropic認定資格", ["claude-chat-basics", "ai-fluency-basics"]],
      ["claude-code-skills", "Anthropic認定資格", ["claude-code-basics"]],
      ["claude-code-team", "Anthropic認定資格", ["claude-code-basics", "claude-code-skills"]],
      ["devops-basics", "DevOps", ["python-basics"]],
      ["linux-ops-basics", "DevOps", ["devops-basics"]],
      ["networking-ops-basics", "DevOps", ["linux-ops-basics"]],
      ["cicd-basics", "DevOps", ["networking-ops-basics"]],
      ["kubernetes-basics", "DevOps", ["cicd-basics", "docker-basics"]],
      ["terraform-basics", "DevOps", ["devops-basics"]],
      ["observability-basics", "DevOps", ["cicd-basics"]],
    ];
    return rows.map(([id, category, parentIds, appearances]) =>
      node({
        id,
        title: id,
        category,
        ...(parentIds[0] !== undefined ? { parent_id: parentIds[0] } : {}),
        ...(appearances ? { appearances } : {}),
        ...(id === "git-basics"
          ? {
              appearance_parent_ids: {
                フロントエンド: "javascript-basics",
                バックエンド: "node-basics",
              },
            }
          : {}),
      }),
    );
  };

  describe("外周でもまばらにならない (星座のように詰める)", () => {
    it("本番の前提グラフで、どの星も前提の星から 1 歩ぶん以内にある", () => {
      const layout = layoutRadialSkillTree(productionGraph());
      const byInstance = new Map(layout.nodes.map((n) => [n.instanceId, n]));
      for (const edge of layout.edges) {
        const from = byInstance.get(edge.fromId);
        const to = byInstance.get(edge.toId);
        if (!from || !to) throw new Error(`missing ${edge.fromId} -> ${edge.toId}`);
        // 木の親 (同じ扇の直前の前提) からの線は 1 歩。合流の副線 (React ← TS) は
        // 木の外から来るので長くてよい。ここでは「主線の最短」ではなく「どの星も
        // 何かの前提から 1 歩以内」を見る。
        const hops = layout.edges
          .filter((e) => e.toId === to.instanceId)
          .map((e) => {
            const f = byInstance.get(e.fromId);
            return f ? Math.hypot(to.x - f.x, to.y - f.y) : Number.POSITIVE_INFINITY;
          });
        expect(Math.min(...hops), to.instanceId).toBeLessThanOrEqual(DEPTH_STEP * 1.6);
      }
    });

    it("本番の前提グラフで、どの 2 星も名前札より近づかない", () => {
      expect(closestPair(layoutRadialSkillTree(productionGraph()))).toBeGreaterThanOrEqual(
        MIN_SEPARATION,
      );
    });

    it("一本道の鎖は直線に並ばず折れる (星座のゆらぎ、乱数ではなく決定的)", () => {
      const chain = [
        node({ id: "root", title: "入口", category: "基礎", state: "cleared" }),
        ...Array.from({ length: 6 }, (_, i) =>
          node({ id: `s${i}`, title: `S${i}`, parent_id: i === 0 ? "root" : `s${i - 1}` }),
        ),
      ];
      const layout = layoutRadialSkillTree(chain);
      const angles = layout.nodes
        .filter((n) => n.node.id !== "root")
        .map((n) => Math.atan2(n.y - layout.centerY, n.x - layout.centerX));
      expect(new Set(angles.map((a) => a.toFixed(3))).size).toBeGreaterThan(1);
      expect(layoutRadialSkillTree(chain)).toEqual(layout);
    });

    it("扇の中で詰めても、扇の見出しは扇の先に付く", () => {
      const layout = layoutRadialSkillTree(productionGraph());
      const keys = layout.sectors.map((s) => s.key).sort();
      expect(keys).toEqual(["バックエンド", "フロントエンド"]);
      for (const sector of layout.sectors) {
        const outer = Math.max(
          ...layout.nodes
            .filter((n) => n.sector === sector.key)
            .map((n) => Math.hypot(n.x - layout.centerX, n.y - layout.centerY)),
        );
        const labelR = Math.hypot(sector.labelX - layout.centerX, sector.labelY - layout.centerY);
        expect(labelR).toBeGreaterThan(outer);
      }
    });
  });

  describe("島 (資格 / AI のカテゴリ)", () => {
    /** 本土 (root → fe) + AWS資格 1 星 + Salesforce案件 2 星の島。 */
    const withIslands = (): SkillMapStageNode[] => [
      node({ id: "root", title: "ITのきほん", category: "基礎", state: "cleared" }),
      node({ id: "fe", title: "HTML/CSS", category: "フロントエンド", parent_id: "root" }),
      node({ id: "aws", title: "AWS CLF", category: "AWS資格", parent_id: "root" }),
      node({
        id: "sf-basics",
        title: "Salesforce 基礎",
        category: "Salesforce案件",
        parent_id: "root",
      }),
      node({
        id: "sf-practice",
        title: "Salesforce 実践",
        category: "Salesforce案件",
        parent_id: "sf-basics",
      }),
    ];

    it("島は本土の扇に混ざらず、本土のどの星とも 100px 以上離れる", () => {
      const layout = layoutRadialSkillTree(withIslands());
      expect(layout.sectors.map((s) => s.key)).not.toContain("AWS資格");
      const posOf = (id: string) => {
        const p = layout.nodes.find((n) => n.node.id === id);
        if (!p) throw new Error(`missing node: ${id}`);
        return p;
      };
      for (const islandId of ["aws", "sf-basics", "sf-practice"]) {
        for (const mainId of ["root", "fe"]) {
          const island = posOf(islandId);
          const main = posOf(mainId);
          expect(Math.hypot(island.x - main.x, island.y - main.y)).toBeGreaterThanOrEqual(100);
        }
      }
    });

    it("本土と島を結ぶ線は引かない (島の中の前提線だけ残る)", () => {
      const layout = layoutRadialSkillTree(withIslands());
      const pairs = layout.edges.map((e) => `${e.fromId}->${e.toId}`);
      expect(pairs).not.toContain("root->aws");
      expect(pairs).not.toContain("root->sf-basics");
      expect(pairs).toContain("sf-basics->sf-practice");
      expect(pairs).toContain("root->fe");
    });

    it("島のタイトルと軌道半径を返す (キー順で決定的)", () => {
      const layout = layoutRadialSkillTree(withIslands());
      expect(layout.islands.map((i) => i.key)).toEqual(["AWS資格", "Salesforce案件"]);
      for (const island of layout.islands) {
        expect(island.radius).toBeGreaterThan(0);
        const stars = layout.nodes.filter((n) => n.sector === island.key);
        const topStarY = Math.min(...stars.map((n) => n.y));
        // タイトルは星団のいちばん上の星のすぐ上 (円の外ではない)。
        expect(island.labelY).toBeLessThan(topStarY);
        expect(island.labelY).toBeGreaterThan(topStarY - 50);
      }
    });

    it("島の根が中心にあり、子はそこから 80〜135px 離れる", () => {
      const layout = layoutRadialSkillTree(withIslands());
      const island = layout.islands.find((i) => i.key === "Salesforce案件");
      if (!island) throw new Error("島がない");
      const posOf = (id: string) => {
        const p = layout.nodes.find((n) => n.node.id === id);
        if (!p) throw new Error(`missing node: ${id}`);
        return p;
      };
      const dOf = (id: string) => Math.hypot(posOf(id).x - island.cx, posOf(id).y - island.cy);
      // 島の中心 = クラスタ原点 = 島の根。外接の真ん中へずらさない。
      expect(dOf("sf-basics")).toBe(0);
      expect(dOf("sf-practice")).toBeGreaterThan(dOf("sf-basics"));
      expect(dOf("sf-basics")).toBeLessThan(island.radius);
      expect(dOf("sf-practice")).toBeLessThan(island.radius);
      // 島の根 (前提が島の外にしか無い) から 1 歩先に、その前提を要求する星。
      const hop = Math.hypot(
        posOf("sf-practice").x - posOf("sf-basics").x,
        posOf("sf-practice").y - posOf("sf-basics").y,
      );
      expect(hop).toBeGreaterThanOrEqual(MIN_LEN - EPSILON);
      expect(hop).toBeLessThanOrEqual(MAX_LEN + EPSILON);
      // 島の星は扇キー = 島キーを持つ (ルート色の割り当てに使う)。
      expect(posOf("sf-basics").sector).toBe("Salesforce案件");
    });

    it("枝分かれする島も根が中心にあり、親から子へ 1 歩ずつつなぐ", () => {
      const layout = layoutRadialSkillTree([
        node({ id: "root", title: "ITのきほん", category: "基礎", state: "cleared" }),
        node({
          id: "ai",
          title: "AI駆動開発の考え方",
          category: "Anthropic認定資格",
          parent_id: "root",
        }),
        node({
          id: "chat",
          title: "Claude チャット入門",
          category: "Anthropic認定資格",
          parent_id: "ai",
        }),
        node({
          id: "cowork",
          title: "Cowork 入門",
          category: "Anthropic認定資格",
          parent_id: "chat",
        }),
        node({
          id: "code",
          title: "Claude Code 入門",
          category: "Anthropic認定資格",
          parent_id: "chat",
        }),
        node({
          id: "skills",
          title: "Skills とサブエージェント",
          category: "Anthropic認定資格",
          parent_id: "code",
        }),
      ]);
      const island = layout.islands.find((i) => i.key === "Anthropic認定資格");
      if (!island) throw new Error("島がない");
      const posOf = (id: string) => {
        const p = layout.nodes.find((n) => n.node.id === id);
        if (!p) throw new Error(`missing node: ${id}`);
        return p;
      };
      expect(posOf("ai")).toMatchObject({ x: island.cx, y: island.cy, ring: 0 });
      expect(layout.edges.map((e) => `${e.fromId}->${e.toId}`).sort()).toEqual([
        "ai->chat",
        "chat->code",
        "chat->cowork",
        "code->skills",
      ]);
      for (const edge of layout.edges) {
        const length = Math.hypot(edge.x2 - edge.x1, edge.y2 - edge.y1);
        expect(length).toBeGreaterThanOrEqual(MIN_LEN - EPSILON);
        expect(length).toBeLessThanOrEqual(MAX_LEN + EPSILON);
        expect(posOf(edge.toId).ring).toBe(posOf(edge.fromId).ring + 1);
      }
    });

    it("島どうしも重ならない (全組み合わせで核より離れる)", () => {
      const layout = layoutRadialSkillTree(withIslands());
      expect(closestPair(layout)).toBeGreaterThanOrEqual(STAR_CORE);
    });

    it("島しか無い入力でも描ける (本土が空)", () => {
      const layout = layoutRadialSkillTree([
        node({ id: "aws", title: "AWS CLF", category: "AWS資格" }),
      ]);
      expect(layout.nodes).toHaveLength(1);
      expect(layout.islands.map((i) => i.key)).toEqual(["AWS資格"]);
      expect(layout.width).toBeGreaterThan(0);
    });

    it("開発ラボG は本土の扇に混ざらず、親が dev-env-basics でも橋線を引かない", () => {
      const layout = layoutRadialSkillTree([
        node({
          id: "dev-env-basics",
          title: "STELLAの使い方",
          category: "基礎",
          state: "unlocked",
        }),
        node({
          id: "lab-g",
          title: "開発ラボG",
          category: "開発ラボG",
          parent_id: "dev-env-basics",
          state: "locked",
        }),
      ]);
      expect(layout.sectors.map((s) => s.key)).not.toContain("開発ラボG");
      expect(layout.islands.map((i) => i.key)).toEqual(["開発ラボG"]);
      const lab = layout.nodes.find((n) => n.node.id === "lab-g");
      const root = layout.nodes.find((n) => n.node.id === "dev-env-basics");
      if (!lab || !root) throw new Error("星がない");
      expect(lab.sector).toBe("開発ラボG");
      const rootD = Math.hypot(root.x - layout.centerX, root.y - layout.centerY);
      const labD = Math.hypot(lab.x - layout.centerX, lab.y - layout.centerY);
      expect(labD).toBeGreaterThan(rootD);
      const pairs = layout.edges.map((e) => `${e.fromId}->${e.toId}`);
      expect(pairs).not.toContain("dev-env-basics->lab-g");
    });
  });

  describe("appearances (同じステージを複数の扇に置く)", () => {
    const withGit = (): SkillMapStageNode[] => [
      node({ id: "root", title: "ITのきほん", category: "基礎", state: "cleared" }),
      node({
        id: "git",
        title: "Git",
        category: "基礎",
        appearances: ["フロントエンド", "バックエンド"],
        appearance_parent_ids: { フロントエンド: "root", バックエンド: "root" },
        parent_id: "root",
        state: "unlocked",
      }),
      node({
        id: "html",
        title: "HTML/CSS",
        category: "フロントエンド",
        parent_id: "root",
      }),
    ];

    it("Git は 1 ステージのまま、フロントエンドとバックエンドに 1 つずつ置く", () => {
      const layout = layoutRadialSkillTree(withGit());
      const gits = layout.nodes.filter((n) => n.node.id === "git");
      expect(gits).toHaveLength(2);
      expect(gits.map((g) => g.sector).sort()).toEqual(["バックエンド", "フロントエンド"]);
      // 基礎の扇に残るのは中心だけ (Git は複製先へ移る)。
      expect(layout.nodes.filter((n) => n.sector === "基礎").map((n) => n.node.id)).toEqual([
        "root",
      ]);
      // 入力の stages は増えない — 盤面の星が増えるだけ。
      expect(new Set(layout.nodes.map((n) => n.node.id)).size).toBe(3);
    });

    it("中心から各複製へ線を引く (同じ id でも座標が 2 本分ある)", () => {
      const layout = layoutRadialSkillTree(withGit());
      const toGit = layout.edges.filter(
        (e) => e.fromId === "root" && (e.toId === "git" || e.toId.startsWith("git::")),
      );
      expect(toGit).toHaveLength(2);
      const ends = toGit.map((e) => `${e.x2},${e.y2}`);
      expect(new Set(ends).size).toBe(2);
    });

    it("複製どうしも核より近づかない", () => {
      expect(closestPair(layoutRadialSkillTree(withGit()))).toBeGreaterThanOrEqual(STAR_CORE);
    });

    it("複製があっても入力の順を入れ替えても同じ座標", () => {
      const byInstance = (layout: ReturnType<typeof layoutRadialSkillTree>) =>
        new Map(layout.nodes.map((n) => [`${n.node.id}::${n.sector}`, `${n.x},${n.y}`]));
      expect(byInstance(layoutRadialSkillTree([...withGit()].reverse()))).toEqual(
        byInstance(layoutRadialSkillTree(withGit())),
      );
    });

    const withGitAfterBasics = (): SkillMapStageNode[] => [
      node({ id: "root", title: "ITのきほん", category: "基礎", state: "cleared" }),
      node({
        id: "html",
        title: "HTML/CSS",
        category: "フロントエンド",
        parent_id: "root",
        state: "cleared",
      }),
      node({
        id: "js",
        title: "JavaScript",
        category: "フロントエンド",
        parent_id: "html",
        state: "cleared",
      }),
      node({
        id: "cli",
        title: "コマンドライン",
        category: "バックエンド",
        parent_id: "root",
        state: "cleared",
      }),
      node({
        id: "node",
        title: "Node.js",
        category: "バックエンド",
        parent_id: "cli",
        state: "locked",
      }),
      node({
        id: "git",
        title: "Git",
        category: "基礎",
        appearances: ["フロントエンド", "バックエンド"],
        appearance_parent_ids: {
          フロントエンド: "js",
          バックエンド: "node",
        },
        state: "unlocked",
        lock_reasons: undefined,
      }),
    ];

    it("フロントの複製は JS から、バックの複製は Node から線を引く", () => {
      const layout = layoutRadialSkillTree(withGitAfterBasics());
      const feGit = layout.nodes.find((n) => n.node.id === "git" && n.sector === "フロントエンド");
      const beGit = layout.nodes.find((n) => n.node.id === "git" && n.sector === "バックエンド");
      expect(feGit).toBeDefined();
      expect(beGit).toBeDefined();
      const pairs = layout.edges.map((e) => `${e.fromId}->${e.toId}`);
      expect(pairs).toContain(`js->${feGit?.instanceId}`);
      expect(pairs).toContain(`node->${beGit?.instanceId}`);
      expect(pairs.filter((p) => p.startsWith("root->") && p.includes("git"))).toEqual([]);
      expect(pairs).not.toContain(`js->${beGit?.instanceId}`);
      expect(pairs).not.toContain(`node->${feGit?.instanceId}`);
      // 扇をまたいでも、中心から HTML/CSS へは線を引く (島への橋とは別)。
      expect(pairs).toContain("root->html");
      const root = layout.nodes.find((n) => n.node.id === "root");
      const html = layout.nodes.find((n) => n.node.id === "html");
      expect(root && html).toBeTruthy();
      if (root && html) {
        // 中心星 (半径 22) と HTML (半径 16) のあいだに、線として見える隙間を残す。
        expect(Math.hypot(html.x - root.x, html.y - root.y)).toBeGreaterThanOrEqual(22 + 16 + 40);
      }
    });

    it("ITのきほんから出る本土の線は HTML/CSS と SQL の 2 本", () => {
      const layout = layoutRadialSkillTree([
        node({ id: "root", title: "ITのきほん", category: "基礎" }),
        node({
          id: "html",
          title: "HTML/CSS",
          category: "フロントエンド",
          parent_id: "root",
        }),
        node({ id: "sql", title: "SQL", category: "バックエンド", parent_id: "root" }),
        node({
          id: "cli",
          title: "コマンドライン",
          category: "バックエンド",
          parent_id: "sql",
        }),
      ]);
      const fromRoot = layout.edges
        .filter((e) => e.fromId === "root")
        .map((e) => e.toId)
        .sort();
      expect(fromRoot).toEqual(["html", "sql"]);
      expect(layout.edges.some((e) => e.fromId === "sql" && e.toId === "cli")).toBe(true);
    });

    it("クリアしていない扇の複製は鍵のまま (実体は片方で開く)", () => {
      const layout = layoutRadialSkillTree(withGitAfterBasics());
      const feGit = layout.nodes.find((n) => n.node.id === "git" && n.sector === "フロントエンド");
      const beGit = layout.nodes.find((n) => n.node.id === "git" && n.sector === "バックエンド");
      expect(feGit?.node.state).toBe("unlocked");
      expect(beGit?.node.state).toBe("locked");
      expect(beGit?.node.lock_reasons).toEqual(["Node.js"]);
    });

    it("サーバが locked と言った複製は、扇ごとの親が欠けていても開かない", () => {
      const layout = layoutRadialSkillTree(
        withGitAfterBasics().map((n) =>
          n.id === "git"
            ? { ...n, state: "locked" as const, appearance_parent_ids: { フロントエンド: "js" } }
            : n,
        ),
      );
      const gits = layout.nodes.filter((n) => n.node.id === "git");
      expect(gits).toHaveLength(2);
      expect(gits.map((g) => g.node.state)).toEqual(["locked", "locked"]);
    });

    it("解放記録で開いた実体は、扇の親が 1 つも cleared でないので全複製が開いたまま", () => {
      const layout = layoutRadialSkillTree(
        withGitAfterBasics().map((n) => (n.id === "js" ? { ...n, state: "locked" as const } : n)),
      );
      const gits = layout.nodes.filter((n) => n.node.id === "git");
      expect(gits).toHaveLength(2);
      expect(gits.map((g) => g.node.state)).toEqual(["unlocked", "unlocked"]);
      expect(gits.map((g) => g.node.lock_reasons)).toEqual([undefined, undefined]);
    });
  });

  it("扇をまたいで隣り合う星も離す (扇の境界で詰まらない)", () => {
    // 1 星ずつの扇を並べると、扇の中に隣はいないが円周上では隣り合う。
    const layout = layoutRadialSkillTree([
      node({ id: "root", title: "入口", category: "基礎", state: "cleared" }),
      ...Array.from({ length: 8 }, (_, i) =>
        node({ id: `c${i}`, title: `C${i}`, category: `分野${i}`, parent_id: "root" }),
      ),
    ]);
    expect(closestPair(layout)).toBeGreaterThanOrEqual(STAR_CORE);
  });

  it("星の外接範囲 (bounds) を返す — パンの可動域に使う", () => {
    const layout = layoutRadialSkillTree(tree());
    const xs = layout.nodes.map((n) => n.x);
    const ys = layout.nodes.map((n) => n.y);
    expect(layout.bounds).toEqual({
      minX: Math.min(...xs),
      minY: Math.min(...ys),
      maxX: Math.max(...xs),
      maxY: Math.max(...ys),
    });
    // 盤面の矩形より内側 (四隅の空白は含まない)。
    expect(layout.bounds.minX).toBeGreaterThan(0);
    expect(layout.bounds.maxX).toBeLessThan(layout.width);
  });

  describe("星座の折れ線と、前提の星のそばの島", () => {
    /** 本番の現行の木 (18 ステージ + 島 13)。id・カテゴリ・線の親だけを写す。 */
    const currentCurriculum = (): SkillMapStageNode[] => {
      const rows: readonly (readonly [string, string, string?])[] = [
        ["dev-env-basics", "基礎"],
        ["html-css-basics", "フロントエンド", "dev-env-basics"],
        ["javascript-basics", "フロントエンド", "dev-env-basics"],
        ["javascript-data-basics", "フロントエンド", "javascript-basics"],
        ["dom-basics", "フロントエンド", "html-css-basics"],
        ["ui-components-basics", "フロントエンド", "dom-basics"],
        ["http-async-basics", "フロントエンド", "javascript-data-basics"],
        ["react-basics", "フロントエンド", "http-async-basics"],
        ["react-ui-basics", "フロントエンド", "react-basics"],
        ["ui-integration-basics", "フロントエンド", "react-ui-basics"],
        ["node-api-basics", "バックエンド", "http-async-basics"],
        ["sql-basics", "バックエンド", "node-api-basics"],
        ["auth-basics", "バックエンド", "node-api-basics"],
        ["nextjs-basics", "フルスタック", "react-basics"],
        ["design-quality-basics", "フルスタック", "nextjs-basics"],
        ["deploy-ops-basics", "フルスタック", "design-quality-basics"],
        ["code-reading-basics", "フルスタック", "deploy-ops-basics"],
        ["fullstack-capstone", "フルスタック", "code-reading-basics"],
        ["aws-clf-c02-basics", "AWS資格", "dev-env-basics"],
        ["claude-developer-foundations", "Anthropic認定資格", "dev-env-basics"],
        ["python-basics", "Python", "node-api-basics"],
        ["python-testing-ci-basics", "Python", "python-basics"],
        ["test-design-basics", "Python", "python-testing-ci-basics"],
        ["devops-basics", "DevOps", "python-basics"],
        ["networking-ops-basics", "DevOps", "devops-basics"],
        ["terraform-basics", "DevOps", "devops-basics"],
        ["kubernetes-basics", "DevOps", "networking-ops-basics"],
        ["salesforce-dev-basics", "Salesforce案件", "sql-basics"],
        ["devlab-ts-ch00", "開発ラボG", "dev-env-basics"],
        ["devlab-ts-ch01", "開発ラボG", "devlab-ts-ch00"],
      ];
      return rows.map(([id, category, parentId]) =>
        node({
          id,
          category,
          ...(parentId !== undefined ? { parent_id: parentId } : {}),
        }),
      );
    };

    const posOf = (layout: ReturnType<typeof layoutRadialSkillTree>, id: string) => {
      const placed = layout.nodes.find((n) => n.node.id === id);
      if (!placed) throw new Error(`missing node: ${id}`);
      return placed;
    };

    const mainlandOf = (layout: ReturnType<typeof layoutRadialSkillTree>) => {
      const islandKeys = new Set(layout.islands.map((island) => island.key));
      return layout.nodes.filter((n) => !islandKeys.has(n.sector));
    };

    const mainlandEdgesOf = (layout: ReturnType<typeof layoutRadialSkillTree>) => {
      const mainlandIds = new Set(mainlandOf(layout).map((n) => n.instanceId));
      return layout.edges.filter(
        (edge) => mainlandIds.has(edge.fromId) && mainlandIds.has(edge.toId),
      );
    };

    /** 端点を共有しない線分が途中で交わるか。 */
    const crosses = (
      a: { x1: number; y1: number; x2: number; y2: number },
      b: { x1: number; y1: number; x2: number; y2: number },
    ) => {
      const orient = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number) =>
        (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
      const o1 = orient(a.x1, a.y1, a.x2, a.y2, b.x1, b.y1);
      const o2 = orient(a.x1, a.y1, a.x2, a.y2, b.x2, b.y2);
      const o3 = orient(b.x1, b.y1, b.x2, b.y2, a.x1, a.y1);
      const o4 = orient(b.x1, b.y1, b.x2, b.y2, a.x2, a.y2);
      return o1 * o2 < 0 && o3 * o4 < 0;
    };

    const islandChain = (category: string, ids: readonly string[]): SkillMapStageNode[] => [
      node({ id: "dev-env-basics", category: "基礎" }),
      ...ids.map((id, i) => node({ id, category, parent_id: ids[i - 1] ?? "dev-env-basics" })),
    ];

    const devlabIds = [
      ...Array.from({ length: 10 }, (_, i) => `devlab-ts-ch0${i}`),
      "devlab-training",
    ];

    type Edge = ReturnType<typeof layoutRadialSkillTree>["edges"][number];

    const edgeLength = (edge: Edge) => Math.hypot(edge.x2 - edge.x1, edge.y2 - edge.y1);
    const edgeHeading = (edge: Edge) => Math.atan2(edge.y2 - edge.y1, edge.x2 - edge.x1);
    const turnBetween = (a: Edge, b: Edge) => {
      const angle = edgeHeading(b) - edgeHeading(a);
      return Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle)));
    };
    const distanceToEdge = (star: { x: number; y: number }, edge: Edge) => {
      const heading = edgeHeading(edge);
      const dx = star.x - edge.x1;
      const dy = star.y - edge.y1;
      const ux = Math.cos(heading);
      const uy = Math.sin(heading);
      const along = Math.max(0, Math.min(edgeLength(edge), dx * ux + dy * uy));
      return Math.hypot(dx - along * ux, dy - along * uy);
    };

    const chainEdgesOf = (
      layout: ReturnType<typeof layoutRadialSkillTree>,
      ids: readonly string[],
    ) =>
      ids.slice(1).map((id, i) => {
        const edge = layout.edges.find((edge) => edge.fromId === ids[i] && edge.toId === id);
        if (!edge) throw new Error(`missing ${ids[i]} -> ${id}`);
        return edge;
      });

    const aspectRatio = (stars: readonly { x: number; y: number }[]): number => {
      const meanX = stars.reduce((sum, star) => sum + star.x, 0) / stars.length;
      const meanY = stars.reduce((sum, star) => sum + star.y, 0) / stars.length;
      const xx = stars.reduce((sum, star) => sum + (star.x - meanX) ** 2, 0);
      const yy = stars.reduce((sum, star) => sum + (star.y - meanY) ** 2, 0);
      const xy = stars.reduce((sum, star) => sum + (star.x - meanX) * (star.y - meanY), 0);
      const angle = Math.atan2(2 * xy, xx - yy) / 2;
      const varianceAlong = (axis: number) =>
        stars.reduce(
          (sum, star) =>
            sum + ((star.x - meanX) * Math.cos(axis) + (star.y - meanY) * Math.sin(axis)) ** 2,
          0,
        );
      return Math.sqrt(varianceAlong(angle) / varianceAlong(angle + Math.PI / 2));
    };

    it("開発ラボG の 11 段は星と線の間隔を保って鉤にまとまる", () => {
      const nodes = islandChain("開発ラボG", devlabIds);
      const layout = layoutRadialSkillTree(nodes);
      const stars = layout.nodes.filter((star) => star.sector === "開発ラボG");
      expect(stars).toHaveLength(11);
      const root = posOf(layout, "devlab-ts-ch00");
      const island = layout.islands.find((island) => island.key === "開発ラボG");
      expect(island).toMatchObject({ cx: root.x, cy: root.y });
      expect(root.ring).toBe(0);
      expect(closestPair({ nodes: stars })).toBeGreaterThanOrEqual(MIN_DIST - EPSILON);
      expect(aspectRatio(stars)).toBeLessThanOrEqual(2.5);

      expect(layout.edges).toHaveLength(10);
      const chainEdges = chainEdgesOf(layout, devlabIds);
      const totalLength = chainEdges.reduce((sum, edge) => sum + edgeLength(edge), 0);
      const distanceFromRoot = (star: { x: number; y: number }) =>
        Math.hypot(star.x - root.x, star.y - root.y);
      expect(Math.max(...stars.map(distanceFromRoot))).toBeLessThanOrEqual(0.6 * totalLength);

      for (const [i, edge] of chainEdges.entries()) {
        for (const star of stars) {
          if (star.instanceId === edge.fromId || star.instanceId === edge.toId) continue;
          expect(
            distanceToEdge(star, edge),
            `${star.instanceId}: ${edge.fromId}->${edge.toId}`,
          ).toBeGreaterThanOrEqual(LINE_GAP - EPSILON);
        }
        for (const other of chainEdges.slice(i + 2)) {
          expect(
            crosses(edge, other),
            `${edge.fromId}->${edge.toId} × ${other.fromId}->${other.toId}`,
          ).toBe(false);
        }
      }
    });

    it("開発ラボG の線の長さは不揃いで、まっすぐに近い曲がり角は少ない", () => {
      const layout = layoutRadialSkillTree(islandChain("開発ラボG", devlabIds));
      const edges = chainEdgesOf(layout, devlabIds);
      const lengths = edges.map(edgeLength);
      expect(Math.max(...lengths) - Math.min(...lengths)).toBeGreaterThanOrEqual(20);
      const almostStraight = edges.filter((edge, i) => {
        const previous = edges[i - 1];
        return previous && turnBetween(previous, edge) < (10 * Math.PI) / 180;
      });
      expect(almostStraight.length).toBeLessThanOrEqual(2);
    });

    it("開発ラボG の鎖の末尾に星を足しても手前の並びは変わらない", () => {
      const normalized = (count: number) => {
        const ids = devlabIds.slice(0, count);
        const layout = layoutRadialSkillTree(islandChain("開発ラボG", ids));
        const root = posOf(layout, "devlab-ts-ch00");
        const first = posOf(layout, "devlab-ts-ch01");
        const heading = Math.atan2(first.y - root.y, first.x - root.x);
        const cos = Math.cos(heading);
        const sin = Math.sin(heading);
        return ids.map((id) => {
          const star = posOf(layout, id);
          const dx = star.x - root.x;
          const dy = star.y - root.y;
          return { x: dx * cos + dy * sin, y: dy * cos - dx * sin };
        });
      };
      const full = normalized(devlabIds.length);
      for (let count = 2; count <= devlabIds.length; count++) {
        for (const [i, star] of normalized(count).entries()) {
          const expected = full[i];
          if (!expected) throw new Error(`missing star ${i}`);
          expect(Math.hypot(star.x - expected.x, star.y - expected.y)).toBeLessThanOrEqual(0.01);
        }
      }
    });

    it.each([
      ["DevOps", ["devops-basics", "networking-ops-basics", "kubernetes-basics"]],
      ["Python", ["python-basics", "python-testing-ci-basics", "test-design-basics", "step-3"]],
      [
        "Anthropic認定資格",
        [
          "claude-developer-foundations",
          "claude-developer-practice",
          "claude-developer-mock-exam",
          "step-3",
        ],
      ],
    ] as const)("%s の短い鎖も線の長さか曲がり角が不揃い", (category, ids) => {
      const layout = layoutRadialSkillTree(islandChain(category, ids));
      const edges = chainEdgesOf(layout, ids);
      const lengths = edges.map(edgeLength);
      const turns = edges.slice(0, -1).map((edge, i) => {
        const next = edges[i + 1];
        if (!next) throw new Error(`missing edge ${i + 1}`);
        return turnBetween(edge, next);
      });
      const lengthSpread = Math.max(...lengths) - Math.min(...lengths);
      const turnSpread = Math.max(...turns) - Math.min(...turns);
      expect(lengthSpread > EPSILON || turnSpread > EPSILON).toBe(true);
    });

    it("開発ラボG の 11 段は同じ入力なら同じ座標になる", () => {
      const nodes = islandChain("開発ラボG", devlabIds);
      expect(layoutRadialSkillTree(nodes)).toEqual(layoutRadialSkillTree(nodes));
    });

    it("同じ入力でも、並べ替えても、同じ座標になる", () => {
      const nodes = currentCurriculum();
      const layout = layoutRadialSkillTree(nodes);
      expect(layoutRadialSkillTree(nodes)).toEqual(layout);
      expect(layoutRadialSkillTree([...nodes].reverse())).toEqual(layout);
    });

    it("本土の星座は根が中心にあり、ring 0 は 1 つ", () => {
      const layout = layoutRadialSkillTree(currentCurriculum());
      const roots = mainlandOf(layout).filter((n) => n.ring === 0);
      expect(roots.map((n) => n.node.id)).toEqual(["dev-env-basics"]);
      expect(roots[0]?.x).toBe(layout.centerX);
      expect(roots[0]?.y).toBe(layout.centerY);
    });

    it("本土の線は 80〜135px で交差せず、星は 75px 以上離れる", () => {
      const layout = layoutRadialSkillTree(currentCurriculum());
      const edges = mainlandEdgesOf(layout);
      expect(edges.length).toBeGreaterThan(0);
      for (const edge of edges) {
        const len = edgeLength(edge);
        expect(len).toBeGreaterThanOrEqual(MIN_LEN - EPSILON);
        expect(len).toBeLessThanOrEqual(MAX_LEN + EPSILON);
      }
      for (let i = 0; i < edges.length; i++) {
        for (let j = i + 1; j < edges.length; j++) {
          const a = edges[i];
          const b = edges[j];
          if (!a || !b) continue;
          const shares =
            a.fromId === b.fromId ||
            a.fromId === b.toId ||
            a.toId === b.fromId ||
            a.toId === b.toId;
          if (shares) continue;
          expect(crosses(a, b), `${a.fromId}->${a.toId} × ${b.fromId}->${b.toId}`).toBe(false);
        }
      }
      expect(closestPair({ nodes: mainlandOf(layout) })).toBeGreaterThanOrEqual(MIN_DIST - EPSILON);
    });

    it("本土の星座は線の長さと曲がり角が不揃い", () => {
      const edges = mainlandEdgesOf(layoutRadialSkillTree(currentCurriculum()));
      const lengths = edges.map(edgeLength);
      expect(Math.max(...lengths) - Math.min(...lengths)).toBeGreaterThanOrEqual(20);

      const incoming = new Map(edges.map((edge) => [edge.toId, edge]));
      const turns = edges.flatMap((edge) => {
        const parent = incoming.get(edge.fromId);
        return parent ? [turnBetween(parent, edge)] : [];
      });
      expect(Math.max(...turns) - Math.min(...turns)).toBeGreaterThan(EPSILON);
    });

    it("枝分かれする星座では星が端点を共有しない線から 40px 以上離れる", () => {
      const cases = [
        // 兄弟の線と星の間隔が 40px を下回っていた木。
        { index: 3571, grandchildCounts: [0, 0, 0] },
        ...Array.from({ length: 119 }, (_, index) => ({
          index,
          grandchildCounts: Array.from(
            { length: 2 + (index % 3) },
            (_, child) => (Math.floor(index / 3) + child) % 4,
          ),
        })),
      ];
      let checked = 0;
      for (const { index, grandchildCounts } of cases) {
        const root = node({ id: `root-${index}`, title: `入口 ${index}` });
        const stages = [root];
        for (const [child, grandchildCount] of grandchildCounts.entries()) {
          const branch = node({
            id: `branch-${index}-${child}`,
            title: `枝 ${child}`,
            parent_id: root.id,
          });
          stages.push(branch);
          for (let grandchild = 0; grandchild < grandchildCount; grandchild++) {
            stages.push(
              node({
                id: `leaf-${index}-${child}-${grandchild}`,
                title: `葉 ${grandchild}`,
                parent_id: branch.id,
              }),
            );
          }
        }
        const { nodes, edges } = layoutRadialSkillTree(stages);
        const lengths = edges.map(edgeLength);
        // 放射の長い線と、全線が同じ長さの枝の腕は除く。
        if (lengths.some((len) => len < MIN_LEN - EPSILON || len > MAX_LEN + EPSILON)) continue;
        if (lengths.every((len) => Math.abs(len - BRANCH_STEP) <= EPSILON)) continue;

        checked++;
        for (const star of nodes) {
          for (const edge of edges) {
            if (star.instanceId === edge.fromId || star.instanceId === edge.toId) continue;
            expect(
              distanceToEdge(star, edge),
              `木 ${index} (枝ごとの子の数: ${grandchildCounts.join(", ")}): ${star.instanceId} と ${edge.fromId}->${edge.toId}`,
            ).toBeGreaterThanOrEqual(LINE_GAP - EPSILON);
          }
        }
      }
      expect(checked).toBeGreaterThan(0);
    });

    it("霧が晴れても本土の星は根からの相対位置を保つ", () => {
      const nodes = currentCurriculum();
      const full = layoutRadialSkillTree(nodes);
      const stars = mainlandOf(full);
      const root = posOf(full, "dev-env-basics");
      for (let depth = 2; depth <= 6; depth++) {
        const visible = stars.filter((star) => star.ring <= depth);
        const ids = new Set(visible.map((star) => star.node.id));
        const partial = layoutRadialSkillTree(nodes.filter((stage) => ids.has(stage.id)));
        const partialRoot = posOf(partial, root.node.id);
        for (const star of visible) {
          const placed = posOf(partial, star.node.id);
          const dx = placed.x - partialRoot.x - (star.x - root.x);
          const dy = placed.y - partialRoot.y - (star.y - root.y);
          expect(Math.hypot(dx, dy), `深さ ${depth}: ${star.node.id}`).toBeLessThanOrEqual(0.01);
        }
      }
    });

    it("本土は兄弟の名前を入れ替えると枝の並びも入れ替わる", () => {
      const layout = (a: string, b: string) =>
        layoutRadialSkillTree([
          node({ id: "root" }),
          node({ id: "a", title: a, parent_id: "root" }),
          node({ id: "b", title: b, parent_id: "root" }),
          node({ id: "a2", parent_id: "a" }),
        ]);
      const original = layout("あ", "い");
      expect(posOf(original, "a").y).toBeLessThan(posOf(original, "b").y);
      const swapped = layout("い", "あ");
      expect(posOf(swapped, "b").y).toBeLessThan(posOf(swapped, "a").y);
    });

    it("本土の星座の外接矩形は幅 800px・高さ 1000px 以下", () => {
      const box = layoutRadialSkillTree(currentCurriculum()).mainlandBounds;
      expect(box).not.toBeNull();
      if (!box) return;
      expect(box.maxX - box.minX).toBeLessThanOrEqual(800);
      expect(box.maxY - box.minY).toBeLessThanOrEqual(1000);
    });

    it("Python は Node.js のそば、Salesforce案件は SQL のそばに置かれる", () => {
      const layout = layoutRadialSkillTree(currentCurriculum());
      const dist = (a: string, b: string) => {
        const pa = posOf(layout, a);
        const pb = posOf(layout, b);
        return Math.hypot(pa.x - pb.x, pa.y - pb.y);
      };
      expect(dist("python-basics", "node-api-basics")).toBeLessThan(
        dist("python-basics", "dev-env-basics"),
      );
      expect(dist("salesforce-dev-basics", "sql-basics")).toBeLessThan(
        dist("salesforce-dev-basics", "dev-env-basics"),
      );
    });

    it("島の星は本土から 100px 以上、別の島の星から 85px 以上離れる", () => {
      const layout = layoutRadialSkillTree(currentCurriculum());
      const islandKeys = new Set(layout.islands.map((island) => island.key));
      const mainland = mainlandOf(layout);
      const islandStars = layout.nodes.filter((n) => islandKeys.has(n.sector));
      for (const star of islandStars) {
        for (const main of mainland) {
          expect(Math.hypot(star.x - main.x, star.y - main.y)).toBeGreaterThanOrEqual(100);
        }
      }
      for (let i = 0; i < islandStars.length; i++) {
        for (let j = i + 1; j < islandStars.length; j++) {
          const a = islandStars[i];
          const b = islandStars[j];
          if (!a || !b || a.sector === b.sector) continue;
          expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(BRANCH_MIN_DIST);
        }
      }
    });

    it("島の錨は前提の星を指し、入口そのものが錨の島は付けない", () => {
      const byKey = new Map(
        layoutRadialSkillTree(currentCurriculum()).islands.map((island) => [island.key, island]),
      );
      expect(byKey.get("Python")?.anchorId).toBe("node-api-basics");
      expect(byKey.get("Salesforce案件")?.anchorId).toBe("sql-basics");
      expect(byKey.get("DevOps")?.anchorId).toBe("python-basics");
      expect(byKey.get("AWS資格")?.anchorId).toBeUndefined();
    });

    it("本土の親を持つ開発ラボG の 00 章は島の根になり、島内にだけ線を引く", () => {
      const layout = layoutRadialSkillTree(currentCurriculum());
      const entry = posOf(layout, "devlab-ts-ch00");
      const island = layout.islands.find((i) => i.key === "開発ラボG");
      expect(island).toBeDefined();
      expect(island?.anchorId).toBeUndefined();
      expect(entry.sector).toBe("開発ラボG");
      expect(entry.ring).toBe(0);
      expect(
        layout.edges
          .filter((edge) => edge.fromId === entry.instanceId || edge.toId === entry.instanceId)
          .map((edge) => [edge.fromId, edge.toId]),
      ).toEqual([["devlab-ts-ch00", "devlab-ts-ch01"]]);
    });

    describe("いまここに合わせた配置", () => {
      const mainland = () => [
        node({ id: "root", category: "基礎", state: "cleared" }),
        node({ id: "front", category: "フロントエンド", parent_id: "root" }),
        node({ id: "back", category: "バックエンド", parent_id: "root", state: "active" }),
        node({ id: "sql", category: "バックエンド", parent_id: "back", state: "unlocked" }),
      ];
      const lab = () => node({ id: "lab", category: "開発ラボG", state: "active" });
      const claude = () =>
        node({ id: "claude", category: "Anthropic認定資格", parent_id: "root", enrolled: true });
      const aws = () => node({ id: "aws", category: "AWS資格", parent_id: "root" });
      type Point = { x: number; y: number };
      const centroid = (points: readonly Point[]): Point => ({
        x: points.reduce((sum, p) => sum + p.x, 0) / points.length,
        y: points.reduce((sum, p) => sum + p.y, 0) / points.length,
      });
      const angleFrom = (from: Point, to: Point) =>
        (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
      const courseCenter = (layout: ReturnType<typeof layoutRadialSkillTree>, sector: string) =>
        centroid(layout.nodes.filter((n) => n.sector === sector && n.node.id !== "root"));

      it("島が無く、いまここが無ければ従来の配置と同じ", () => {
        for (const nodes of [mainland(), [...mainland(), node({ id: "another-root" })]]) {
          expect(layoutRadialSkillTree(nodes, { activeStageId: null, viewport: "wide" })).toEqual(
            layoutRadialSkillTree(nodes),
          );
        }
      });

      it("いまここの扇の重心と見出しを根から見て右へ向ける", () => {
        const layout = layoutRadialSkillTree(mainland(), {
          activeStageId: "back",
          viewport: "wide",
        });
        const root = posOf(layout, "root");
        expect({ x: layout.centerX, y: layout.centerY }).toEqual({ x: root.x, y: root.y });
        expect(Math.abs(angleFrom(root, courseCenter(layout, "バックエンド")))).toBeLessThan(10);
        const label = layout.sectors.find((sector) => sector.key === "バックエンド");
        if (!label) throw new Error("missing バックエンド label");
        expect(Math.abs(angleFrom(root, { x: label.labelX, y: label.labelY }))).toBeLessThan(10);
      });

      it("同じカテゴリに名前順で上下に分かれた枝があっても、いまここの枝を右へ向ける", () => {
        const branch = (id: string, title: string) => [
          node({ id, title, category: "フロントエンド", parent_id: "root" }),
          node({ id: `${id}2`, category: "フロントエンド", parent_id: id }),
          node({ id: `${id}3`, category: "フロントエンド", parent_id: `${id}2` }),
        ];
        const nodes = [
          node({ id: "root", category: "基礎" }),
          ...branch("a", "HTML/CSS"),
          ...branch("b", "ECMAScript"),
        ];

        const focused = (activeStageId: string) =>
          layoutRadialSkillTree(nodes, { activeStageId, viewport: "wide" });
        const branchCenter = (layout: ReturnType<typeof focused>, id: string) =>
          centroid([id, `${id}2`, `${id}3`].map((stageId) => posOf(layout, stageId)));
        const angleOfBranch = (layout: ReturnType<typeof focused>, id: string) =>
          angleFrom(posOf(layout, "root"), branchCenter(layout, id));

        const original = layoutRadialSkillTree(nodes);
        const root = posOf(original, "root");
        expect(branchCenter(original, "b").y).toBeLessThan(root.y);
        expect(branchCenter(original, "a").y).toBeGreaterThan(root.y);

        const onB = focused("b2");
        expect(Math.abs(angleOfBranch(onB, "b"))).toBeLessThan(10);
        expect(focused("b3")).toEqual(onB);
        expect(Math.abs(angleOfBranch(focused("a2"), "a"))).toBeLessThan(10);
      });

      it("複製の枝は扇ごとの親ではなくステージの parent_id で決める", () => {
        const nodes = [
          ...mainland(),
          node({
            id: "git",
            parent_id: "sql",
            appearances: ["フロントエンド", "バックエンド"],
            appearance_parent_ids: { フロントエンド: "front", バックエンド: "front" },
          }),
        ];
        const focused = (activeStageId: string) =>
          layoutRadialSkillTree(nodes, { activeStageId, viewport: "wide" });
        expect(focused("git")).toEqual(focused("sql"));
      });

      it.each(["missing", "back"])("親を根までたどれないときは扇を右へ向ける (%s)", (parentId) => {
        const nodes = [
          ...mainland().map((stage) =>
            stage.id === "back"
              ? {
                  ...stage,
                  parent_id: parentId,
                  appearances: ["バックエンド"],
                  appearance_parent_ids: { バックエンド: "root" },
                }
              : stage,
          ),
          node({ id: "other", category: "バックエンド", parent_id: "front" }),
        ];
        const layout = layoutRadialSkillTree(nodes, { activeStageId: "sql", viewport: "wide" });
        expect(angleFrom(posOf(layout, "root"), courseCenter(layout, "バックエンド"))).toBeCloseTo(
          0,
          8,
        );
      });

      it("根につながるいまここの島を右、本土を左へ向ける", () => {
        const layout = layoutRadialSkillTree(
          [
            ...mainland(),
            lab(),
            claude(),
            node({ id: "lab-next", category: "開発ラボG", parent_id: "lab" }),
          ],
          { activeStageId: "lab", viewport: "wide" },
        );
        const land = mainlandOf(layout);
        const center = centroid(land);
        expect(Math.abs(angleFrom(center, courseCenter(layout, "開発ラボG")))).toBeLessThan(15);
        const landAngle = angleFrom(
          posOf(layout, "root"),
          centroid(land.filter((n) => n.ring > 0)),
        );
        expect(Math.abs(Math.abs(landAngle) - 180)).toBeLessThan(10);
      });

      it("wide でまだの島を左半分の外側に置く", () => {
        const nodes = [...mainland(), aws()];
        const focus = { activeStageId: "back", viewport: "wide" } as const;
        const layout = layoutRadialSkillTree(nodes, focus);
        const center = centroid(mainlandOf(layout));
        const island = posOf(layout, "aws");
        expect(angleFrom(center, island)).toBeCloseTo(-125);
        const theta = (-125 * Math.PI) / 180;
        const projection = ({ x, y }: Point) =>
          (x - center.x) * Math.cos(theta) + (y - center.y) * Math.sin(theta);
        const coast = Math.max(...mainlandOf(layout).map(projection));
        expect(projection(island) - coast).toBeCloseTo(16 + 100 + 120);
      });

      it("表に収まらない島を使った角度のいちばん広い隙間に置く", () => {
        const categories = [
          "AWS資格",
          "Anthropic認定資格",
          "Salesforce案件",
          "開発ラボG",
          "Python",
        ];
        const nodes = [
          ...mainland(),
          ...categories.map((category) =>
            node({ id: category, category, parent_id: "root", enrolled: true }),
          ),
        ];
        const layout = layoutRadialSkillTree(nodes, { activeStageId: "back", viewport: "wide" });
        const center = centroid(mainlandOf(layout));
        const overflow = [...categories].sort((a, b) => a.localeCompare(b, "ja")).at(-1);
        if (!overflow) throw new Error("missing overflow island");
        expect(Math.abs(angleFrom(center, posOf(layout, overflow)))).toBeCloseTo(180);
      });

      it.each([null, "lab", "back"])(
        "compact で取り組み中の島が上下を避ける (%s)",
        (activeStageId: LayoutFocus["activeStageId"]) => {
          const layout = layoutRadialSkillTree([...mainland(), lab(), claude()], {
            activeStageId,
            viewport: "compact",
          });
          const center = centroid(mainlandOf(layout));
          for (const id of ["lab", "claude"]) {
            const angle = Math.abs(angleFrom(center, posOf(layout, id)));
            expect(angle < 60 || angle > 120).toBe(true);
          }
        },
      );

      it("取り組み中の集合が同じなら、星を一つクリアしても全座標が同じ", () => {
        const nodes = [
          ...mainland(),
          lab(),
          claude(),
          aws(),
          node({ id: "lab-next", category: "開発ラボG", parent_id: "lab", state: "unlocked" }),
        ];
        const progressed = nodes.map((n) =>
          n.id === "lab-next" ? { ...n, state: "cleared" as const } : n,
        );
        const focus = { activeStageId: "lab", viewport: "wide" } as const;
        const coordinates = (stages: SkillMapStageNode[]) => {
          const layout = layoutRadialSkillTree(stages, focus);
          return {
            ...layout,
            nodes: layout.nodes.map(({ instanceId, x, y }) => ({ instanceId, x, y })),
            edges: layout.edges.map(({ fromId, toId, x1, y1, x2, y2 }) => ({
              fromId,
              toId,
              x1,
              y1,
              x2,
              y2,
            })),
          };
        };
        expect(engagedSectorsOf(progressed)).toEqual(engagedSectorsOf(nodes));
        expect(coordinates(progressed)).toEqual(coordinates(nodes));
      });

      it.each(["python", "devops"])(
        "島の錨をたどって本土の途中の星を右へ向ける (%s)",
        (activeStageId: string) => {
          const nodes = [
            ...mainland(),
            node({ id: "python", category: "Python", parent_id: "back", state: "active" }),
            ...(activeStageId === "devops"
              ? [node({ id: "devops", category: "DevOps", parent_id: "python", state: "active" })]
              : []),
          ];
          const layout = layoutRadialSkillTree(nodes, { activeStageId, viewport: "wide" });
          const center = centroid(mainlandOf(layout));
          expect(angleFrom(center, posOf(layout, "back"))).toBeCloseTo(0);
          expect(Math.abs(angleFrom(center, posOf(layout, activeStageId)))).toBeLessThan(20);
          expect(layout.islands.find((island) => island.key === "Python")?.anchorId).toBe("back");
          expect(
            layout.edges.some((edge) => edge.toId === "python" || edge.toId === "devops"),
          ).toBe(false);
        },
      );

      it.each(["wide", "compact"] as const)(
        "星の距離と線の端点を保ち、交差しない (%s)",
        (viewport: LayoutFocus["viewport"]) => {
          const layout = layoutRadialSkillTree(currentCurriculum(), {
            activeStageId: "node-api-basics",
            viewport,
          });
          expect(closestPair(layout)).toBeGreaterThanOrEqual(STAR_CORE);
          for (const [index, edge] of layout.edges.entries()) {
            const from = posOf(layout, edge.fromId);
            const to = posOf(layout, edge.toId);
            expect([edge.x1, edge.y1, edge.x2, edge.y2]).toEqual([from.x, from.y, to.x, to.y]);
            for (const other of layout.edges.slice(index + 1)) {
              const shared = [edge.fromId, edge.toId].some(
                (id) => id === other.fromId || id === other.toId,
              );
              if (!shared) expect(crosses(edge, other)).toBe(false);
            }
          }
          const bounds = (points: readonly Point[]) => ({
            minX: Math.min(...points.map((p) => p.x)),
            minY: Math.min(...points.map((p) => p.y)),
            maxX: Math.max(...points.map((p) => p.x)),
            maxY: Math.max(...points.map((p) => p.y)),
          });
          expect(layout.bounds).toEqual(bounds(layout.nodes));
          expect(layout.mainlandBounds).toEqual(bounds(mainlandOf(layout)));
        },
      );

      it("本土の根だけは数えず、受講登録や取り組みのあるコースを数える", () => {
        const root = node({ id: "root", category: "基礎", state: "cleared" });
        expect(engagedSectorsOf([root])).toEqual(new Set());
        expect(
          engagedSectorsOf([
            root,
            claude(),
            lab(),
            aws(),
            node({ id: "front", category: "フロントエンド", parent_id: "root", state: "cleared" }),
            node({
              id: "back",
              category: undefined,
              theme: "バックエンド",
              parent_id: "root",
              enrolled: true,
            }),
            node({
              id: "missing-parent",
              category: "フルスタック",
              parent_id: "missing",
              state: "cleared",
            }),
          ]),
        ).toEqual(new Set(["Anthropic認定資格", "開発ラボG", "フロントエンド", "バックエンド"]));
      });
    });
  });

  it("星が 1 つも無ければ空のレイアウト", () => {
    expect(layoutRadialSkillTree([])).toEqual({
      nodes: [],
      edges: [],
      sectors: [],
      islands: [],
      bounds: { minX: 0, minY: 0, maxX: 0, maxY: 0 },
      mainlandBounds: null,
      width: 0,
      height: 0,
      centerX: 0,
      centerY: 0,
    });
  });
});
