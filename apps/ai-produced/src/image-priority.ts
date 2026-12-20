import type { ImagePriority } from "@r_masseater/plover/ui";

/** @hime5 ai-produced.image-priority.lead-index */
const LEAD_INDEX = 0;

/** @stability experimental */
export const imagePriority = (index: number): ImagePriority => {
  if (index === LEAD_INDEX) {
    return "high";
  }
  return "lazy";
};
