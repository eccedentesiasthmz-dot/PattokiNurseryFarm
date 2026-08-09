import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[linear-gradient(160deg,#0e3b2e_0%,#1a5240_45%,#3e7c41_100%)] px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(212,175,55,0.2),transparent_42%),radial-gradient(circle_at_85%_75%,rgba(248,248,245,0.12),transparent_40%)]" />
      <div className="relative w-full max-w-[440px]">
        <Link
          href="/"
          className="mb-7 block text-center font-heading text-2xl text-background"
        >
          Pattoki <span className="text-accent">Nursery</span> Farm
        </Link>
        {children}
      </div>
    </div>
  );
}
