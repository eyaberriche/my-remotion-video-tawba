import { parseMedia } from "@remotion/media-parser";
import { nodeReader } from "@remotion/media-parser/node";

const result = await parseMedia({
  src: "public/script/script.mp4",
  reader: nodeReader,
  fields: {
    durationInSeconds: true,
    dimensions: true,
    fps: true,
    videoCodec: true,
    audioCodec: true,
    rotation: true,
    tracks: true,
  },
});
console.log(JSON.stringify(result, null, 2));
