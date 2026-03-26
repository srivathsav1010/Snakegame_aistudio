import React, { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION: Direction = 'RIGHT';
const GAME_SPEED = 100;

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

export default function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 10 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const directionRef = useRef(direction);
  directionRef.current = direction;

  useEffect(() => {
    onScoreChange(score);
  }, [score, onScoreChange]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault();
    }

    if (['ArrowUp', 'w', 'W'].includes(e.key) && directionRef.current !== 'DOWN') setDirection('UP');
    if (['ArrowDown', 's', 'S'].includes(e.key) && directionRef.current !== 'UP') setDirection('DOWN');
    if (['ArrowLeft', 'a', 'A'].includes(e.key) && directionRef.current !== 'RIGHT') setDirection('LEFT');
    if (['ArrowRight', 'd', 'D'].includes(e.key) && directionRef.current !== 'LEFT') setDirection('RIGHT');
    if (e.key === ' ') setIsPaused(p => !p);
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (directionRef.current) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [direction, food, gameOver, isPaused, onScoreChange]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 15, y: 10 });
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  return (
    <div className="w-full flex flex-col items-center bg-black p-4">
      <div className="flex justify-between w-full mb-2 px-2 border-b-2 border-magenta-500 pb-2">
        <h2 className="text-cyan-400 font-sans text-xl uppercase tracking-widest">SECTOR_GRID</h2>
        <div className="text-magenta-500 font-mono text-xl xl:hidden">
          {score.toString().padStart(4, '0')}
        </div>
      </div>

      <div 
        className={`relative bg-black border-2 ${gameOver ? 'border-red-600' : 'border-cyan-400'} overflow-hidden`}
        style={{ width: GRID_SIZE * 20, height: GRID_SIZE * 20 }}
      >
        {/* Grid Lines */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'linear-gradient(#00ffff 1px, transparent 1px), linear-gradient(90deg, #00ffff 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>

        {/* Food */}
        <div 
          className="absolute bg-magenta-500"
          style={{
            width: 20, height: 20,
            left: food.x * 20, top: food.y * 20,
            boxShadow: '0 0 10px #ff00ff'
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute ${isHead ? 'bg-white' : 'bg-cyan-400'}`}
              style={{
                width: 20, height: 20,
                left: segment.x * 20, top: segment.y * 20,
                border: '1px solid #000'
              }}
            />
          );
        })}

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 screen-tear">
            <h3 className="text-magenta-500 font-mono text-3xl mb-4 text-center uppercase glitch" data-text="FATAL_ERR">FATAL_ERR</h3>
            <p className="text-cyan-400 font-sans text-xl mb-6 tracking-widest">DATA_LOST: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-2 bg-magenta-500 text-black font-mono text-xl hover:bg-cyan-400 hover:text-black transition-colors uppercase border-2 border-black"
            >
              [REBOOT]
            </button>
          </div>
        )}

        {/* Paused Overlay */}
        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
            <h3 className="text-cyan-400 font-mono text-2xl uppercase glitch" data-text="SYS_PAUSED">SYS_PAUSED</h3>
          </div>
        )}
      </div>
      
      <div className="mt-4 text-magenta-500 font-sans text-lg text-center uppercase tracking-widest">
        INPUT: [W,A,S,D] | HALT: [SPACE]
      </div>
    </div>
  );
}
