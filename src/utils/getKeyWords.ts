import type { JobTypes } from "../data/types";

export function getKeyWords(job: JobTypes): string[] {
  return [job.role, job.level, ...job.languages, ...job.tools];
}
