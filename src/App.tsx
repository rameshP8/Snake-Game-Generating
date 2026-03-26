import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Terminal } from 'lucide-react';

// --- Constants ---
const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 100;

const TRACKS = [
  { id: 1, title: "ERR_01: NEON_DECAY", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "ERR_02: CYBER_VOID", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "ERR_03: SYNTH_CORRUPTION", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

// --- Types ---
type Point = { x: number; y: number };

// --- Main App ---
export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[var(--color-black)] relative crt-flicker">
      <div className="static-noise"></div>
      <div className="scanline"></div>

      <div className="z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-8">
        {/* Left/Top: Music Player */}
        <div className="lg:col-span-1 w-full">
          <MusicPlayer />
        </div>

        {/* Center/Right: Snake Game */}
        <div className="lg:col-span-2 w-full flex flex-col items-center">
          <h1 className="text-6xl md:text-8xl font-black mb-2 glitch tracking-widest text-center" data-text="SNAKE.EXE">
            SNAKE.EXE
          </h1>
          <div className="text-[var(--color-magenta)] text-xl mb-8 animate-pulse">SYSTEM_STATUS: COMPROMISED</div>
          <SnakeGame />
        </div>
      </div>
    </div>
  );
}

function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play prevented:", e));
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="glitch-border p-6 flex flex-col gap-6 relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-magenta)] animate-pulse"></div>
      
      <div className="flex items-center gap-3 border-b-2 border-[var(--color-cyan)] pb-4">
        <Terminal className="w-6 h-6 text-[var(--color-magenta)]" />
        <h2 className="text-2xl font-bold text-[var(--color-cyan)] tracking-widest">AUDIO_UPLINK</h2>
      </div>

      <div className="flex flex-col gap-2">
        <div className="text-sm text-[var(--color-magenta)] tracking-widest">&gt;&gt; ACTIVE_STREAM</div>
        <div className="text-2xl font-bold text-white truncate bg-[var(--color-black)] p-2 border border-[var(--color-cyan)]">
          {currentTrack.title}
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded}
        loop={false}
      />

      <div className="flex items-center justify-center gap-6 mt-2">
        <button onClick={prevTrack} className="p-2 text-[var(--color-cyan)] hover:text-[var(--color-magenta)] hover:scale-110 transition-transform">
          <SkipBack className="w-8 h-8" />
        </button>
        <button 
          onClick={togglePlay} 
          className="p-4 border-2 border-[var(--color-cyan)] text-[var(--color-cyan)] hover:bg-[var(--color-cyan)] hover:text-black transition-colors shadow-[4px_4px_0_var(--color-magenta)] active:translate-y-1 active:translate-x-1 active:shadow-[0_0_0_var(--color-magenta)]"
        >
          {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
        </button>
        <button onClick={nextTrack} className="p-2 text-[var(--color-cyan)] hover:text-[var(--color-magenta)] hover:scale-110 transition-transform">
          <SkipForward className="w-8 h-8" />
        </button>
      </div>

      <div className="flex items-center gap-3 mt-4 border border-[var(--color-cyan)] p-2 bg-[var(--color-black)]">
        <button onClick={() => setIsMuted(!isMuted)} className="text-[var(--color-magenta)] hover:text-white">
          {isMuted || volume === 0 ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            setIsMuted(false);
          }}
          className="w-full h-2 bg-[var(--color-gray)] appearance-none cursor-pointer accent-[var(--color-cyan)] border border-[var(--color-cyan)]"
        />
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <div className="text-sm text-[var(--color-magenta)] tracking-widest mb-2">&gt;&gt; AVAILABLE_STREAMS</div>
        {TRACKS.map((track, idx) => (
          <button
            key={track.id}
            onClick={() => {
              setCurrentTrackIndex(idx);
              setIsPlaying(true);
            }}
            className={`text-left text-lg p-2 border transition-colors ${
              idx === currentTrackIndex 
                ? 'bg-[var(--color-cyan)] text-black border-[var(--color-cyan)]' 
                : 'text-[var(--color-cyan)] border-transparent hover:border-[var(--color-magenta)] hover:bg-[var(--color-gray)]'
            }`}
          >
            [{idx + 1}] {track.title}
          </button>
        ))}
      </div>
    </div>
  );
}

