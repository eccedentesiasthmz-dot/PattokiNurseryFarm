import { PasswordChangeForm } from "@/components/account/PasswordChangeForm";

export default function AdminSecurityPage() {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div>
        <h2 className="font-heading text-2xl text-primary">Security</h2>
        <p className="mt-1 text-sm text-muted">
          Change your admin account password here.
        </p>
      </div>
      <PasswordChangeForm />
    </div>
  );
}
