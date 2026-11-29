import { join } from "node:path";
import { expect, it } from "vitest";
import { collectSceneTopics, planSceneTopic } from "./build-scene-video.js";
import { collectNarrationTopics, contentRoot } from "./lib/narration-topics.js";

it("見本は直接指定した場合だけ描画でき、配信の列挙には入らない", () => {
  const topicDir = join(contentRoot, "templates/video-motion");
  expect(collectNarrationTopics([topicDir])).toEqual([]);
  expect(collectSceneTopics([]).some((topic) => topic.topicDir === topicDir)).toBe(false);
  for (const selector of [topicDir, "templates/video-motion"]) {
    const topics = collectSceneTopics([selector, selector]);
    expect(topics).toHaveLength(1);
    expect(topics[0]).toMatchObject({
      topicDir,
      id: "video-motion-sample",
      title: "文に合わせて動かす",
    });
    expect(() => planSceneTopic(topics[0], "fake")).not.toThrow();
  }
});
