import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "ERR_01: CYBER_DREAM",
    artist: "AI_MODEL_X7",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "ERR_02: NEURAL_GROOVE",
    artist: "DEEP_SYNTH_CORE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "ERR_03: ALGO_PULSE",
    artist: "GENERATIVE_NODE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(currentTrack.url);
      audioRef.current.volume = volume;
    } else {
      audioRef.current.src = currentTrack.url;
    }

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    if (isPlaying) {
      audio.play().catch(e => console.error("Audio play failed:", e));
    }

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
    if (isMuted) setIsMuted(false);
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="w-full bg-black p-4 flex flex-col gap-6">
      <div className="flex flex-col gap-2 border-b-2 border-cyan-400 pb-4">
        <div className="flex justify-between items-end">
          <h3 className="text-magenta-500 font-mono text-xl uppercase truncate glitch" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <span className="text-cyan-400 font-sans text-sm">[{isPlaying ? 'ACTIVE' : 'IDLE'}]</span>
        </div>
        <p className="text-cyan-400 font-sans text-lg uppercase tracking-widest">SRC: {currentTrack.artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="h-4 w-full bg-black border-2 border-magenta-500 relative">
        <div 
          className="h-full bg-cyan-400 transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-black font-mono text-xs mix-blend-difference">
          BUFFER_STATUS: {Math.round(progress)}%
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <button onClick={handlePrev} className="px-4 py-2 bg-black border-2 border-cyan-400 text-cyan-400 font-mono hover:bg-cyan-400 hover:text-black uppercase">
            [PREV]
          </button>
          <button 
            onClick={handlePlayPause} 
            className={`px-6 py-2 border-2 font-mono uppercase ${isPlaying ? 'bg-magenta-500 border-magenta-500 text-black' : 'bg-black border-magenta-500 text-magenta-500 hover:bg-magenta-500 hover:text-black'}`}
          >
            {isPlaying ? '[HALT]' : '[EXEC]'}
          </button>
          <button onClick={handleNext} className="px-4 py-2 bg-black border-2 border-cyan-400 text-cyan-400 font-mono hover:bg-cyan-400 hover:text-black uppercase">
            [NEXT]
          </button>
        </div>

        <div className="flex items-center gap-4 border-t-2 border-cyan-400 pt-4">
          <button onClick={toggleMute} className="text-magenta-500 font-sans text-lg hover:text-cyan-400 uppercase w-16 text-left">
            {isMuted || volume === 0 ? 'MUTED' : 'VOL:'}
          </button>
          <input 
            type="range" 
            min="0" max="1" step="0.01" 
            value={isMuted ? 0 : volume} 
            onChange={handleVolumeChange}
            className="flex-1 h-2 bg-black border border-cyan-400 appearance-none cursor-pointer accent-magenta-500"
          />
        </div>
      </div>
    </div>
  );
}
