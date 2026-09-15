import type { Metadata } from "next";
import { publicNav } from "@/config/navigation";
import { SectionIndex } from "@/components/public/SectionIndex";

export const metadata: Metadata = { title: "ABOUT" };

export default function Page() {
  const section = publicNav.find((n) => n.href === "/about")!;
  return <SectionIndex title="ABOUT" intro="YouDefine와 You쌤을 소개합니다." items={section.children ?? []} />;
}
