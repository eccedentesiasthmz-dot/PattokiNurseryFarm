import { Suspense } from "react";
import LoginPage from "./LoginForm";

export default function Page() {
  return (
    <Suspense fallback={<div className="rounded-3xl bg-background p-7 text-center">Loading…</div>}>
      <LoginPage />
    </Suspense>
  );
}
