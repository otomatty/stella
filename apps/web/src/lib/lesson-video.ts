import type { LessonType as CmsLessonType } from "@stella/shared/cms/types";
import type { Lesson } from "@/data/types";

export function isVideoLesson(lesson: { type: CmsLessonType; videoPath?: string | null }): boolean {
  return (lesson.type === "video" || lesson.type === "slides") && Boolean(lesson.videoPath);
}

export function displayLessonType(lesson: Pick<Lesson, "type" | "videoPath">): Lesson["type"] {
  return isVideoLesson(lesson) ? "video" : lesson.type;
}

export function nextLessonMeta(typeLabel: string, duration: string | undefined): string {
  return duration ? `${typeLabel} · ${duration}` : typeLabel;
}
