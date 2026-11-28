import fs from "fs";
import path from "path";
import { themeOf } from "@/lib/themes";
import type { CategoryId, TemplateId } from "@/lib/types";

const DIR = path.join(process.cwd(), "src", "templates", "json");

export const TEMPLATE_ORDER = [
  "tpl_drone_safety",
  "tpl_drone_mission",
  "tpl_drone_structure",
  "tpl_drone_contest",
  "tpl_coding_blocks",
  "tpl_coding_mission",
  "tpl_coding_showcase",
  "tpl_meta_space",
  "tpl_meta_career",
  "tpl_meta_exhibit",
  "tpl_train_ai",
  "tpl_train_cases",
  "tpl_train_workshop",
] as const;

export interface LectureTemplate {
  id: string;
  title: string;
  summary: string;
  template: TemplateId;
  category: CategoryId;
  audience: string;
  slideCount: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object";
}

export function readTemplate(id: string): unknown | null {
  if (!/^tpl_[a-z0-9_]+$/.test(id)) return null;
  const file = path.join(DIR, `${id}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as unknown;
}

export function listTemplates(): LectureTemplate[] {
  return TEMPLATE_ORDER.flatMap((id) => {
    const raw = readTemplate(id);
    if (!isRecord(raw) || !Array.isArray(raw.slides)) return [];
    const template = raw.template;
    if (template !== "drone" && template !== "coding" && template !== "metaverse" && template !== "training") return [];
    const theme = themeOf(template);
    return [
      {
        id,
        title: String(raw.title ?? ""),
        summary: String(raw.summary ?? ""),
        template,
        category: theme.category,
        audience: String(raw.audience ?? ""),
        slideCount: raw.slides.length,
      },
    ];
  });
}
