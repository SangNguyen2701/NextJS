"use client";

import { ResultsChartSkeleton } from "@/components/features/results/results-chart-skeleton";
import { PageShell } from "@/components/layout/page-shell";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const ResultChart = dynamic(
  () => import("@/components/features/results/results-chart"),
  {
    loading: () => <ResultsChartSkeleton />,
  },
);

export default function DashboardPage() {
  const [bgColor, setBgColor] = useState("");
  const [text, setText] = useState("");

  // ref tới input
  const inputRef = useRef<HTMLInputElement>(null);

  // ref lưu previous value
  const prevTextRef = useRef("");

  // ref đếm render nhưng KHÔNG gây re-render
  const renderCount = useRef(0);

  // ref cho div scroll
  const sectionRef = useRef<HTMLDivElement>(null);

  // ref lưu timer
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const router = useRouter();

  useEffect(() => {
    renderCount.current += 1;
  });

  useEffect(() => {
    prevTextRef.current = text;
  }, [text]);

  const handleClick = () => {
    setBgColor("bg-red-500");
  };

  const handleFocusInput = () => {
    inputRef.current?.focus();
  };

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleStartTimer = () => {
    timerRef.current = setTimeout(() => {
      alert("Timer done!");
    }, 3000);
  };

  const handleClearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  return (
    <div>
      <PageShell
        eyebrow="Overview"
        title="Dashboard"
        description="Ví dụ rõ hơn về useRef"
      >
        <ResultChart bgColor={bgColor} />

        {/* ========================= */}
        {/* Focus Input */}
        {/* ========================= */}

        <div className="mb-6 rounded-lg border p-4">
          <h2 className="mb-3 text-base font-semibold">
            1. Focus input bằng useRef
          </h2>

          <div className="flex gap-3">
            <input
              ref={inputRef}
              type="text"
              placeholder="Click nút để focus"
              className="w-full rounded border px-3 py-2"
            />

            <button
              className="rounded bg-indigo-600 px-4 py-2 text-white"
              onClick={handleFocusInput}
            >
              Focus input
            </button>
          </div>
        </div>

        {/* ========================= */}
        {/* Previous Value */}
        {/* ========================= */}

        <div className="mb-6 rounded-lg border p-4">
          <h2 className="mb-3 text-base font-semibold">
            2. Lưu previous value
          </h2>

          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded border px-3 py-2"
            placeholder="Nhập text"
          />

          <p className="mt-3">Current value: {text}</p>

          <p>Previous value: {prevTextRef.current}</p>
        </div>

        {/* ========================= */}
        {/* Render Count */}
        {/* ========================= */}

        <div className="mb-6 rounded-lg border p-4">
          <h2 className="mb-3 text-base font-semibold">3. Đếm số lần render</h2>

          <p>Render count: {renderCount.current}</p>

          <button
            className="mt-3 rounded bg-blue-500 px-4 py-2 text-white"
            onClick={() => setBgColor("bg-green-500")}
          >
            Re-render component
          </button>
        </div>

        {/* ========================= */}
        {/* Timer Ref */}
        {/* ========================= */}

        <div className="mb-6 rounded-lg border p-4">
          <h2 className="mb-3 text-base font-semibold">
            4. Lưu timer bằng useRef
          </h2>

          <div className="flex gap-3">
            <button
              className="rounded bg-green-600 px-4 py-2 text-white"
              onClick={handleStartTimer}
            >
              Start Timer
            </button>

            <button
              className="rounded bg-red-600 px-4 py-2 text-white"
              onClick={handleClearTimer}
            >
              Clear Timer
            </button>
          </div>
        </div>

        {/* ========================= */}
        {/* Scroll */}
        {/* ========================= */}

        <div className="mb-6 rounded-lg border p-4">
          <h2 className="mb-3 text-base font-semibold">
            5. Scroll tới element
          </h2>

          <button
            className="rounded bg-purple-600 px-4 py-2 text-white"
            onClick={handleScroll}
          >
            Scroll xuống section dưới
          </button>
        </div>

        <div style={{ height: 500 }} />

        <div
          ref={sectionRef}
          className="rounded-lg bg-yellow-200 p-10 text-center"
        >
          🎯 Scroll tới đây bằng useRef
        </div>

        <div className="mt-10 flex gap-3">
          <button
            className="rounded-md bg-blue-500 px-4 py-2 text-white"
            onClick={handleClick}
          >
            Change background color
          </button>

          <button
            className="rounded-md bg-green-500 px-4 py-2 text-white"
            onClick={() => router.push("/Gate")}
          >
            Go to Gate
          </button>
        </div>
      </PageShell>
    </div>
  );
}
