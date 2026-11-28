export const stamp = "2026-04-01T00:00:00.000Z";

export interface LectureDeck {
  schemaVersion: 1;
  id: string;
  title: string;
  summary: string;
  template: "drone" | "coding" | "metaverse" | "training";
  instructor: string;
  audience: string;
  slides: object[];
  createdAt: string;
  updatedAt: string;
}

export function pack(
  deck: Omit<LectureDeck, "schemaVersion" | "instructor" | "createdAt" | "updatedAt"> & { instructor?: string },
): LectureDeck {
  return {
    schemaVersion: 1,
    instructor: deck.instructor ?? "You쌤 유희진",
    createdAt: stamp,
    updatedAt: stamp,
    ...deck,
  };
}
