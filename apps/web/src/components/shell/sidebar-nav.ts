/**
 * サイドバーのナビ定義。 ロールごとの並びと、 権限による出し分けだけを持つ。
 *
 * 見た目 (`AppSidebar`) と分けているのは、 「どのロールに何を見せるか」だけを
 * 読みたい / 変えたい場面が多いため。 バッジ件数はここに持たず、
 * AppShell が実データ (counts) を渡す。
 */

import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";
import {
  Award,
  BarChart,
  Book,
  ClipboardList,
  Compass,
  Coins,
  Edit,
  FileText,
  GraduationCap,
  Play,
  Shield,
  TrendingUp,
  Users,
} from "@/lib/icons";
import type { Role } from "@/data/types";

type LucideIcon = ComponentType<LucideProps>;

export type NavId =
  | "dash"
  | "stages"
  | "lesson"
  | "training"
  | "books"
  | "articles"
  | "admin-articles"
  | "exchange"
  | "cert"
  | "review-queue"
  | "gradebook"
  | "integrations"
  | "users"
  | "groups"
  | "learner-groups"
  | "enrollments"
  | "report"
  | "audit"
  | "settings"
  | "__logout";

export interface NavItem {
  id: NavId;
  label: string;
  icon: LucideIcon;
}

const NAV: Record<Role, NavItem[]> = {
  // 受講者のホームはスキルツリー (「次にやること」付き)。ステージ一覧と別ページの
  // スキルツリーはホームへ集約したので、先頭の 1 つで学習の入口が決まる。
  learner: [
    { id: "dash", label: "ステージ一覧", icon: Compass },
    { id: "lesson", label: "現在の教材", icon: Play },
    { id: "training", label: "特訓", icon: TrendingUp },
    { id: "books", label: "本", icon: Book },
    { id: "articles", label: "記事", icon: FileText },
    { id: "learner-groups", label: "グループ", icon: Users },
    { id: "exchange", label: "ポイント交換", icon: Coins },
    { id: "cert", label: "修了証", icon: Award },
  ],
  admin: [
    { id: "dash", label: "ダッシュボード", icon: BarChart },
    { id: "stages", label: "ステージ管理", icon: Book },
    // 人に回した提出・AI が合格にした提出の確認・見直しの数字 (#34)。
    { id: "review-queue", label: "レビュー", icon: Edit },
    { id: "admin-articles", label: "記事", icon: FileText },
    { id: "enrollments", label: "受講状況", icon: ClipboardList },
    { id: "gradebook", label: "成績台帳", icon: GraduationCap },
    { id: "users", label: "ユーザー", icon: Users },
    { id: "groups", label: "グループ", icon: Users },
    { id: "report", label: "レポート", icon: FileText },
    { id: "audit", label: "監査ログ", icon: Shield },
    { id: "integrations", label: "外部連携", icon: Shield },
  ],
};

/** 表示するナビ項目。 */
export function navForRole(
  role: Role,
  hasLearnerGroups = false,
  hasStageOffers = false,
  hasTraining = false,
  hasBooks = false,
): NavItem[] {
  return NAV[role].filter(
    (item) =>
      (item.id !== "learner-groups" || hasLearnerGroups) &&
      (item.id !== "exchange" || hasStageOffers) &&
      (item.id !== "training" || hasTraining) &&
      (item.id !== "books" || hasBooks),
  );
}
