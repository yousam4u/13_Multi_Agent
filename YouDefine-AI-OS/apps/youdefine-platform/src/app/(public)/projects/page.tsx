import type { Metadata } from "next";
import { publicNav } from "@/config/navigation";
import { SectionIndex } from "@/components/public/SectionIndex";

export const metadata: Metadata = { title: "PROJECTS" };

export default function Page() {
  const section = publicNav.find((n) => n.href === "/projects")!;
  return <SectionIndex title="PROJECTS" intro="YouDefine이 만들고 운영하는 프로젝트." items={section.children ?? []} />;
}
