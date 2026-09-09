import { parseMedia } from "@remotion/media-parser";
import { nodeReader } from "@remotion/media-parser/node";

const files = [
  "public/script/script.mp4",
  "public/me/45b49a2a-46a7-4d0a-8a13-44452c447242.mp4",
  "public/oldvid/hotels.mp4",
];

for (const f of files) {
  const result = await parseMedia({
    src: f,
    reader: nodeReader,
    fields: {
      durationInSeconds: true,
      dimensions: true,
      fps: true,
      videoCodec: true,
      audioCodec: true,
      rotation: true,
    },
  });
  console.log(f, JSON.stringify(result));
}
