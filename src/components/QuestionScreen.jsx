import QuestionTimer from "./QuestionTimer";
import Answers from "./Answers";
import { useEffect, useState, useRef } from "react";

export default function QuestionScreen({
  t,
  language,
  selectedStage,
  selectedQuest,
  currentStageNumber,
  totalStages,
  score,
  onAnswer,
}) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const correctSoundRef = useRef(new Audio("/audio/correct-answer.mp3"));
  const wrongSoundRef = useRef(new Audio("/audio/wrong-answer.mp3"));

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [selectedStage]);

  if (!selectedStage || !selectedQuest) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-violet-100 px-4 text-center text-lg font-semibold text-violet-800 sm:text-xl">
        {t.noStage}
      </div>
    );
  }

  const localizedOptions = selectedStage.options[language];
  const correctAnswer = localizedOptions[selectedStage.correct];

  function playSound(soundRef) {
    soundRef.current.currentTime = 0;
    soundRef.current.play().catch((error) => {
      console.log("Audio play failed:", error);
    });
  }

  function handleAnswerClick(option) {
    if (isAnswered) return;

    setSelectedAnswer(option);
    setIsAnswered(true);

    const isCorrect = option === correctAnswer;

    if (isCorrect) {
      playSound(correctSoundRef);
    } else {
      playSound(wrongSoundRef);
    }

    onAnswer(isCorrect, selectedStage.prize);
  }

  function handleTimeout() {
    if (isAnswered) return;

    setIsAnswered(true);
    onAnswer(false, selectedStage.prize);
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-violet-200 to-violet-400 px-3 py-3 sm:px-4 sm:py-5">
      <div className="mx-auto grid w-full max-w-2xl grid-cols-3 items-center gap-2 rounded-2xl bg-white/40 px-3 py-2 text-sm font-semibold text-violet-900 sm:px-4 sm:py-3 sm:text-base">
        <div className="truncate text-left text-violet-800">
          {selectedQuest.quest[language]}
        </div>

        <div className="text-center">
          {t.stage} {currentStageNumber}/{totalStages}
        </div>

        <div className="text-right">🏆 {score}</div>
      </div>

      <div className="mx-auto mt-3 max-w-2xl overflow-hidden rounded-2xl px-1 sm:mt-4">
        <h2 className="mb-2 text-center text-base font-semibold uppercase text-violet-950 sm:text-xl">
          {selectedStage.exhibit[language]}
        </h2>

        <img
          className="h-44 w-full rounded-2xl object-cover shadow-md sm:h-60 md:h-72"
          src={selectedStage.image}
          alt={selectedStage.exhibit[language]}
        />
      </div>

      <div className="mx-auto mt-3 w-full max-w-2xl rounded-3xl bg-white/90 px-4 py-3 text-center shadow-lg backdrop-blur-sm ring-1 ring-white/60 sm:mt-4 sm:px-5">
        <h1 className="text-base font-black leading-snug tracking-tight text-slate-900 sm:text-lg md:text-xl">
          {selectedStage.question[language]}
        </h1>
      </div>

      <div className="mx-auto mt-3 w-full max-w-2xl sm:mt-4">
        <Answers
          options={localizedOptions}
          correctAnswer={correctAnswer}
          selectedAnswer={selectedAnswer}
          isAnswered={isAnswered}
          onAnswerClick={handleAnswerClick}
          miniFact={selectedStage.fact[language]}
          language={language}
        />
      </div>

      <div className="mx-auto mt-3 w-full max-w-2xl sm:mt-4">
        <QuestionTimer
          timeout={30000}
          onTimeout={handleTimeout}
          questionId={selectedStage.id}
          mode="w-full h-3 sm:h-4"
        />
      </div>
    </div>
  );
}