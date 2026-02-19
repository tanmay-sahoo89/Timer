import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Zap, Settings } from "lucide-react";

function App() {
  // Timer duration and remaining time
  const [setDuration, setSetDuration] = useState<number>(0); // Total seconds to countdown from
  const [remaining, setRemaining] = useState<number>(0); // Seconds remaining

  // Timer state
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Edit modal state
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [editMinutes, setEditMinutes] = useState<string>("");
  const [editSeconds, setEditSeconds] = useState<string>("");
  const [editError, setEditError] = useState<string>("");

  // Interval reference
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate progress percentage (0-100%)
  const calculateProgress = (): number => {
    if (setDuration === 0) return 0;
    return ((setDuration - remaining) / setDuration) * 100;
  };

  // Validate timer input
  const validateTimerInput = (): boolean => {
    const minutes = parseInt(editMinutes) || 0;
    const seconds = parseInt(editSeconds) || 0;

    if (seconds > 59 || seconds < 0) {
      setEditError("Seconds must be between 0 and 59");
      return false;
    }

    if (minutes < 0) {
      setEditError("Minutes cannot be negative");
      return false;
    }

    if (minutes === 0 && seconds === 0) {
      setEditError("Please set a valid duration");
      return false;
    }

    setEditError("");
    return true;
  };

  // Open edit modal
  const handleOpenEdit = () => {
    if (isRunning) return;

    if (setDuration > 0) {
      const mins = Math.floor(setDuration / 60);
      const secs = setDuration % 60;
      setEditMinutes(mins.toString());
      setEditSeconds(secs.toString());
    } else {
      setEditMinutes("");
      setEditSeconds("");
    }

    setShowEditModal(true);
    setEditError("");
  };

  // Close edit modal without saving
  const handleCloseEdit = () => {
    setShowEditModal(false);
    setEditMinutes("");
    setEditSeconds("");
    setEditError("");
  };

  // Confirm and set timer duration
  const handleConfirmEdit = () => {
    if (!validateTimerInput()) {
      return;
    }

    const minutes = parseInt(editMinutes) || 0;
    const seconds = parseInt(editSeconds) || 0;
    const totalSeconds = minutes * 60 + seconds;

    setSetDuration(totalSeconds);
    setRemaining(totalSeconds);
    setIsRunning(false);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    setShowEditModal(false);
    setEditMinutes("");
    setEditSeconds("");
    setEditError("");
  };

  // Start or resume timer
  const handleStart = () => {
    if (setDuration === 0) {
      alert("Please set a timer duration first using the EDIT button");
      return;
    }

    if (remaining === 0) {
      setRemaining(setDuration);
    }

    setIsRunning(true);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Pause timer
  const handlePause = () => {
    setIsRunning(false);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  // Reset timer to set duration
  const handleReset = () => {
    setIsRunning(false);
    setRemaining(setDuration);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center p-8 relative overflow-hidden">
      {/* Animated background elements - Cyan and Purple */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-64 h-64 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-400 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Circuit pattern overlay - Cyan neon grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 50px, #06b6d4 50px, #06b6d4 51px),
                         repeating-linear-gradient(90deg, transparent, transparent 50px, #06b6d4 50px, #06b6d4 51px)`,
        }}
      ></div>

      <div className="relative z-10 w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap
              className="w-10 h-10 text-cyan-400 animate-pulse"
              strokeWidth={2.5}
            />
            <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400">
              SYNAPSE SHOWDOWN
            </h1>
            <Zap
              className="w-10 h-10 text-purple-400 animate-pulse"
              strokeWidth={2.5}
            />
          </div>
          <p className="text-cyan-300 text-xl font-semibold tracking-wider mb-2">
            AIML QUIZ CHAMPIONSHIP
          </p>

          {/* Event Details */}
          <div className="bg-slate-900/50 backdrop-blur-md rounded-lg p-4 mb-6 border border-cyan-500/30 max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="text-cyan-400">
                <div className="font-semibold">DATE</div>
                <div className="text-cyan-300">20th February 2026</div>
              </div>
              <div className="text-purple-400">
                <div className="font-semibold">TIME</div>
                <div className="text-purple-300">2:30 PM – 5:10 PM</div>
              </div>
              <div className="text-cyan-400">
                <div className="font-semibold">VENUE</div>
                <div className="text-cyan-300">4215 Seminar Hall</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500"></div>
            <p className="text-cyan-400 text-sm tracking-widest">
              WHERE INTELLIGENCE MEETS COMPETITION
            </p>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-500"></div>
          </div>
        </div>

        {/* Timer Card */}
        <div className="relative">
          {/* Glow effect - Cyan and Purple */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl blur-xl opacity-30"></div>

          <div className="relative bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-3xl p-12 border-2 border-cyan-500/30 shadow-2xl shadow-cyan-500/50">
            {/* Progress bar */}
            <div className="mb-8">
              <div className="bg-slate-700/50 rounded-full h-6 overflow-hidden border-2 border-cyan-500/30 shadow-inner">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 transition-all duration-1000 ease-linear shadow-lg shadow-cyan-500/50"
                  style={{ width: `${calculateProgress()}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-2 px-1">
                <span className="text-xs text-cyan-400/60">START</span>
                <span className="text-xs text-cyan-400/60">COMPLETE</span>
              </div>
            </div>

            {/* Timer Display */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-16 mb-8 border border-cyan-500/20 shadow-inner relative overflow-hidden">
              {/* Digital grid background */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(#06b6d4 1px, transparent 1px),
                                 linear-gradient(90deg, #06b6d4 1px, transparent 1px)`,
                  backgroundSize: "20px 20px",
                }}
              ></div>

              <div className="relative flex items-center justify-center gap-8">
                <div className="text-center">
                  <div className="text-9xl font-bold tabular-nums tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 via-cyan-400 to-purple-500 drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                    {String(minutes).padStart(2, "0")}
                  </div>
                  <div className="text-cyan-400 text-sm font-semibold tracking-widest mt-2">
                    MINUTES
                  </div>
                </div>

                <div className="text-9xl font-bold text-cyan-500 animate-pulse">
                  :
                </div>

                <div className="text-center">
                  <div className="text-9xl font-bold tabular-nums tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 via-cyan-400 to-purple-500 drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                    {String(seconds).padStart(2, "0")}
                  </div>
                  <div className="text-cyan-400 text-sm font-semibold tracking-widest mt-2">
                    SECONDS
                  </div>
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-500"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-purple-500"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-purple-500"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-500"></div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6 mb-8 flex-wrap">
              {/* EDIT Button */}
              <button
                onClick={handleOpenEdit}
                disabled={isRunning}
                className={`group flex items-center gap-3 px-10 py-5 rounded-xl font-bold text-lg transition-all duration-300 ${
                  isRunning
                    ? "bg-slate-700/50 text-slate-500 cursor-not-allowed opacity-50 border-2 border-slate-600/30"
                    : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/50 hover:scale-105 hover:shadow-xl"
                }`}
              >
                <Settings className="w-6 h-6" />
                <span>EDIT</span>
              </button>

              {/* START/PAUSE Button */}
              {!isRunning ? (
                <button
                  onClick={handleStart}
                  className="group flex items-center gap-3 px-10 py-5 rounded-xl font-bold text-lg bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-cyan-300 text-slate-950 transition-all duration-300 shadow-lg shadow-cyan-500/50 hover:scale-105 hover:shadow-xl"
                >
                  <Play className="w-6 h-6" fill="currentColor" />
                  <span>START</span>
                </button>
              ) : (
                <button
                  onClick={handlePause}
                  className="group flex items-center gap-3 px-10 py-5 rounded-xl font-bold text-lg bg-gradient-to-r from-purple-500 to-purple-400 hover:from-purple-400 hover:to-purple-300 text-slate-950 transition-all duration-300 shadow-lg shadow-purple-500/50 hover:scale-105 hover:shadow-xl"
                >
                  <Pause className="w-6 h-6" fill="currentColor" />
                  <span>PAUSE</span>
                </button>
              )}

              {/* RESET Button */}
              <button
                onClick={handleReset}
                className="group flex items-center gap-3 px-10 py-5 rounded-xl font-bold text-lg bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-purple-400 border-2 border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 shadow-lg hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
              >
                <RotateCcw className="w-6 h-6" />
                <span>RESET</span>
              </button>
            </div>

            {/* Tech decorative elements */}
            <div className="absolute -top-6 left-1/4 w-12 h-12 border-2 border-cyan-500/30 rotate-45"></div>
            <div className="absolute -bottom-6 right-1/4 w-12 h-12 border-2 border-purple-500/30 rotate-45"></div>
          </div>
        </div>

        {/* Edit Modal */}
        {showEditModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-slate-900 border-2 border-cyan-400/50 rounded-lg p-8 shadow-2xl shadow-cyan-500/50 w-96">
              {/* Title */}
              <h2 className="text-2xl font-bold text-cyan-400 mb-6 text-center tracking-widest">
                SET TIMER
              </h2>

              {/* Input Fields */}
              <div className="flex justify-center items-center gap-4 mb-8">
                {/* Minutes Input */}
                <div className="flex flex-col items-center">
                  <input
                    type="number"
                    min="0"
                    max="999"
                    placeholder="00"
                    value={editMinutes}
                    onChange={(e) => setEditMinutes(e.target.value)}
                    className="w-20 h-20 text-center bg-slate-800 border-2 border-cyan-400 text-cyan-400 text-3xl font-bold rounded focus:outline-none focus:border-purple-400 focus:shadow-lg focus:shadow-purple-500/50"
                  />
                  <label className="text-cyan-400 text-sm mt-2 uppercase font-semibold">
                    Minutes
                  </label>
                </div>

                {/* Colon separator */}
                <span className="text-cyan-400 text-4xl font-bold mb-6">:</span>

                {/* Seconds Input */}
                <div className="flex flex-col items-center">
                  <input
                    type="number"
                    min="0"
                    max="59"
                    placeholder="00"
                    value={editSeconds}
                    onChange={(e) => setEditSeconds(e.target.value)}
                    className="w-20 h-20 text-center bg-slate-800 border-2 border-cyan-400 text-cyan-400 text-3xl font-bold rounded focus:outline-none focus:border-purple-400 focus:shadow-lg focus:shadow-purple-500/50"
                  />
                  <label className="text-cyan-400 text-sm mt-2 uppercase font-semibold">
                    Seconds
                  </label>
                </div>
              </div>

              {/* Error Message */}
              {editError && (
                <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-2 rounded mb-6 text-sm text-center">
                  {editError}
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleConfirmEdit}
                  className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg shadow-lg shadow-cyan-500/50 transition-all hover:scale-105"
                >
                  CONFIRM
                </button>
                <button
                  onClick={handleCloseEdit}
                  className="px-6 py-3 border-2 border-gray-500 text-gray-400 hover:bg-gray-500/10 font-bold rounded-lg transition-all"
                >
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-cyan-400/60 text-sm tracking-widest">
            // AIML QUIZ CHAMPIONSHIP TIMER
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
