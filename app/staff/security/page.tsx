import { PasswordChangeForm } from "@/components/account/PasswordChangeForm";

export default function StaffSecurityPage() {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div>
        <h1 className="font-heading text-3xl text-primary">Security</h1>
        <p className="mt-1 text-sm text-muted">
          Change your staff account password here.
        </p>
      </div>
      <PasswordChangeForm />
    </div>
  );
}
