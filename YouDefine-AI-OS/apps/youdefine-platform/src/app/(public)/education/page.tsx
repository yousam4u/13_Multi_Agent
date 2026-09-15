import type { Metadata } from "next";
import { publicNav } from "@/config/navigation";
import { SectionIndex } from "@/components/public/SectionIndex";

export const metadata: Metadata = { title: "EDUCATION" };

export default function Page() {
  const section = publicNav.find((n) => n.href === "/education")!;
  return <SectionIndex title="EDUCATION" intro="배우는 서비스 — 생성형 AI부터 드론·코딩까지." items={section.children ?? []} />;
}
