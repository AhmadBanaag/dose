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

  // Reset the timer whenever a new task opens in Five-Minute Mode.
  useEffect(() => {
    setSecondsLeft(FIVE_MINUTES);
    setIsRunning(false);
  }, [item]);

  // Allow closing with the Escape key.
  useEffect(() => {
    if (!item) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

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

  const progress = Math.round(((FIVE_MINUTES - secondsLeft) / FIVE_MINUTES) * 100);
  const isFinished = secondsLeft === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Five-Minute Mode"
    >
      <div className="animate-dose-in w-full max-w-md rounded-2xl bg-surface border border-border shadow-xl p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary-soft text-primary-soft-text text-xs font-medium">
            <TimerIcon className="w-3.5 h-3.5" />
            Five-Minute Mode
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit Five-Minute Mode"
            className="p-1.5 rounded-lg text-muted-foreground hover:bg-surface-subtle hover:text-foreground cursor-pointer transition-colors"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5">
          <p className="text-xs text-muted-foreground">
            {item.context || 'Original task'}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground line-through">
            {item.title}
          </p>

          <div className="mt-4 rounded-xl bg-surface-subtle border border-border-subtle p-4">
            <p className="text-[11px] font-medium uppercase tracking-wide text-primary-soft-text">
              Just start here
            </p>
            <p className="mt-1.5 text-[15px] font-medium text-foreground leading-relaxed">
              {item.action}
            </p>
          </div>
        </div>

        {/* Countdown display */}
        <div className="mt-6 text-center">
          <p
            className="text-5xl font-semibold tracking-tight tabular-nums text-foreground"
            aria-live="off"
          >
            {formatTime(secondsLeft)}
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {isFinished
              ? 'Time is up. Stop here, or keep going.'
              : 'Try for five minutes. You can stop when the timer ends.'}
          </p>

          <div
            className="mt-4 w-full h-1.5 rounded-full bg-surface-subtle overflow-hidden"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Five-minute timer progress"
          >
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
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
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary-hover transition-colors cursor-pointer"
            >
              {isRunning ? 'Pause' : secondsLeft < FIVE_MINUTES ? 'Resume' : 'Start 5 minutes'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSecondsLeft(FIVE_MINUTES)}
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-success-soft text-success hover:bg-success-soft-hover transition-colors cursor-pointer"
            >
              Reset timer
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-foreground/80 bg-surface-subtle hover:bg-surface-hover transition-colors cursor-pointer"
          >
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}

export default FiveMinuteModal;
