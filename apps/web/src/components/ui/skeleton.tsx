import type * as React from "react";
import { cn } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />;
}

/** 全画面遷移 (セッション復元・OAuth コールバック) 用のページ全体スケルトン。 */
export function PageSkeleton({ label = "読み込み中" }: { label?: string }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      aria-label={label}
      className="min-h-screen bg-background"
    >
      <div className="flex h-14 items-center gap-3 border-b border-border bg-card px-5">
        <Skeleton className="size-6 rounded-full" />
        <Skeleton className="h-4 w-32" />
      </div>
      <div className="mx-auto max-w-4xl space-y-4 p-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    </div>
  );
}

/** リスト・テーブル・フォーム向けの汎用スケルトン行。 */
export function SkeletonRows({ rows = 4, className }: { rows?: number; className?: string }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      aria-label="読み込み中"
      className={cn("space-y-4", className)}
    >
      {Array.from({ length: rows }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: プレースホルダ行は位置が同一性
        <div key={i} className="space-y-1.5">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      ))}
    </div>
  );
}

const TABLE_SKELETON_ROW_KEYS = [
  "row-1",
  "row-2",
  "row-3",
  "row-4",
  "row-5",
  "row-6",
  "row-7",
  "row-8",
];
const TABLE_SKELETON_WIDTHS = ["w-32", "w-20", "w-8", "w-8", "w-16"];

/** 読み込み中も列見出しを表示する表。 */
export function TableSkeleton({
  headings,
  rows = 3,
  alignRight = [],
  label = "読み込み中",
  cellContentClassName,
}: {
  headings: readonly string[];
  rows?: number;
  alignRight?: readonly number[];
  label?: string;
  cellContentClassName?: string;
}) {
  const rowKeys = TABLE_SKELETON_ROW_KEYS.slice(0, Math.max(0, rows));

  return (
    <div role="status" aria-busy="true" aria-live="polite" aria-label={label}>
      <Table>
        <TableHeader>
          <TableRow>
            {headings.map((heading, column) => (
              <TableHead
                key={heading}
                className={alignRight.includes(column) ? "text-right" : undefined}
              >
                {heading}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody aria-hidden="true">
          {rowKeys.map((rowKey) => (
            <TableRow key={rowKey}>
              {headings.map((heading, column) => {
                const right = alignRight.includes(column);
                return (
                  <TableCell key={heading} className={right ? "text-right" : undefined}>
                    <div
                      className={cn(
                        "flex h-5 items-center",
                        right && "justify-end",
                        cellContentClassName,
                      )}
                    >
                      <Skeleton
                        className={cn(
                          "h-3.5",
                          right ? "w-8" : (TABLE_SKELETON_WIDTHS[column] ?? "w-16"),
                        )}
                      />
                    </div>
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