function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const directionRef = useRef(direction);
  
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && hasStarted && !gameOver) {
        setIsPaused(prev => !prev);
        return;
      }

      if (!hasStarted || isPaused || gameOver) return;

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, isPaused, gameOver]);

  useEffect(() => {
    if (!hasStarted || isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); 
        }

        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [hasStarted, isPaused, gameOver, food, generateFood, highScore]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg">
      {/* Score Board */}
      <div className="flex justify-between w-full px-6 py-4 glitch-border-magenta">
        <div className="flex flex-col">
          <span className="text-sm text-[var(--color-cyan)] tracking-widest">&gt;&gt; DATA_COLLECTED</span>
          <span className="text-4xl font-bold text-white">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-sm text-[var(--color-magenta)] tracking-widest">&gt;&gt; MAX_DATA</span>
          <span className="text-4xl font-bold text-white">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative p-2 glitch-border bg-[var(--color-black)]">
        <div 
          className="grid gap-[1px] bg-[var(--color-gray)]"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(100vw - 4rem, 450px)',
            height: 'min(100vw - 4rem, 450px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-full h-full ${
                  isSnakeHead ? 'bg-[var(--color-magenta)]' :
                  isSnakeBody ? 'bg-[var(--color-cyan)] opacity-80' :
                  isFood ? 'bg-[var(--color-magenta)] animate-ping' :
                  'bg-[var(--color-black)]'
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(!hasStarted || gameOver || isPaused) && (
          <div className="absolute inset-0 bg-[var(--color-black)]/80 flex flex-col items-center justify-center z-20 border-4 border-[var(--color-magenta)]">
            {!hasStarted ? (
              <div className="text-center flex flex-col items-center">
                <h3 className="text-4xl font-bold text-[var(--color-cyan)] mb-6 glitch" data-text="AWAITING_INPUT">AWAITING_INPUT</h3>
                <button 
                  onClick={resetGame}
                  className="px-8 py-4 bg-[var(--color-gray)] border-2 border-[var(--color-cyan)] text-[var(--color-cyan)] text-2xl font-bold hover:bg-[var(--color-cyan)] hover:text-black transition-none cursor-pointer uppercase shadow-[4px_4px_0_var(--color-magenta)] active:translate-y-1 active:translate-x-1 active:shadow-[0_0_0_var(--color-magenta)]"
                >
                  EXECUTE
                </button>
              </div>
            ) : gameOver ? (
              <div className="text-center flex flex-col items-center">
                <h3 className="text-5xl font-black text-[var(--color-magenta)] mb-2 glitch" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h3>
                <p className="text-[var(--color-cyan)] mb-8 text-2xl">ERR_CODE: {score}</p>
                <button 
                  onClick={resetGame}
                  className="px-8 py-4 bg-[var(--color-gray)] border-2 border-[var(--color-magenta)] text-[var(--color-magenta)] text-2xl font-bold hover:bg-[var(--color-magenta)] hover:text-black transition-none cursor-pointer uppercase shadow-[-4px_4px_0_var(--color-cyan)] active:translate-y-1 active:translate-x-[-1px] active:shadow-[0_0_0_var(--color-cyan)]"
                >
                  REBOOT
                </button>
              </div>
            ) : isPaused ? (
              <div className="text-center flex flex-col items-center">
                <h3 className="text-4xl font-bold text-white mb-8 glitch" data-text="PROCESS_SUSPENDED">PROCESS_SUSPENDED</h3>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-8 py-4 bg-[var(--color-gray)] border-2 border-[var(--color-cyan)] text-[var(--color-cyan)] text-2xl font-bold hover:bg-[var(--color-cyan)] hover:text-black transition-none cursor-pointer uppercase shadow-[4px_4px_0_var(--color-magenta)] active:translate-y-1 active:translate-x-1 active:shadow-[0_0_0_var(--color-magenta)]"
                >
                  RESUME_PROCESS
                </button>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Controls Help */}
      <div className="text-center text-[var(--color-magenta)] text-lg flex gap-8 border border-[var(--color-cyan)] p-2 bg-[var(--color-black)]">
        <span>INPUT: [W A S D]</span>
        <span>INTERRUPT: [SPACE]</span>
      </div>
    </div>
  );
}
