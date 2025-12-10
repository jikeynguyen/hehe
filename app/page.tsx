"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, Code, Cpu } from "lucide-react";

const THEME = {
  bg: "bg-[#1e1e1e]",
  sidebar: "bg-[#252526]",
  text: "text-[#d4d4d4]",
  keyword: "text-[#569cd6]",
  string: "text-[#ce9178]",
  function: "text-[#dcdcaa]",
  comment: "text-[#6a9955]",
};

const COLORS = [
  "text-red-500",
  "text-green-500",
  "text-yellow-400",
  "text-blue-500",
  "text-purple-500",
  "text-cyan-400",
  "text-white",
];

const LYRICS = [
  "Have yourself a merry little Christmas...",
  "Let your heart be light 💖",
  "From now on...",
  "Our troubles will be out of sight ✨",
  "Merry Christmas to You! 🎄",
];

export default function ChristmasIDE() {
  const [lights, setLights] = useState<number[][]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const initLights = () => {
      const newLights = [];
      for (let i = 0; i < 14; i++) {
        const row = [];
        const width = 2 * i + 1;
        for (let j = 0; j < width; j++) {
          row.push(Math.floor(Math.random() * COLORS.length));
        }
        newLights.push(row);
      }
      setLights(newLights);
    };
    initLights();

    const interval = setInterval(() => {
      setLights((prev) =>
        prev.map((row) =>
          row.map(() => Math.floor(Math.random() * COLORS.length))
        )
      );
    }, 500);

    const cursorInterval = setInterval(() => setCursorVisible((v) => !v), 500);

    return () => {
      clearInterval(interval);
      clearInterval(cursorInterval);
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let charIndex = 0;
    const currentLine = LYRICS[currentLineIndex];
    setDisplayedText("");

    const typeInterval = setInterval(() => {
      if (charIndex < currentLine.length) {
        setDisplayedText(currentLine.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setCurrentLineIndex((prev) => (prev + 1) % LYRICS.length);
          setDisplayedText("");
        }, 3000);
      }
    }, 100);
    return () => clearInterval(typeInterval);
  }, [currentLineIndex, hasStarted]);

  const initializeSystem = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
    setHasStarted(true);
  };

  return (
    <div
      className={`min-h-screen ${THEME.bg} text-slate-300 font-mono flex flex-col items-center justify-center relative overflow-hidden selection:bg-blue-500/30`}
    >
      <audio
        ref={audioRef}
        src="/music1.mp3"
        loop
        crossOrigin="anonymous"
        preload="auto"
      />

      <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden select-none z-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="whitespace-nowrap text-xs"
            style={{ transform: `translateX(${Math.random() * 100}px)` }}
          >
            {`0101010101 010101 function xmas() { return "joy"; } 01010101`}
          </div>
        ))}
      </div>

      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute text-slate-400 opacity-40 select-none"
            style={{
              left: `${Math.random() * 100}vw`,
              top: `-20px`,
              fontSize: `${Math.random() * 20 + 10}px`,
              animation: `fall ${Math.random() * 5 + 5}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            ❄️
          </div>
        ))}
      </div>

      {!hasStarted ? (
        <div className="z-10 flex flex-col items-center justify-center w-full h-full absolute inset-0 bg-black">
          <div className="max-w-md w-full border border-green-800 p-6 rounded bg-black shadow-[0_0_20px_rgba(0,255,0,0.1)]">
            <p className="mb-2 text-green-600">{`> checking_kernel... OK`}</p>
            <p className="mb-2 text-green-600">{`> loading_music_driver (music1.mp3)... OK`}</p>
            <p className="mb-2 text-green-600">{`> detecting_holiday_spirit... FOUND`}</p>
            <p className="mb-6 animate-pulse text-green-500">{`> system_ready. waiting_for_execution...`}</p>

            <button
              onClick={initializeSystem}
              className="w-full bg-green-900/20 hover:bg-green-700/40 text-green-400 border border-green-600/50 py-3 px-4 rounded transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Terminal size={18} />
              <span className="font-bold">$ ./start_christmas.sh</span>
            </button>
          </div>
        </div>
      ) : (
        <div
          className="w-full max-w-4xl bg-[#1e1e1e] rounded-lg shadow-2xl border border-[#333] overflow-hidden flex flex-col md:flex-row relative z-10 mx-2"
          style={{ minHeight: "600px" }}
        >
          <div className="hidden md:flex flex-col w-12 bg-[#252526] text-[#6e7681] text-right py-4 px-3 text-sm select-none border-r border-[#333]">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          <div className="flex-1 p-4 md:p-6 flex flex-col relative">
            <div className="absolute top-0 left-0 right-0 h-9 bg-[#252526] flex items-center px-0 border-b border-[#333]">
              <div className="flex items-center gap-2 text-sm text-white bg-[#1e1e1e] px-4 h-full border-t-2 border-blue-500 border-r border-[#333]">
                <Code size={14} className="text-blue-400" />
                <span>christmas_card.tsx</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center justify-center h-full gap-6">
              <div className="w-full text-left text-sm opacity-60 mb-2 font-mono">
                <span className={THEME.keyword}>import</span>{" "}
                <span className={THEME.text}>{`{ Jikey, Love }`}</span>{" "}
                <span className={THEME.keyword}>from</span>{" "}
                <span className={THEME.string}>"life/2025"</span>;
              </div>

              <div className="flex flex-col items-center select-none transform hover:scale-105 transition-transform duration-500 cursor-cell">
                <div className="text-yellow-300 text-3xl mb-1 animate-pulse">
                  /* ★ */
                </div>
                <div className="flex flex-col items-center leading-[0.8]">
                  {lights.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center">
                      {row.map((colorIndex, charIndex) => (
                        <span
                          key={charIndex}
                          className={`${COLORS[colorIndex]} text-lg md:text-xl font-bold`}
                        >
                          *
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="text-[#8b4513] mt-1 text-sm font-bold">
                  <span>[root]</span>
                </div>
              </div>

              <div className="w-full bg-[#111] rounded p-4 border border-[#333] mt-4 font-mono text-sm md:text-base shadow-inner relative group">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2 border-b border-[#333] pb-1">
                  <div className="flex items-center gap-2">
                    <Terminal size={12} />
                    <span>TERMINAL: Output</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 flex-wrap">
                  <span className="text-green-500 select-none">➜</span>
                  <span className="text-blue-400 select-none">~</span>
                  <span className="text-slate-400">console</span>
                  <span className="text-white">.</span>
                  <span className="text-yellow-300">log</span>(
                  <span className={THEME.string}>"{displayedText}"</span>);
                  {cursorVisible && (
                    <span className="w-2 h-5 bg-slate-400 block ml-1"></span>
                  )}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-6 bg-[#007acc] flex items-center justify-between px-3 text-[10px] text-white select-none z-20">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Cpu size={10} /> MASTER
                  </span>
                  <span>0 Errors</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>
                    Ln {currentLineIndex + 1}, Col {displayedText.length}
                  </span>
                  <span>UTF-8</span>
                  <span>TSX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <style jsx global>{`
        @keyframes fall {
          to {
            transform: translateY(110vh);
          }
        }
      `}</style>
    </div>
  );
}
