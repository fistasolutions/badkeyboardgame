import GameEngine from '@/components/game/GameEngine';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-0 overflow-hidden bg-black">
      <GameEngine />
    </main>
  );
}
