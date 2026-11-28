import { MEMO_MESSAGE_MAX, type MentorMemoView } from "@stella/shared/mentoring/weekly-memo";
import { useId, useState } from "react";
import { toast } from "sonner";
import { Notice } from "@/components/common/Notice";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiFetch } from "@/lib/api-client";
import { Send } from "@/lib/icons";

export function MemoMessage({
  memo,
  label,
  open,
  onOpenChange,
  onSent,
  onSendingChange,
  disabled,
}: {
  memo: MentorMemoView | null;
  label: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSent: (memo: MentorMemoView) => void;
  onSendingChange?: (saving: boolean) => void;
  disabled?: boolean;
}) {
  const id = useId();
  const [message, setMessage] = useState(memo?.messageDraft ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const unavailable = !memo
    ? "週次の育成メモがまだありません"
    : memo.state !== "ready"
      ? "送信できる育成メモがありません"
      : undefined;

  const send = async () => {
    if (!memo || unavailable || disabled || saving || !message.trim()) return;
    setSaving(true);
    onSendingChange?.(true);
    setError(null);
    try {
      const result = await apiFetch<{ memo: MentorMemoView }>(
        `/api/mentor-memos/${encodeURIComponent(memo.id)}/actions`,
        { method: "POST", body: { kind: "message", message } },
      );
      onSent(result.memo);
      onOpenChange(false);
      toast.success("一言を送りました");
    } catch (err) {
      setError(err instanceof Error ? err.message : "一言を送れませんでした");
    } finally {
      setSaving(false);
      onSendingChange?.(false);
    }
  };

  return (
    <>
      <span title={unavailable} className="inline-flex">
        <Button
          size="sm"
          variant={open ? "primary" : "default"}
          onClick={() => onOpenChange(!open)}
          disabled={Boolean(unavailable) || disabled || saving}
          aria-expanded={open}
          aria-controls={open ? `${id}-form` : undefined}
        >
          {label}
        </Button>
      </span>
      {open && !unavailable && (
        <form
          id={`${id}-form`}
          className="order-last w-full space-y-2"
          onSubmit={(event) => {
            event.preventDefault();
            void send();
          }}
        >
          <Label htmlFor={id}>受講者への一言</Label>
          <Textarea
            id={id}
            value={message}
            maxLength={MEMO_MESSAGE_MAX}
            onChange={(event) => setMessage(event.target.value)}
          />
          <p className="text-xs text-ink-3">
            {memo?.messageDraft ? "AI の案です。自分の言葉に直してから送ってください。" : ""}
            受講者には通知として届きます。
          </p>
          {error && <Notice role="alert">{error}</Notice>}
          <Button
            type="submit"
            size="sm"
            variant="primary"
            disabled={disabled || saving || !message.trim()}
          >
            <Send size={12} />
            {saving ? "送っています…" : "送る"}
          </Button>
        </form>
      )}
    </>
  );
}
