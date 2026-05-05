const avatarOptions = [
  "/images/avatars/avatar1.png",
  "/images/avatars/avatar2.png",
  "/images/avatars/avatar3.png",
  "/images/avatars/avatar4.png",
  "/images/avatars/avatar5.png",
  "/images/avatars/avatar6.png",
];

export default function AvatarModal({
  t,
  isOpen,
  selectedAvatar,
  onSelect,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <h2 className="text-center text-2xl font-bold text-violet-900">
          {t.chooseAvatar}
        </h2>

        <div className="mt-6 grid grid-cols-3 gap-4">
          {avatarOptions.map((avatar) => {
            const isSelected = selectedAvatar === avatar;

            return (
              <button
                key={avatar}
                onClick={() => onSelect(avatar)}
                className={`rounded-2xl p-2 transition hover:scale-105 ${
                  isSelected
                    ? "bg-violet-100 ring-4 ring-violet-500"
                    : "bg-slate-100"
                }`}
              >
                <img
                  src={avatar}
                  alt="avatar"
                  className="mx-auto h-20 w-20 rounded-xl object-cover"
                />
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={onClose}
            className="rounded-2xl bg-violet-700 px-5 py-3 font-bold text-white transition hover:bg-violet-600"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}