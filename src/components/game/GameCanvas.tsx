
"use client";

import { useEffect, useRef } from "react";
import type Phaser from "phaser";

export default function GameCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let game: Phaser.Game | undefined;
    let cancelled = false;

    async function startGame() {
      const { createGame } = await import("@/game/createGame");

      if (cancelled || !containerRef.current) return;

      game = createGame(containerRef.current);
    }

    startGame();

    return () => {
      cancelled = true;
      game?.destroy(true);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden rounded-lg"
    />
  );
}
