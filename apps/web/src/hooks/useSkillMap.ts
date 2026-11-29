/**
 * スキルマップ / スキルプロフィールの取得 Hook (Phase 2)。
 *
 * バックエンド未設定 (デモ) / 未ログイン時は no-op で null のまま返す — ダミーの道を
 * 描くと「進んだのに星が点かない」ように見えるため、何も出さない方を選ぶ。
 */

import { useCallback, useEffect, useRef, useState } from "react";

import { getSession } from "@/lib/auth-client";
import { isBackendConfigured } from "@/lib/backend";
import { subscribeDevMode } from "@/lib/dev-mode";
import {
  getSkillMap,
  getSkillProfile,
  putActiveStage,
  startStage as startStageRequest,
  type SkillMapMine,
  type SkillProfileMine,
} from "@/lib/skill-map-api";
import { optimisticActiveStage } from "@/lib/skill-map-optimistic";

// レッスンへ移ってホームを開き直しても、同じ受講者の保存を押した順に送る。
const focusSaves = new Map<string, Promise<void>>();

interface PendingFocus {
  userId: string;
  stageId: string | null;
}

export interface UseSkillMapResult {
  map: SkillMapMine | null;
  profile: SkillProfileMine | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  /** いま進める星を切り替える (`null` で解除)。成功したらマップを引き直す。 */
  setActiveStage: (stageId: string | null) => Promise<void>;
  /**
   * 星を **自分で始めて**、そのまま「いま進める星」にする (Phase 3b)。
   *
   * 受講登録が必要なら作ってからフォーカスを保存する。`PUT /api/skill-map/active-stage`
   * は受講登録を要求するため、逆の順序では 400 になる。
   * `onEnrolled` は受講登録が確認できた時点で呼び、戻り値はフォーカスの保存と地図の再取得まで待つ。
   */
  startStage: (stageId: string, onEnrolled?: () => void) => Promise<void>;
}

function messageOf(err: unknown): string {
  return err instanceof Error ? err.message : "取得に失敗しました";
}

export interface UseSkillMapOptions {
  /**
   * スキルプロフィール (XP / レベル / ストリーク) も取るか。既定は取る。
   *
   * HUD を描かない画面 (ステージ一覧は現在地とキューしか使わない) では `false` に
   * する。描かない数字のために毎回 2 本目のリクエストを投げないため。
   */
  withProfile?: boolean;
}

export function useSkillMap(
  userId: string | null,
  enabled = true,
  { withProfile = true }: UseSkillMapOptions = {},
): UseSkillMapResult {
  const [serverMap, setServerMap] = useState<SkillMapMine | null>(null);
  const [pendingFocus, setPendingFocus] = useState<PendingFocus | null>(null);
  const [profile, setProfile] = useState<SkillProfileMine | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef(0);

  const refetch = useCallback(async () => {
    const reqId = ++requestIdRef.current;
    if (!enabled || !userId || !isBackendConfigured()) {
      setServerMap(null);
      setProfile(null);
      setError(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      if (getSession()?.user.id !== userId) return;
      // 道と HUD は同時に描くので 2 本まとめて待つ (片方だけ先に出すと数字が踊る)。
      const [nextMap, nextProfile] = await Promise.all([
        getSkillMap(),
        withProfile ? getSkillProfile() : Promise.resolve(null),
      ]);
      if (reqId !== requestIdRef.current) return;
      setServerMap(nextMap);
      setProfile(nextProfile);
    } catch (err) {
      if (reqId !== requestIdRef.current) return;
      setError(messageOf(err));
    } finally {
      if (reqId === requestIdRef.current) setLoading(false);
    }
  }, [enabled, userId, withProfile]);

  useEffect(() => {
    // 直前の画面で保存が始まっていたら、その結果を初回の地図に反映する。
    const pendingSave = userId ? focusSaves.get(userId) : undefined;
    let cancelled = false;
    if (pendingSave) {
      void pendingSave.then(() => {
        if (!cancelled) void refetch();
      });
    } else {
      void refetch();
    }
    return () => {
      cancelled = true;
      requestIdRef.current++;
    };
  }, [refetch, userId]);

  // FAB で開発者モードを切り替えるとヘッダが変わるので、道を取り直す。
  useEffect(() => subscribeDevMode(() => void refetch()), [refetch]);

  /**
   * 表示は `pendingFocus` を `serverMap` に重ねる。失敗時は重ねを外せば、その間に届いた地図に戻る。
   * `focusSaves` で保存を直列にし、連続して押しても最後に押した星がサーバでも現在地になるようにする。
   * 待機中や通信中にログインが切り替わっても、別の受講者に前の操作や結果を反映しないようセッションを確かめる。
   */
  const saveFocus = useCallback(
    async (stageId: string | null, enrollment?: { needed: boolean; onReady?: () => void }) => {
      if (!userId) throw new Error("ログインが必要です");
      const selection = { userId, stageId };
      setPendingFocus(selection);

      const previousSave = focusSaves.get(userId) ?? Promise.resolve();
      const checkSession = () => {
        if (getSession()?.user.id !== userId) throw new Error("ログインが切り替わりました");
      };
      const save = previousSave.then(async () => {
        checkSession();
        if (stageId !== null && enrollment?.needed) {
          await startStageRequest(stageId);
          checkSession();
        }
        enrollment?.onReady?.();
        await putActiveStage(stageId);
        if (getSession()?.user.id !== userId) return;
        // 保存前に始まった取得を無効にする。再取得に失敗しても保存済みの現在地は表示する。
        requestIdRef.current++;
        setServerMap((current) => optimisticActiveStage(current, stageId));
      });
      const settled = save.catch(() => undefined);
      focusSaves.set(userId, settled);
      try {
        await save;
      } finally {
        if (focusSaves.get(userId) === settled) focusSaves.delete(userId);
        // 最新の操作だけ表示を解除する。途中で届いた地図はそのまま使える。
        setPendingFocus((current) => (current === selection ? null : current));
      }
      await refetch();
    },
    [refetch, userId],
  );

  const setActiveStage = useCallback((stageId: string | null) => saveFocus(stageId), [saveFocus]);

  const startStage = useCallback(
    (stageId: string, onEnrolled?: () => void) =>
      saveFocus(stageId, {
        needed: !serverMap?.stages.some((node) => node.id === stageId && node.enrolled === true),
        onReady: onEnrolled,
      }),
    [saveFocus, serverMap],
  );

  const map =
    pendingFocus && pendingFocus.userId === userId
      ? optimisticActiveStage(serverMap, pendingFocus.stageId)
      : serverMap;

  return { map, profile, loading, error, refetch, setActiveStage, startStage };
}
