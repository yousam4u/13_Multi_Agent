import { EditorScreen } from "@/components/editor/editor-screen";

export const metadata = { title: "슬라이드 편집" };

export default async function EditorPage({ params }: { params: Promise<{ deckId: string }> }) {
  const { deckId } = await params;
  return <EditorScreen deckId={deckId} />;
}
