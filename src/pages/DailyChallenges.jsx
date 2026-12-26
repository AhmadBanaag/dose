import { useCallback, useEffect, useState } from 'react';
import ChallengeCard from '../components/ChallengeCard.jsx';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  DiceIcon,
} from '../components/Icons.jsx';
import { CHALLENGE_CATEGORIES, DIFFICULTIES } from '../data/mockData.js';

function formatCountdown(remainingMs) {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

function DailyChallenges({
  challenges,
  nextRollAt,
  onRollAllChallenges,
  onToggleChallenge,
  onRerollChallenge,
  onStartFiveMinute,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState('next');
  const [now, setNow] = useState(() => Date.now());

  const remainingMs = nextRollAt ? Math.max(0, nextRollAt - now) : 0;
  const isCooldownActive = remainingMs > 0;

  useEffect(() => {
    if (!nextRollAt || nextRollAt <= Date.now()) return undefined;
    setNow(Date.now());
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [nextRollAt]);

  const filteredChallenges = challenges.filter((challenge) => {
    if (challenge.completed) return false;
    const matchesCategory =
      selectedCategory === 'All' || challenge.category === selectedCategory;
    const matchesDifficulty =
      selectedDifficulty === 'All' ||
      challenge.difficulty === selectedDifficulty;
    return matchesCategory && matchesDifficulty;
  });

  const totalCount = filteredChallenges.length;
  const safeIndex = totalCount > 0 ? Math.min(currentIndex, totalCount - 1) : 0;
  const activeChallenge = filteredChallenges[safeIndex] || null;
  const canSlide = totalCount > 1;
  const prevChallenge = canSlide
    ? filteredChallenges[(safeIndex - 1 + totalCount) % totalCount]
    : null;
  const nextChallenge = canSlide
    ? filteredChallenges[(safeIndex + 1) % totalCount]
    : null;

  const handlePrev = useCallback(() => {
    if (!canSlide) return;
    setSlideDirection('prev');
    setCurrentIndex((prev) => (prev - 1 + totalCount) % totalCount);
  }, [canSlide, totalCount]);

  const handleNext = useCallback(() => {
    if (!canSlide) return;
    setSlideDirection('next');
    setCurrentIndex((prev) => (prev + 1) % totalCount);
  }, [canSlide, totalCount]);

  // Keyboard arrow navigation when no form field is focused
  useEffect(() => {
    if (!canSlide) return undefined;
    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [canSlide, handlePrev, handleNext]);

  const slideAnimationClass =
    slideDirection === 'prev'
      ? 'animate-dose-slide-prev'
      : 'animate-dose-slide-next';

  return (
    <div className="animate-dose-in min-h-full w-full flex flex-col">
      {/* Separate, centered side-by-side dropdowns */}
      <div className="shrink-0 w-full max-w-5xl mx-auto mb-6 flex items-center justify-center gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <label
            htmlFor="challenge-category-filter"
            className="text-xs font-bold text-muted-foreground shrink-0"
          >
            Category
          </label>
          <select
            id="challenge-category-filter"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentIndex(0);
            }}
            className="rounded-xl bg-surface border-2 border-input-border text-foreground px-3 py-1.5 text-xs font-bold focus:outline-none focus:border-ring cursor-pointer"
          >
            {['All', ...CHALLENGE_CATEGORIES].map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="challenge-difficulty-filter"
            className="text-xs font-bold text-muted-foreground shrink-0"
          >
            Difficulty
          </label>
          <select
            id="challenge-difficulty-filter"
            value={selectedDifficulty}
            onChange={(e) => {
              setSelectedDifficulty(e.target.value);
              setCurrentIndex(0);
            }}
            className="rounded-xl bg-surface border-2 border-input-border text-foreground px-3 py-1.5 text-xs font-bold focus:outline-none focus:border-ring cursor-pointer"
          >
            {['All', ...DIFFICULTIES].map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Single centered challenge card with blurred left/right edge previews */}
      <div className="w-full flex-1 flex items-center">
        {activeChallenge ? (
          <div className="relative -mx-6 lg:-mx-10 w-[calc(100%+3rem)] lg:w-[calc(100%+5rem)] overflow-hidden py-4 flex items-center justify-center">
            {/* Left blurred preview pinned to left screen edge */}
            {prevChallenge && (
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[38%] w-[340px] lg:w-[420px] scale-90 blur-[3px] opacity-55 pointer-events-none select-none"
              >
                <ChallengeCard
                  challenge={prevChallenge}
                  onToggleComplete={onToggleChallenge}
                />
              </div>
            )}

            {/* Center active card + Left/Right slide buttons */}
            <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-5 px-3 sm:px-6">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canSlide}
                aria-label="Previous challenge"
                title="Previous challenge (←)"
                className={`dose-circle-btn w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0 transition-all duration-150 ${
                  canSlide
                    ? 'cursor-pointer'
                    : 'opacity-40 pointer-events-none'
                }`}
              >
                <ArrowLeftIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <div className="w-[min(calc(100vw-7.5rem),36rem)] sm:w-[min(calc(100vw-11rem),36rem)] shrink-0">
                <div
                  key={`${activeChallenge.id}-${safeIndex}`}
                  className={slideAnimationClass}
                >
                  <ChallengeCard
                    featured
                    challenge={activeChallenge}
                    onToggleComplete={onToggleChallenge}
                    onReroll={onRerollChallenge}
                    onStartFiveMinute={onStartFiveMinute}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                disabled={!canSlide}
                aria-label="Next challenge"
                title="Next challenge (→)"
                className={`dose-circle-btn w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0 transition-all duration-150 ${
                  canSlide
                    ? 'cursor-pointer'
                    : 'opacity-40 pointer-events-none'
                }`}
              >
                <ArrowRightIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Right blurred preview pinned to right screen edge */}
            {nextChallenge && (
              <div
                aria-hidden="true"
                className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-[38%] w-[340px] lg:w-[420px] scale-90 blur-[3px] opacity-55 pointer-events-none select-none"
              >
                <ChallengeCard
                  challenge={nextChallenge}
                  onToggleComplete={onToggleChallenge}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="dose-card w-full max-w-xl mx-auto rounded-2xl bg-surface border border-border p-10 text-center">
            <p className="text-sm font-medium text-foreground">
              {selectedCategory === 'All' && selectedDifficulty === 'All'
                ? 'All daily challenges are completed!'
                : 'No incomplete challenges match these filters.'}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {selectedCategory === 'All' && selectedDifficulty === 'All'
                ? 'Nice work today — take a breather or check your Progress.'
                : 'Pick another category or reset to All.'}
            </p>
            {(selectedCategory !== 'All' || selectedDifficulty !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedDifficulty('All');
                  setCurrentIndex(0);
                }}
                className="mt-4 px-4 py-2 rounded-lg text-xs font-medium bg-primary text-primary-foreground hover:bg-primary-hover cursor-pointer transition-colors"
              >
                Reset filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Centered once-a-day dice roll button + countdown under the center task card */}
      <div className="shrink-0 mt-5 flex justify-center">
        <button
          type="button"
          onClick={() => {
            if (isCooldownActive) return;
            onRollAllChallenges?.();
            setCurrentIndex(0);
          }}
          disabled={isCooldownActive}
          aria-label={
            isCooldownActive
              ? `Next roll in ${formatCountdown(remainingMs)}`
              : "Roll today's tasks"
          }
          className={`dose-card inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border-2 text-xs font-bold transition-all duration-150 tabular-nums ${
            isCooldownActive
              ? 'bg-surface-subtle border-border text-muted-foreground cursor-not-allowed'
              : 'bg-primary border-primary text-primary-foreground hover:bg-primary-hover hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
          }`}
        >
          <DiceIcon className="w-4 h-4 shrink-0" />
          <span>
            {isCooldownActive
              ? `Next roll in ${formatCountdown(remainingMs)}`
              : "Roll today's tasks"}
          </span>
        </button>
      </div>
    </div>
  );
}

export default DailyChallenges;
