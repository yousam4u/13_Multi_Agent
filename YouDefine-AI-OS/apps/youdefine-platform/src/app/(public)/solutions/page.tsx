import type { Metadata } from "next";
import { publicNav } from "@/config/navigation";
import { SectionIndex } from "@/components/public/SectionIndex";

export const metadata: Metadata = { title: "SOLUTIONS" };

export default function Page() {
  const section = publicNav.find((n) => n.href === "/solutions")!;
  return <SectionIndex title="SOLUTIONS" intro="구축하거나 해결하는 서비스 — AI 자동화와 맞춤형 시스템." items={section.children ?? []} />;
}
