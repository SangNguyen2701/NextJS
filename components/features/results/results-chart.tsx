const scoreItems = [
  { label: "Clarity", value: "8.5/10" },
  { label: "Confidence", value: "7.8/10" },
  { label: "Problem Solving", value: "9.1/10" },
];
interface ResultsChartProps {
  bgColor?: string;
}
export default function ResultsChart({ bgColor }: ResultsChartProps) {
  return (
    <section
      className={`rounded-3xl border border-black/10 ${bgColor} p-8 shadow-sm`}
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-black">
            Lazy loaded results module
          </h2>
          <p className="text-sm leading-6 text-neutral-600">
            Đây là ví dụ cho một component feature tương đối nặng, kiểu chart
            hoặc analytics panel, nên hợp để tách bundle và chỉ load khi route
            này được mở.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {scoreItems.map((item) => (
            <div key={item.label} className="rounded-2xl bg-neutral-50 p-5">
              <p className="text-sm text-neutral-500">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold text-black">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-neutral-950 p-6 text-white">
          <p className="text-sm text-neutral-300">Suggested next step</p>
          <p className="mt-2 text-lg font-medium">
            Tập trung cải thiện storytelling khi trả lời behavioral questions và
            giữ cấu trúc STAR ngắn gọn hơn.
          </p>
        </div>
      </div>
    </section>
  );
}
