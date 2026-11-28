import { LoginForm } from "@/components/auth/login-form";
import { instructorCredentials, showDemoHint } from "@/lib/auth/credentials";

export const metadata = {
  title: "강사 로그인",
};

export default function LoginPage() {
  const credentials = instructorCredentials();
  return (
    <LoginForm
      demoId={showDemoHint() ? credentials.id : undefined}
      demoPassword={showDemoHint() ? credentials.password : undefined}
    />
  );
}
