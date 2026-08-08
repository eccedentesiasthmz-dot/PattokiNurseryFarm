import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-primary px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.18),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(62,124,65,0.25),transparent_45%)]" />
      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="mb-8 block text-center font-heading text-2xl text-background"
        >
          Pattoki <span className="text-accent">Nursery</span> Farm
        </Link>
        {children}
      </div>
    </div>
  );
}
