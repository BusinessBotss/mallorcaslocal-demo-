export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pt-[calc(var(--nav-height)+32px)] pb-[var(--section-gap)] px-[var(--gutter)]">
      <div className="max-w-3xl mx-auto">
        {children}
      </div>
    </div>
  );
}
