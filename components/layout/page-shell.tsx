import type { ReactNode } from "react";

type PageShellProps = {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function PageShell({ eyebrow, title, description, children }: PageShellProps) {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <section className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm sm:p-10">
          <div className="space-y-4">
            {eyebrow ? (
              <span className="inline-flex rounded-full bg-black px-3 py-1 text-sm font-medium text-white">
                {eyebrow}
              </span>
            ) : null}
            <div className="space-y-3">
              <h1 className="text-3xl font-semibold tracking-tight text-black sm:text-5xl">
                {title}
              </h1>
              <p className="max-w-3xl text-base leading-7 text-neutral-600 sm:text-lg">
                {description}
              </p>
            </div>
          </div>
        </section>

        {children ? children : null}
      </div>
    </main>
  );
}
