import { JoinForm } from "@/components/auth/join-form";

export const metadata = {
  title: "수업 참여",
  robots: { index: false, follow: false },
};

export default function JoinPage() {
  return <JoinForm />;
}
