import type { Metadata } from "next";
import { publicNav } from "@/config/navigation";
import { SectionIndex } from "@/components/public/SectionIndex";

export const metadata: Metadata = { title: "INSIGHTS" };

export default function Page() {
  const section = publicNav.find((n) => n.href === "/insights")!;
  return <SectionIndex title="INSIGHTS" intro="YouDefine의 전문성을 축적하는 Knowledge Content Hub." items={section.children ?? []} />;
}
