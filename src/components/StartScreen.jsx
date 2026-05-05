import QuestCard from "./QuestCard";
import { useState } from "react";

export default function StartScreen({
  t,
  language,
  quests,
  onContinue,
  selectedQuest,
  setSelectedQuest,
  playerName,
  setPlayerName,
  playerAvatar,
  onOpenAvatarModal,
}) {
  const [emptyNameError, setEmptyNameError] = useState(false);
  const [emptyQuestError, setEmptyQuestError] = useState(false);

  function handleSelectQuest(quest) {
    setSelectedQuest(quest);
    setEmptyQuestError(false);
  }

  function handleContinue() {
    if (!selectedQuest) {
      setEmptyQuestError(true);
      return;
    }

    if (!playerName.trim()) {
      setEmptyNameError(true);
      return;
    }

    setEmptyQuestError(false);
    setEmptyNameError(false);
    onContinue();
  }

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-violet-200 to-violet-400  flex flex-col items-center justify-start pt-12 px-6">
      <img
        className="h-25 rounded-2xl m-px-15"
        src="/images/museum-logo.png"
        alt="Museum logo"
      />
      <h1 className="text-3xl text-violet-800 font-bold text-center">{t.welcome}</h1>

      <p className="text-slate-900 mb-5 p-3 text-center">{t.welcomeText}</p>

      <div className="w-full max-w-5xl">
        <h2 className="text-2xl text-violet-800 font-bold mb-7 text-center">
          {t.chooseQuest}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quests.map((quest, index) => (
            <QuestCard
              t={t}
              language={language}
              key={quest.id || index}
              title={quest.quest}
              image={quest.image}
              difficulty={quest.difficulty}
              stagesCount={quest.stages.length}
              isSelected={selectedQuest?.id === quest.id}
              onSelect={() => handleSelectQuest(quest)}
            />
          ))}
        </div>
      </div>

      {selectedQuest && (
        <p className="mt-4 text-lg font-semibold text-violet-900">
          {t.chosen}: {selectedQuest.quest?.[language] || selectedQuest.quest?.el}
        </p>
      )}

      <div className="mt-6 flex flex-col items-center">
        <button
          type="button"
          onClick={onOpenAvatarModal}
          className="transition hover:scale-105"
        >
          <img
            src={playerAvatar}
            alt="Επιλεγμένο avatar"
            className="h-24 w-24 rounded-2xl object-cover shadow-lg ring-4 ring-white"
          />
        </button>

        <p className="mt-3 text-sm font-medium text-violet-800">
          {t.avatarButton}
        </p>
      </div>

      <div className="mt-5 w-full max-w-md">
        <label className="mb-2 block text-left text-lg font-semibold text-violet-800">
          {t.name}
        </label>

        <input
          type="text"
          value={playerName}
          placeholder={t.typeHere}
          onChange={(e) => {
            setPlayerName(e.target.value);
            if (e.target.value.trim()) {
              setEmptyNameError(false);
            }
          }}
          className={`w-full rounded-md border px-4 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-violet-400 ${
            emptyNameError
              ? "border-red-500 bg-red-50"
              : "border-violet-300 bg-white focus:border-violet-500"
          }`}
        />
      </div>

      {emptyQuestError && (
        <p className="text-center text-sm font-semibold text-red-600">
          {t.chooseQuest}
        </p>
      )}

      <button
        onClick={handleContinue}
        className="border py-2 px-6 mt-6 rounded-2xl bg-violet-600 font-semibold text-white transition hover:bg-violet-500"
      >
        {t.continue}
      </button>
    </div>
  );
}
