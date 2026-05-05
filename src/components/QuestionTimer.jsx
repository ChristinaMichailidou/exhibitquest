import { useEffect, useState } from "react";

export default function QuestionTimer({ timeout, onTimeout, questionId }) {
  const [remainingTime, setRemainingTime] = useState(timeout);

  useEffect(() => {
    setRemainingTime(timeout);
  }, [timeout, questionId]);

  useEffect(() => {
    if (remainingTime <= 0) {
      onTimeout();
      return;
    }

    const timer = setTimeout(() => {
      setRemainingTime((prev) => Math.max(prev - 100, 0));
    }, 100);

    return () => clearTimeout(timer);
  }, [remainingTime, onTimeout]);

  const secondsLeft = Math.ceil(remainingTime / 1000);

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const progress = remainingTime / timeout;
  const strokeDashoffset = circumference * (1 - progress);

  const isDanger = remainingTime <= 5000;

  return (
    <div className="flex items-center justify-center">
      <div
        className={`relative flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-lg ${
          isDanger ? "animate-pulse" : ""
        }`}
      >
        <svg
          className="absolute h-full w-full -rotate-90"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r={radius}
            strokeWidth="8"
            className="fill-none stroke-slate-200"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            strokeWidth="8"
            strokeLinecap="round"
            className={`fill-none transition-all duration-100 ${
              isDanger ? "stroke-red-500" : "stroke-violet-500"
            }`}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset,
            }}
          />
        </svg>

        <div className="z-10 flex flex-col items-center">
          <span
            className={`text-2xl font-black ${
              isDanger ? "text-red-500" : "text-slate-900"
            }`}
          >
            {secondsLeft}
          </span>
          <span
            className={`text-xs font-semibold uppercase tracking-wide ${
              isDanger ? "text-red-400" : "text-slate-500"
            }`}
          >
            sec
          </span>
        </div>
      </div>
    </div>
  );
}