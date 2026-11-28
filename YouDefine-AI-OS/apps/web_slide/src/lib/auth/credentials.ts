import { timingSafeEqual } from "crypto";

export function instructorCredentials() {
  return {
    id: process.env.INSTRUCTOR_ID || "heejin",
    password: process.env.INSTRUCTOR_PASSWORD || "class2026",
    name: process.env.INSTRUCTOR_NAME || "You쌤 유희진",
  };
}

export function showDemoHint() {
  return process.env.SHOW_DEMO_HINT !== "false";
}

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) {
    timingSafeEqual(a, Buffer.alloc(a.length));
    return false;
  }
  return timingSafeEqual(a, b);
}

export function credentialsMatch(id: string, password: string) {
  const expected = instructorCredentials();
  const idOk = safeEqual(id, expected.id);
  const passwordOk = safeEqual(password, expected.password);
  return idOk && passwordOk;
}
