import type { ReadingQuestion } from "@stella/shared/reading/question";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { parsePastedQuestions } from "@/lib/article-editor";

export function ArticlePasteDialog({
  open,
  existing,
  onClose,
  onAdd,
}: {
  open: boolean;
  existing: readonly Pick<ReadingQuestion, "id">[];
  onClose: () => void;
  onAdd: (questions: ReadingQuestion[]) => void;
}) {
  const [text, setText] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  function close() {
    setText("");
    setErrors([]);
    onClose();
  }

  function add() {
    const result = parsePastedQuestions(text, existing);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    onAdd(result.questions);
    close();
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && close()}>
      <DialogContent className="max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>問題を貼り付ける</DialogTitle>
          <DialogDescription>
            Claude のスキルで作った問題の案を貼れます。貼ったあと、1
            問ずつ本文と照らして直してください。
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 px-6 text-sm">
          <Textarea
            aria-label="問題の JSON"
            className="min-h-48 font-mono"
            value={text}
            placeholder='{"questions": [...]}'
            onChange={(event) => {
              setText(event.target.value);
              setErrors([]);
            }}
          />
          {errors.length > 0 && (
            <ul role="alert" className="list-disc space-y-1 break-words pl-5 text-danger">
              {errors.slice(0, 20).map((error) => (
                <li key={error}>{error}</li>
              ))}
              {errors.length > 20 && <li>ほか {errors.length - 20} 件の誤りがあります</li>}
            </ul>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={close}>
            閉じる
          </Button>
          <Button variant="primary" disabled={!text.trim()} onClick={add}>
            問題を足す
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
