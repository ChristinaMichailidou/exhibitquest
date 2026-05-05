function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;

  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function LeaderboardTable({ entries, t, language}) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-violet-200">
      <div className="grid grid-cols-6 items-center bg-violet-100 px-4 py-3 text-sm font-bold text-violet-900">
        <div className="text-center">#</div>
        <div className="text-center">{t.avatar}</div>
        <div>{t.name}</div>
        <div>{t.quest}</div>
        <div className="text-center">{t.points}</div>
        <div className="text-center">{t.time}</div>
      </div>

      {entries.length === 0 ? (
        <div className="px-4 py-8 text-center text-slate-600">
          t.noResults
        </div>
      ) : (
        entries.map((player, index) => (
          <div
            key={player.id ?? `${player.name}-${index}`}
            className="grid grid-cols-6 items-center border-t border-slate-100 px-4 py-4 text-center"
          >
            <div className="font-black text-violet-800">{index + 1}</div>

            <div className="flex items-center justify-center">
              <img
                src={player.avatar}
                alt={player.name}
                className="h-12 w-12 rounded-xl object-cover"
              />
            </div>

            <div className="text-left font-semibold text-slate-800">
              {player.name}
            </div>

            <div className="text-left text-slate-700">
              {player.quest[language] || "—"}
            </div>

            <div className="font-bold text-slate-900">{player.score}</div>

            <div className="text-slate-700">
              {formatTime(player.timeSeconds)}
            </div>
          </div>
        ))
      )}
    </div>
  );
}