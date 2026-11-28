import { StudentScreen } from "@/components/live/student-screen";

export const metadata = {
  title: "수업 참여",
  robots: { index: false, follow: false },
};

export default async function LivePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <StudentScreen code={code} />;
}
