
import GameCanvas from "@/components/game/GameCanvas";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#202a36] p-4">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 text-2xl font-bold text-white">
          Pixel Town
        </h1>

        <GameCanvas />
      </div>
    </main>
  );
}
