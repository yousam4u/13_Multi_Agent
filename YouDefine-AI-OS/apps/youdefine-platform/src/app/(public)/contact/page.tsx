import type { Metadata } from "next";
import { publicNav } from "@/config/navigation";
import { SectionIndex } from "@/components/public/SectionIndex";

export const metadata: Metadata = { title: "CONTACT" };

export default function Page() {
  const section = publicNav.find((n) => n.href === "/contact")!;
  return <SectionIndex title="CONTACT" intro="강의·프로젝트·협업 문의를 남겨주세요." items={section.children ?? []} />;
}
