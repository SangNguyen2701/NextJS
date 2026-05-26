import Link from "next/link";

import { PageShell } from "@/components/layout/page-shell";
import appRoutes from "@/constants/routes";
import ThemeToggleClient from "@/components/theme-toggle-client";
import { ThemeProvider } from "@/hooks/ThemeContext";
import useTheme from "@/hooks/useTheme";

export default function Home() {
  return (
    <ThemeProvider>
      <PageShell
        eyebrow="GoalToMyInterview"
        title="Skeleton pages đã sẵn sàng."
        description="Đây là landing page tạm thời để bạn điều hướng nhanh tới các màn chính của app trước khi bắt đầu build feature thật."
      >
        <ThemeToggleClient />
        <section className="grid gap-4 sm:grid-cols-2">
          {appRoutes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-black">
                  {route.title}
                </h2>
                <p className="text-sm leading-6 text-neutral-600">
                  {route.description}
                </p>
                <span className="inline-flex text-sm font-medium text-neutral-900">
                  Open page →
                </span>
              </div>
            </Link>
          ))}
        </section>
      </PageShell>
    </ThemeProvider>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="mb-4 flex items-center gap-4">
      <div className="text-sm">
        Theme hiện tại: <strong>{theme}</strong>
      </div>
      <button
        onClick={toggleTheme}
        className="rounded bg-neutral-100 px-3 py-1 text-sm"
      >
        Toggle theme
      </button>
    </div>
  );
}
