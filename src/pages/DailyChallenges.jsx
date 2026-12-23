import { useState } from 'react';
import ChallengeCard from '../components/ChallengeCard.jsx';
import Header from '../components/Header.jsx';
import { CHALLENGE_CATEGORIES, DIFFICULTIES } from '../data/mockData.js';

const INITIAL_VISIBLE_COUNT = 6;

function DailyChallenges({
  challenges,
  onToggleChallenge,
  onRerollChallenge,
  onStartFiveMinute,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filteredChallenges = challenges.filter((challenge) => {
    const matchesCategory =
      selectedCategory === 'All' || challenge.category === selectedCategory;
    const matchesDifficulty =
      selectedDifficulty === 'All' ||
      challenge.difficulty === selectedDifficulty;
    return matchesCategory && matchesDifficulty;
  });

  const visibleChallenges = showAll
    ? filteredChallenges
    : filteredChallenges.slice(0, INITIAL_VISIBLE_COUNT);

  const hasHiddenChallenges = filteredChallenges.length > INITIAL_VISIBLE_COUNT;

  return (
    <div className="animate-dose-in max-w-5xl mx-auto">
      <Header
        title="Daily Challenges"
        description="Pick one short task to build momentum."
      />

      {/* Filter controls */}
      <div className="dose-card rounded-2xl bg-surface border border-border p-4 mb-6 space-y-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground mr-1">
            Category
          </span>
          {['All', ...CHALLENGE_CATEGORIES].map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setShowAll(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface-subtle text-foreground/80 hover:bg-surface-hover'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2.5 border-t border-border-subtle">
          <span className="text-xs font-medium text-muted-foreground mr-1">
            Difficulty
          </span>
          {['All', ...DIFFICULTIES].map((difficulty) => {
            const active = selectedDifficulty === difficulty;
            return (
              <button
                key={difficulty}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedDifficulty(difficulty);
                  setShowAll(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-foreground text-background'
                    : 'bg-surface-subtle text-foreground/80 hover:bg-surface-hover'
                }`}
              >
                {difficulty}
              </button>
            );
          })}

          <span className="ml-auto text-xs text-muted-foreground tabular-nums">
            Showing {visibleChallenges.length} of {filteredChallenges.length}
          </span>
        </div>
      </div>

      {/* Challenge cards grid */}
      {visibleChallenges.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleChallenges.map((challenge) => (
              <ChallengeCard
                key={challenge.id}
                challenge={challenge}
                onToggleComplete={onToggleChallenge}
                onReroll={onRerollChallenge}
                onStartFiveMinute={onStartFiveMinute}
              />
            ))}
          </div>

          {hasHiddenChallenges && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="px-4 py-2 rounded-lg text-xs font-medium text-foreground/80 bg-surface border border-border hover:bg-surface-subtle transition-colors cursor-pointer"
              >
                {showAll
                  ? 'Show fewer challenges'
                  : `Show ${filteredChallenges.length - INITIAL_VISIBLE_COUNT} more`}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="dose-card rounded-2xl bg-surface border border-border p-10 text-center">
          <p className="text-sm font-medium text-foreground">
            No challenges match these filters.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Pick another category or reset to All.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedDifficulty('All');
            }}
            className="mt-4 px-4 py-2 rounded-lg text-xs font-medium bg-primary text-primary-foreground hover:bg-primary-hover cursor-pointer transition-colors"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

export default DailyChallenges;
