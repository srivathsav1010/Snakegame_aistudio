/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-cyan-400 flex flex-col items-center justify-center p-4 overflow-hidden relative selection:bg-magenta-500 selection:text-black bg-static crt-flicker">
      <div className="scanline"></div>
      
      {/* Header */}
      <header className="mb-8 text-center z-10 screen-tear">
        <h1 className="glitch text-3xl md:text-5xl font-mono mb-2" data-text="SYS.OP(SNAKE_BEATS)">
          SYS.OP(SNAKE_BEATS)
        </h1>
        <p className="text-magenta-500 font-sans text-xl tracking-[0.3em] uppercase border-b-2 border-cyan-400 inline-block pb-1">
          [UNAUTHORIZED_ACCESS_DETECTED]
        </p>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-col xl:flex-row items-start justify-center gap-8 z-10 w-full max-w-6xl">
        {/* Game Container */}
        <div className="flex-1 flex justify-center w-full border-4 border-cyan-400 p-1 relative bg-black shadow-[8px_8px_0px_#ff00ff]">
          <div className="absolute top-0 left-0 bg-cyan-400 text-black font-mono text-xs px-2 py-1 -translate-y-full border-t-4 border-l-4 border-r-4 border-cyan-400">
            EXEC_MODULE: SNAKE.EXE
          </div>
          <SnakeGame onScoreChange={setScore} />
        </div>

        {/* Side Panel / Player Container */}
        <div className="flex flex-col gap-8 w-full max-w-md xl:w-96">
          {/* Score Display (Large) */}
          <div className="hidden xl:flex flex-col items-start justify-center border-4 border-magenta-500 p-4 relative bg-black shadow-[8px_8px_0px_#00ffff]">
            <div className="absolute top-0 left-0 bg-magenta-500 text-black font-mono text-xs px-2 py-1 -translate-y-full border-t-4 border-l-4 border-r-4 border-magenta-500">
              MEM_ALLOC: SCORE_DATA
            </div>
            <h2 className="text-cyan-400 font-sans text-2xl tracking-widest mb-2 uppercase">DATA_COLLECTED:</h2>
            <div className="text-4xl font-mono text-magenta-500 glitch" data-text={score.toString().padStart(5, '0')}>
              {score.toString().padStart(5, '0')}
            </div>
          </div>

          {/* Music Player */}
          <div className="border-4 border-cyan-400 p-1 relative bg-black shadow-[8px_8px_0px_#ff00ff]">
            <div className="absolute top-0 left-0 bg-cyan-400 text-black font-mono text-xs px-2 py-1 -translate-y-full border-t-4 border-l-4 border-r-4 border-cyan-400">
              EXEC_MODULE: AUDIO_STREAM
            </div>
            <MusicPlayer />
          </div>
        </div>
      </main>
    </div>
  );
}
