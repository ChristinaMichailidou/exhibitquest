export function saveScoreToLeaderboard(newEntry) {
  const raw = localStorage.getItem("leaderboard");

  let entries = [];

  if (raw) {
    try {
      entries = JSON.parse(raw);
      if (!Array.isArray(entries)) entries = [];
    } catch {
      entries = [];
    }
  }

  entries.push(newEntry);

  entries.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return a.timeSeconds - b.timeSeconds;
  });

  const top10 = entries.slice(0, 10);

  localStorage.setItem("leaderboard", JSON.stringify(top10));
}