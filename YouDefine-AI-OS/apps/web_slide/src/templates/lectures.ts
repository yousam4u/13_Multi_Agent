import { codingLectures } from "./coding";
import { droneLectures } from "./drone";
import { metaverseLectures } from "./metaverse";
import { trainingLectures } from "./training";
import type { LectureDeck } from "./pack";

export const lectures: LectureDeck[] = [
  ...droneLectures,
  ...codingLectures,
  ...metaverseLectures,
  ...trainingLectures,
];
