import { PresenterScreen } from "@/components/present/presenter-screen";

export const metadata = {
  title: "수업 진행",
  robots: { index: false, follow: false },
};

export default async function PresentPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <PresenterScreen code={code} />;
}
