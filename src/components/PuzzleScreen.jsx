import { useEffect, useState } from "react";

const GRID_SIZE = 5;
const TOTAL_TILES = GRID_SIZE * GRID_SIZE;

export default function PuzzleScreen({
  t,
  unlockStep,
  unlockedTiles,
  setUnlockedTiles,
  puzzleImage,
  onNextScan,
}) {
  const [newlyUnlocked, setNewlyUnlocked] = useState([]);
  const [showButton, setShowButton] = useState(false);

  const isPuzzleComplete = unlockedTiles.length === TOTAL_TILES;

  useEffect(() => {
    if (unlockStep > 0) {
      setShowButton(false);

      const timer = setTimeout(() => {
        unlockRandomTiles(5);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [unlockStep]);

  function unlockRandomTiles(count) {
    const allTiles = Array.from({ length: TOTAL_TILES }, (_, i) => i);

    setUnlockedTiles((prev) => {
      const lockedTiles = allTiles.filter((tile) => !prev.includes(tile));

      const shuffled = [...lockedTiles];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      const picked = shuffled.slice(0, count);

      setNewlyUnlocked(picked);

      setTimeout(() => {
        setNewlyUnlocked([]);
        setShowButton(true);
      }, 800);

      return [...prev, ...picked];
    });
  }

  return (
    <div className="flex min-h-screen flex-col items-center gap-12 bg-linear-to-b from-violet-200 to-violet-400">
      <h2 className="py-10 text-2xl font-extrabold text-violet-900">
        {t.unlockImage}
      </h2>

      <div className="grid grid-cols-5 overflow-hidden rounded-2xl shadow-2xl">
        {Array.from({ length: TOTAL_TILES }, (_, index) => {
          const isUnlocked = unlockedTiles.includes(index);
          const isNew = newlyUnlocked.includes(index);

          const row = Math.floor(index / GRID_SIZE);
          const col = index % GRID_SIZE;

          return (
            <div
              key={index}
              className="relative h-20 w-20 overflow-hidden md:h-24 md:w-24"
            >
              <div
                className={`absolute inset-0 bg-cover bg-no-repeat transition-all duration-700 ${
                  isNew ? "scale-125" : "scale-100"
                }`}
                style={{
                  backgroundImage: `url('${puzzleImage}')`,
                  backgroundSize: `${GRID_SIZE * 100}% ${GRID_SIZE * 100}%`,
                  backgroundPosition: `${(col / (GRID_SIZE - 1)) * 100}% ${
                    (row / (GRID_SIZE - 1)) * 100
                  }%`,
                }}
              />

              {!isUnlocked && (
                <>
                  <div className="absolute inset-0 bg-violet-950/45 backdrop-blur-md" />
                  <div className="absolute inset-0 border border-white/10" />
                </>
              )}

              {isUnlocked && (
                <div className="absolute inset-0 border border-white/10" />
              )}
            </div>
          );
        })}
      </div>

      {showButton && !isPuzzleComplete && (
        <button
          onClick={onNextScan}
          className="rounded-xl bg-violet-600 px-6 py-3 font-bold text-white transition hover:bg-violet-500"
        >
          {t.nextScan}
        </button>
      )}
    </div>
  );
}