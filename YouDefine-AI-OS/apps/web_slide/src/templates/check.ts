import fs from "fs";
import path from "path";
import { parseDeckJson } from "@/lib/schema";
import { TEMPLATE_ORDER } from "@/lib/templates";
import { lectures } from "./lectures";

const dir = path.join(process.cwd(), "src", "templates", "json");
fs.mkdirSync(dir, { recursive: true });

const ids = lectures.map((lecture) => lecture.id);
const expected = [...TEMPLATE_ORDER];
if (ids.join() !== expected.join()) {
  console.error("템플릿 순서나 개수가 달라요.");
  console.error("got ", ids.join(", "));
  process.exit(1);
}

let failed = 0;
for (const lecture of lectures) {
  const parsed = parseDeckJson(lecture);
  if (!parsed.ok) {
    console.error(`\n${lecture.id} ${lecture.title}`);
    console.error(parsed.error);
    failed += 1;
    continue;
  }
  const deck = parsed.decks[0];
  const count = deck?.slides.length ?? 0;
  if (!deck || count < 6 || count > 10) {
    console.error(`${lecture.id}: 슬라이드 ${count}장 (6–10장이어야 해요)`);
    failed += 1;
    continue;
  }
  const layouts = new Set(deck.slides.map((slide) => slide.layout));
  for (const layout of ["cover", "bullets", "split", "mission", "code", "quiz"]) {
    if (!layouts.has(layout as "cover")) {
      console.error(`${lecture.id}: ${layout} 레이아웃이 없어요`);
      failed += 1;
    }
  }
  fs.writeFileSync(path.join(dir, `${lecture.id}.json`), `${JSON.stringify(lecture, null, 2)}\n`);
}

const written = fs.readdirSync(dir).filter((name) => name.endsWith(".json")).sort();
const expectedFiles = expected.map((id) => `${id}.json`).sort();
if (written.join() !== expectedFiles.join()) {
  console.error("json 폴더의 파일이 템플릿 목록과 달라요.", written);
  failed += 1;
}

if (failed > 0) {
  console.error(`\n템플릿 ${failed}곳에서 스키마 검사를 통과하지 못했어요.`);
  process.exit(1);
}

console.log(`템플릿 ${lectures.length}개를 스키마로 검사하고 json 파일로 저장했어요.`);
