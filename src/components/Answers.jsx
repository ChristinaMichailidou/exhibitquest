import { useState, useEffect } from "react";

export default function Answers({
  options,
  correctAnswer,
  selectedAnswer,
  isAnswered,
  onAnswerClick,
  miniFact,
  language,
}) {
  const [showPopUp, setShowPopUp] = useState(false);
  const [isCorrectPopUp, setIsCorrectPopUp] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState([]);

  useEffect(() => {
    const shuffled = [...options];
    shuffled.sort(() => Math.random() - 0.5);
    setShuffledOptions(shuffled);
  }, [options]);

  const buttonColors = [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
  ];

  function handleClick(option) {
    const isCorrect = option === correctAnswer;

    onAnswerClick(option);
    setIsCorrectPopUp(isCorrect);
    setShowPopUp(true);

    setTimeout(() => {
      setShowPopUp(false);
    }, 3500);
  }

  return (
    <>
      {showPopUp && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div
            className={`rounded-2xl px-8 py-6 text-center text-black shadow-2xl ${
              isCorrectPopUp
                ? "bg-green-300 shadow-black"
                : "bg-red-300 shadow-black"
            }`}
          >
            <p className="text-2xl font-extrabold">
              {isCorrectPopUp
                ? language === "en"
                  ? "You won 150 points 💪🏼!"
                  : "Κέρδισες 150 πόντους 💪🏼!"
                : language === "en"
                ? "Wrong answer!"
                : "Λάθος απάντηση!"}
            </p>

            <p className="mt-3 text-sm font-medium">
              {language === "en" ? "Mini fact" : "Mini fact"}: {miniFact}
            </p>
          </div>
        </div>
      )}

      <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-4">
        {shuffledOptions.map((option, index) => {
          let colorClasses = "";
          let stateClasses = "";

          if (isAnswered) {
            stateClasses = "pointer-events-none cursor-default";

            if (option === correctAnswer) {
              colorClasses =
                "bg-green-500 ring-4 ring-green-300 shadow-[0_0_20px_#22c55e,0_0_40px_#22c55e,0_0_60px_#22c55e]";
            } else if (option === selectedAnswer) {
              colorClasses =
                "bg-red-500 ring-4 ring-red-300 shadow-[0_0_20px_#ef4444,0_0_40px_#ef4444,0_0_60px_#ef4444]";
            } else {
              colorClasses = `${buttonColors[index]} opacity-50`;
            }
          } else {
            colorClasses = buttonColors[index];
            stateClasses =
              "cursor-pointer hover:scale-105 hover:brightness-110";
          }

          return (
            <button
              key={option}
              onClick={() => handleClick(option)}
              disabled={isAnswered}
              className={`min-h-22 rounded-2xl px-4 py-10 text-lg font-extrabold text-white transition ${colorClasses} ${stateClasses}`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </>
  );
}