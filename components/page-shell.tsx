export function PageShell({
  eyebrow,
  title,
  children
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b-2 border-black bg-white">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        {eyebrow ? <p className="mb-3 text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{eyebrow}</p> : null}
        <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">{title}</h1>
        {children ? <div className="mt-5 max-w-3xl text-xl font-medium leading-8 text-black">{children}</div> : null}
      </div>
    </section>
  );
}
