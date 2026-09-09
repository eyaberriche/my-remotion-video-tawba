import { staticFile } from "remotion";

/** Builds a public media path from a project's JSON file and media folders. */
export const projectMedia = (
  project: string,
  folder: "images" | "videos",
  fileName: string,
) => staticFile(`${project}/${folder}/${fileName}`);
