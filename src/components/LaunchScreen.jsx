export default function LaunchScreen( {t} ) {
  
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-linear-to-b from-violet-950 to-black/20 text-white">
      <div className="animate-pulse text-center">
        <h1 className="text-3xl font-bold tracking-wide">{t.starting}</h1>
      </div>

      <div className="mt-8 flex gap-2">
        <span className="h-3 w-3 animate-bounce rounded-full bg-white/80 [animation-delay:-0.3s]" />
        <span className="h-3 w-3 animate-bounce rounded-full bg-white/80 [animation-delay:-0.15s]" />
        <span className="h-3 w-3 animate-bounce rounded-full bg-white/80" />
      </div>
    </div>
  );
}