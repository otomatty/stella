import { colors } from "./kit";

/** 同じ名前は同じ色: 開発 = 青、検証 = 紫、本番 = 琥珀。 */
export const workspaces = [
  { name: "開発", color: colors.blue },
  { name: "検証", color: colors.violet },
  { name: "本番", color: colors.amber },
] as const;
