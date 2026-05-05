import { useState } from "react";

export default function RulesModal({ language, t, onClose, onStart }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const rulesSlidesByLanguage = {
    el: [
      {
        title: "Κανόνες παιχνιδιού",
        text: "Είστε έτοιμοι να ξεκινήσετε την περιπέτεια σας; Ακολουθήστε τους παρακάτω κανόνες για να απολαύσετε το παιχνίδι στο έπακρο!",
      },
      {
        title: "Πώς παίζεται",
        text: "Σκάναρε το QR code σε κάθε έκθεμα και απάντησε σωστά στις ερωτήσεις για να προχωρήσεις.",
      },
      {
        title: "Στόχος",
        text: "Ολοκλήρωσε όλα τα στάδια της αποστολής και συγκέντρωσε όσο το δυνατόν περισσότερους πόντους.",
      },
    ],
    en: [
      {
        title: "Game Rules",
        text: "Are you ready to begin your adventure? Follow the rules below to enjoy the game to the fullest!",
      },
      {
        title: "How to Play",
        text: "Scan the QR code at each exhibit and answer the questions correctly to move forward.",
      },
      {
        title: "Goal",
        text: "Complete all mission stages and collect as many points as possible.",
      },
    ],
  };

  const rulesSlides =
    rulesSlidesByLanguage[language] || rulesSlidesByLanguage.el;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xl font-bold text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
          aria-label={t.close}
        >
          ×
        </button>

        <p className="mb-3 text-sm font-semibold text-violet-600">
          {currentSlide + 1} / {rulesSlides.length}
        </p>

        <h2 className="mb-4 text-3xl font-bold text-violet-800">
          {rulesSlides[currentSlide].title}
        </h2>

        <p className="mb-8 text-slate-700">{rulesSlides[currentSlide].text}</p>

        <div className="flex justify-center gap-3">
          {currentSlide > 0 && (
            <button
              onClick={() => setCurrentSlide(currentSlide - 1)}
              className="rounded-2xl bg-slate-200 px-5 py-3 font-semibold text-slate-800 transition hover:bg-slate-300"
            >
              {t.previous}
            </button>
          )}

          {currentSlide < rulesSlides.length - 1 ? (
            <button
              onClick={() => setCurrentSlide(currentSlide + 1)}
              className="rounded-2xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-500"
            >
              {t.next}
            </button>
          ) : (
            <button
              onClick={onStart}
              className="rounded-2xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:scale-105 hover:bg-violet-500"
            >
              {t.ready}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}