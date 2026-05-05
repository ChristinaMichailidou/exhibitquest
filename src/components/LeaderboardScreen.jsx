import { useEffect, useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";
import Certificate from "./Certificate";
import LeaderboardCard from "./LeaderboardCard";
import LeaderboardTable from "./LeaderboardTable";
import { translations } from "../translations";

function getLeaderboardFromStorage() {
  const raw = localStorage.getItem("leaderboard");

  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function sortLeaderboard(entries) {
  return [...entries].sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return a.timeSeconds - b.timeSeconds;
  });
}

export default function LeaderboardScreen({
  language,
  playerName,
  playerAvatar,
  playerScore,
  selectedQuest,
  playerTimeSeconds,
  onBackToStart,
}) {
  const [entries, setEntries] = useState([]);
  const shareCardRef = useRef(null);
  const certificateRef = useRef(null);

  const t = translations[language];

  function loadLeaderboard() {
    const stored = getLeaderboardFromStorage();
    const sortedTop10 = sortLeaderboard(stored).slice(0, 10);
    setEntries(sortedTop10);
  }

  const certificateDate = new Date().toLocaleDateString(language === "el" ? "el-GR" : "en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    loadLeaderboard();

    const interval = setInterval(() => {
      loadLeaderboard();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const currentPlayerRank = useMemo(() => {
    const stored = getLeaderboardFromStorage();
    const sorted = sortLeaderboard(stored);

    const index = sorted.findIndex(
      (entry) =>
        entry.name === playerName &&
        entry.avatar === playerAvatar &&
        entry.score === playerScore &&
        entry.timeSeconds === playerTimeSeconds,
    );

    return index === -1 ? null : index + 1;
  }, [playerName, playerAvatar, playerScore, playerTimeSeconds]);

  const currentCertificateId = useMemo(() => {
    const stored = getLeaderboardFromStorage();

    const currentEntry = stored.find(
      (entry) =>
        entry.name === playerName &&
        entry.score === playerScore &&
        entry.timeSeconds === playerTimeSeconds,
    );

    return currentEntry?.certificateId ?? null;
  }, [playerName, playerScore, playerTimeSeconds]);

  const currentPlayerQuest = useMemo(() => {
    const stored = getLeaderboardFromStorage();

    const currentEntry = stored.find(
      (entry) =>
        entry.name === playerName &&
        entry.avatar === playerAvatar &&
        entry.score === playerScore &&
        entry.timeSeconds === playerTimeSeconds,
    );

    return currentEntry?.quest[language] || selectedQuest?.quest[language] || "—";
  }, [playerName, playerAvatar, playerScore, playerTimeSeconds, selectedQuest]);

  const verifyUrl = currentCertificateId
    ? `${window.location.origin}/verify?code=${currentCertificateId}`
    : "";

  async function handleCertificate() {
    if (!certificateRef.current) return;

    try {
      const canvas = await html2canvas(certificateRef.current, {
        backgroundColor: "#ffffff",
        scale: 2,
        useCORS: true,
      });

      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );

      if (!blob) {
        alert(t.certificateNotCreated);
        return;
      }

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `certificate-${playerName}.png`;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Certificate export failed:", error);
      alert(t.certificateDownloadError);
    }
  }

  async function handleShare() {
    if (!shareCardRef.current) return;

    try {
      const canvas = await html2canvas(shareCardRef.current, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
      });

      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );

      if (!blob) return;

      const file = new File([blob], "exhibitquest-score.png", {
        type: "image/png",
      });

      if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: "ExhibitQuest Score",
          text: t.shareText,
          files: [file],
        });
      } else {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "exhibitquest-score.png";
        link.click();
        URL.revokeObjectURL(link.href);
      }
    } catch (error) {
      console.error("Share failed:", error);
      alert(certificateDownloadError);
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-violet-200 to-violet-400 px-4 py-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-center text-3xl font-black text-violet-950">
          {t.leaderboard}
        </h1>

        <LeaderboardCard
          t={t}
          ref={shareCardRef}
          playerName={playerName}
          playerAvatar={playerAvatar}
          playerScore={playerScore}
          playerTimeSeconds={playerTimeSeconds}
          currentPlayerQuest={currentPlayerQuest}
          currentPlayerRank={currentPlayerRank}
        />

        <div className="mb-6 flex justify-center gap-3">
          <button
            onClick={handleShare}
            className="rounded-2xl bg-violet-700 px-5 py-3 font-bold text-white shadow-lg transition hover:scale-105 hover:bg-violet-600"
          >
            {t.share}
          </button>

          <button
            onClick={handleCertificate}
            className="rounded-2xl bg-amber-500 px-5 py-3 font-bold text-white shadow-lg transition hover:scale-105 hover:bg-amber-400"
          >
            {t.certificateDownload}
          </button>

          <button
            onClick={onBackToStart}
            className="rounded-2xl bg-white px-5 py-3 font-bold text-violet-900 shadow-lg transition hover:scale-105"
          >
            {t.home}
          </button>
        </div>

        <LeaderboardTable entries={entries} t={t} language={language}/>

        <p className="mt-4 text-center text-sm text-violet-900/70">
          {t.autoRefresh}
        </p>
      </div>

      <div
        style={{
          position: "fixed",
          left: "-99999px",
          top: 0,
          width: "1000px",
          zIndex: -1,
        }}
      >
        <Certificate
          t={t}
          ref={certificateRef}
          playerName={playerName}
          playerScore={playerScore}
          playerTimeSeconds={playerTimeSeconds}
          currentPlayerRank={currentPlayerRank}
          certificateId={currentCertificateId}
          verifyUrl={verifyUrl}
          certificateDate={certificateDate}
        />
      </div>
    </div>
  );
}