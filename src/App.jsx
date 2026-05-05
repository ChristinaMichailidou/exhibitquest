import { useState, useEffect } from "react";
import "./App.css";
import StartScreen from "./components/StartScreen";
import RulesModal from "./components/RulesModal";
import QRScannerScreen from "./components/QRScannerScreen";
import LaunchScreen from "./components/LaunchScreen";
import QuestionScreen from "./components/QuestionScreen";
import PuzzleScreen from "./components/PuzzleScreen";
import LeaderboardScreen from "./components/LeaderboardScreen";
import AvatarModal from "./components/AvatarModal";
import { translations } from "./translations";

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

function App() {
  const [screen, setScreen] = useState("start");
  const [showRules, setShowRules] = useState(false);
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [quests, setQuests] = useState([]);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [puzzleUnlockStep, setPuzzleUnlockStep] = useState(0);
  const [unlockedTiles, setUnlockedTiles] = useState([]);
  const [completedStageIds, setCompletedStageIds] = useState([]);
  const [progressStageNumber, setProgressStageNumber] = useState(0);
  const [finalTimeSeconds, setFinalTimeSeconds] = useState(0);
  const [playerName, setPlayerName] = useState("");
  const [playerAvatar, setPlayerAvatar] = useState("/images/avatars/avatar1.png",);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [gameStartTime, setGameStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [language, setLanguage] = useState("el");

  const t = translations[language];

  useEffect(() => {
    async function loadQuests() {
      const response = await fetch("/data/quest.json");
      const data = await response.json();
      setQuests(data.quests);
    }

    loadQuests();
  }, []);

  useEffect(() => {
    if (!gameStartTime) return;

    const interval = setInterval(() => {
      const secondsPassed = Math.floor((Date.now() - gameStartTime) / 1000);
      setElapsedTime(secondsPassed);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameStartTime]);

  useEffect(() => {
    if (screen === "launch") {
      const timer = setTimeout(() => {
        setScreen("scanner");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [screen]);

  function handleStageScanned(scannedValue) {
    if (!selectedQuest) {
      alert("Δεν έχει επιλεγεί quest.");
      return false;
    }

    const cleanValue = scannedValue.trim();

    const foundStageIndex = selectedQuest.stages.findIndex(
      (stage) => stage.id === cleanValue,
    );

    if (foundStageIndex === -1) {
      alert("Το QR δεν ανήκει σε στάδιο αυτού του quest.");
      return false;
    }

    const stage = selectedQuest.stages[foundStageIndex];

    if (completedStageIds.includes(stage.id)) {
      alert("Αυτό το έκθεμα έχει ήδη απαντηθεί σωστά.");
      return false;
    }

    setCurrentStageIndex(foundStageIndex);
    setProgressStageNumber((prev) => prev + 1);
    setScreen("question");
    return true;
  }

  function handleAnswer(isCorrect, prize) {
    if (!selectedQuest) return;

    const currentStage = selectedQuest.stages[currentStageIndex];
    let updatedCompletedStageIds = completedStageIds;
    let newScore = score;

    if (isCorrect) {
      newScore = score + Number(prize);

      setScore((prev) => prev + Number(prize));
      setPuzzleUnlockStep((prev) => prev + 1);

      if (!completedStageIds.includes(currentStage.id)) {
        updatedCompletedStageIds = [...completedStageIds, currentStage.id];
        setCompletedStageIds(updatedCompletedStageIds);
      }
    }

    const isGameFinished =
      updatedCompletedStageIds.length === selectedQuest.stages.length;
    setTimeout(() => {
      if (isCorrect) {
        setScreen("puzzle");

        if (isGameFinished) {
          const totalTimeSeconds = gameStartTime
            ? Math.floor((Date.now() - gameStartTime) / 1000)
            : 0;

          setFinalTimeSeconds(totalTimeSeconds);
          setGameStartTime(null);

          saveScoreToLeaderboard({
            id: crypto.randomUUID(),
            name: playerName,
            avatar: playerAvatar,
            score: newScore,
            timeSeconds: totalTimeSeconds,
            quest: selectedQuest?.quest || "—",
          });

          setTimeout(() => {
            setScreen("leaderboard");
          }, 2000);
        }
      } else {
        setScreen("scanner");
      }
    }, 3500);
  }

  const currentStage = selectedQuest?.stages[currentStageIndex];

  function toggleLanguage() {
    setLanguage((prev) => (prev === "el" ? "en" : "el"));
  }

  return (
    <>
      <button
        onClick={toggleLanguage}
        className="fixed right-4 top-4 z-50 rounded-xl bg-white px-4 py-2 font-bold shadow-lg"
      >
        {language === "el" ? "EΛ" : "EN"}
      </button>

      {screen === "start" && (
        <StartScreen
          t={t}
          language={language}
          quests={quests}
          selectedQuest={selectedQuest}
          setSelectedQuest={setSelectedQuest}
          playerName={playerName}
          setPlayerName={setPlayerName}
          playerAvatar={playerAvatar}
          onOpenAvatarModal={() => setShowAvatarModal(true)}
          onContinue={() => setShowRules(true)}
        />
      )}

      {showAvatarModal && (
        <AvatarModal
          t={t}
          isOpen={showAvatarModal}
          selectedAvatar={playerAvatar}
          onSelect={(avatar) => {
            setPlayerAvatar(avatar);
            setShowAvatarModal(false);
          }}
          onClose={() => setShowAvatarModal(false)}
        />
      )}

      {showRules && (
        <RulesModal
          language={language}
          t={t}
          onClose={() => setShowRules(false)}
          onStart={() => {
            setShowRules(false);
            setCurrentStageIndex(0);
            setScore(0);
            setPuzzleUnlockStep(0);
            setUnlockedTiles([]);
            setProgressStageNumber(0);
            setCompletedStageIds([]);
            setElapsedTime(0);
            setFinalTimeSeconds(0);
            setGameStartTime(Date.now());
            setScreen("launch");
          }}
        />
      )}

      {screen === "launch" && <LaunchScreen t={t} />}

      {screen === "scanner" && (
        <QRScannerScreen
          t={t}
          onBack={() => setScreen("start")}
          onScanSuccess={handleStageScanned}
        />
      )}

      {screen === "question" && selectedQuest && currentStage && (
        <QuestionScreen
          t={t}
          language={language}
          selectedQuest={selectedQuest}
          selectedStage={currentStage}
          currentStageNumber={progressStageNumber}
          totalStages={selectedQuest.stages.length}
          score={score}
          onAnswer={handleAnswer}
        />
      )}

      {screen === "puzzle" && (
        <PuzzleScreen
          t={t}
          onNextScan={() => setScreen("scanner")}
          unlockStep={puzzleUnlockStep}
          unlockedTiles={unlockedTiles}
          puzzleImage={selectedQuest?.image}
          setUnlockedTiles={setUnlockedTiles}
        />
      )}

      {screen === "leaderboard" && (
        <LeaderboardScreen
          t={t}
          language={language}
          playerName={playerName}
          playerAvatar={playerAvatar}
          playerScore={score}
          playerTimeSeconds={finalTimeSeconds}
          onBackToStart={() => {
            setScreen("start");
            setGameStartTime(null);
            setElapsedTime(0);
          }}
        />
      )}
    </>
  );
}

export default App;
