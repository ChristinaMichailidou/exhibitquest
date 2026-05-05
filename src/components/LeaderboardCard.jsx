import { forwardRef } from "react";

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;

  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

const LeaderboardCard = forwardRef(function LeaderboardCard(
  {
    t,
    playerName,
    playerAvatar,
    playerScore,
    playerTimeSeconds,
    currentPlayerQuest,
    currentPlayerRank,
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className="mb-6 rounded-3xl p-6 shadow-2xl"
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #ddd6fe",
      }}
    >
      <div className="text-center">
        <p
          className="text-sm font-semibold uppercase tracking-wider"
          style={{ color: "#8b5cf6" }}
        >
          {t.myResults}
        </p>

        <div className="mt-4 flex justify-center">
          <img
            src={playerAvatar}
            alt={playerName}
            className="h-24 w-24 rounded-2xl object-cover shadow-lg"
          />
        </div>

        <h2
          className="mt-3 text-2xl font-black"
          style={{ color: "#0f172a" }}
        >
          {playerName}
        </h2>

        <p
          className="mt-2 text-sm font-semibold"
          style={{ color: "#6d28d9" }}
        >
          Quest: {currentPlayerQuest}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div
            className="rounded-2xl px-4 py-4"
            style={{ backgroundColor: "#ede9fe" }}
          >
            <p
              className="text-sm font-semibold"
              style={{ color: "#6d28d9" }}
            >
              {t.points}
            </p>
            <p
              className="mt-1 text-2xl font-black"
              style={{ color: "#2e1065" }}
            >
              {playerScore}
            </p>
          </div>

          <div
            className="rounded-2xl px-4 py-4"
            style={{ backgroundColor: "#ede9fe" }}
          >
            <p
              className="text-sm font-semibold"
              style={{ color: "#6d28d9" }}
            >
              {t.time}
            </p>
            <p
              className="mt-1 text-2xl font-black"
              style={{ color: "#2e1065" }}
            >
              {formatTime(playerTimeSeconds)}
            </p>
          </div>
        </div>

        <div
          className="mt-4 rounded-2xl px-4 py-3"
          style={{ backgroundColor: "#fef3c7" }}
        >
          <p className="text-sm font-semibold" style={{ color: "#a16207" }}>
            {t.rank}
          </p>
          <p
            className="mt-1 text-2xl font-black"
            style={{ color: "#78350f" }}
          >
            {currentPlayerRank ? `#${currentPlayerRank}` : "—"}
          </p>
        </div>
      </div>
    </div>
  );
});

export default LeaderboardCard;