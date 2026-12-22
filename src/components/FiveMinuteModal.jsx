import { useEffect, useState } from 'react';
import { CloseIcon, TimerIcon } from './Icons.jsx';

const FIVE_MINUTES = 5 * 60;

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function FiveMinuteModal({ item, onClose }) {
  const [secondsLeft, setSecondsLeft] = useState(FIVE_MINUTES);
  const [isRunning, setIsRunning] = useState(false);

  // Reset the timer whenever a new task is opened in Five-Minute Mode.
  useEffect(() => {
    setSecondsLeft(FIVE_MINUTES);
    setIsRunning(false);
  }, [item]);

  useEffect(() => {
    if (!isRunning) return undefined;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  if (!item) return null;

  const progress = ((FIVE_MINUTES - secondsLeft) / FIVE_MINUTES) * 100;
  const isFinished = secondsLeft === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Five-Minute Mode"
    >
      <div className="animate-dose-in w-full max-w-md rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] shadow-xl p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#f1effd] dark:bg-[#6d5ce7]/20 text-[#5b4bd6] dark:text-[#bfb6fc] text-xs font-medium">
            <TimerIcon className="w-3.5 h-3.5" />
            Five-Minute Mode
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit Five-Minute Mode"
            className="p-1 rounded-lg text-[#686672] hover:bg-[#f3f1ec] dark:hover:bg-[#26262f] cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5">
          <p className="text-xs text-[#686672] dark:text-[#9a98a5]">
            {item.context || 'Original task'}
          </p>
          <p className="mt-0.5 text-sm text-[#686672] dark:text-[#9a98a5] line-through">
            {item.title}
          </p>

          <div className="mt-4 rounded-xl bg-[#f8f7f4] dark:bg-[#22222a] border border-[#ece9e2] dark:border-[#30303b] p-4">
            <p className="text-[11px] font-medium uppercase tracking-wide text-[#5b4bd6] dark:text-[#bfb6fc]">
              Just start here
            </p>
            <p className="mt-1.5 text-[15px] font-medium text-[#1e1d22] dark:text-[#f3f2f5] leading-relaxed">
              {item.action}
            </p>
          </div>
        </div>

        {/* Countdown display */}
        <div className="mt-6 text-center">
          <p className="text-5xl font-semibold tracking-tight tabular-nums text-[#1e1d22] dark:text-[#f3f2f5]">
            {formatTime(secondsLeft)}
          </p>
          <p className="mt-1.5 text-xs text-[#686672] dark:text-[#9a98a5]">
            {isFinished
              ? 'Five minutes done. You can stop here or keep going if it feels easy.'
              : 'You only need to try for five minutes. Stopping afterwards is allowed.'}
          </p>

          <div className="mt-4 w-full h-1.5 rounded-full bg-[#efede8] dark:bg-[#262630] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#6d5ce7] dark:bg-[#8b7cf6] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center justify-center gap-3">
          {!isFinished ? (
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-[#6d5ce7] text-white hover:bg-[#5b4bd6] transition-colors cursor-pointer"
            >
              {isRunning ? 'Pause' : secondsLeft < FIVE_MINUTES ? 'Resume' : 'Start 5 minutes'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSecondsLeft(FIVE_MINUTES)}
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-[#eaf6f0] text-[#28825d] hover:bg-[#dcf0e6] dark:bg-[#2e9b6e]/20 dark:text-[#78dab0] transition-colors cursor-pointer"
            >
              Reset timer
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#52505b] bg-[#f4f2ed] hover:bg-[#e9e6de] dark:text-[#c7c5d1] dark:bg-[#24242d] dark:hover:bg-[#2e2e39] transition-colors cursor-pointer"
          >
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}

export default FiveMinuteModal;
