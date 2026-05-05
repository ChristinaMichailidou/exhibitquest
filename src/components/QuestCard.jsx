export default function QuestCard({
  language,
  t,
  title,
  image,
  difficulty,
  stagesCount,
  onSelect,
  isSelected,
}) {

  const titleText = title?.[language] || title?.el || "—";

  return (
    <button
      onClick={onSelect}
      className={
        "w-full max-w-sm overflow-hidden rounded-2xl shadow-md transition hover:scale-105 hover:shadow-xl " +
        (isSelected ? "bg-yellow-100" : "bg-yellow-50")
      }
    >
      <img src={image} alt={titleText} className="h-48 w-full object-contain p-2" />

      <div className="p-4 text-left">
        <h3 className="text-xl font-bold text-gray-800">{titleText}</h3>
        <p className="mt-2 text-sm text-gray-700">
          {t.difficulty}:{" "}
          {"⭐".repeat(
            difficulty === "Εύκολο" ? 1 : difficulty === "Μεσαίο" ? 2 : 3,
          ) +
            "(" +
            difficulty +
            ")"}
        </p>
        <p className="text-sm text-gray-600">
          {t.stages}: {stagesCount}
        </p>
      </div>
    </button>
  );
}
