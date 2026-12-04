import { VideoPlayer } from "@/components/video/VideoPlayer";
import { type Tutorial, tutorialById, useTutorials } from "@/lib/tutorials";

export function TutorialPlayer({ tutorial }: { tutorial: Tutorial }) {
  return (
    <div className="my-3 min-w-0 space-y-2">
      <div className="overflow-hidden rounded-lg">
        <VideoPlayer
          src={tutorial.video}
          poster={tutorial.poster}
          // 使い方動画は字幕を映像に焼き込んでいるため、VTT を重ねると二重になる
          label={tutorial.title}
        />
      </div>
      {tutorial.narration === false && (
        <p className="text-xs text-ink-3">音声なし (字幕で説明します)</p>
      )}
    </div>
  );
}

export function TutorialEmbed({ id }: { id: string }) {
  const list = useTutorials();
  const tutorial = tutorialById(id, list);
  return tutorial ? (
    <TutorialPlayer key={tutorial.id} tutorial={tutorial} />
  ) : (
    <p className="my-3 text-sm text-ink-3">動画は準備中です</p>
  );
}
