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
        description="Choose one gentle activity when you want momentum without staring at a long to-do list."
      />

      {/* Calm filter controls */}
      <div className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-4 mb-6 space-y-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#686672] dark:text-[#9a98a5] mr-1">
            Category
          </span>
          {['All', ...CHALLENGE_CATEGORIES].map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setShowAll(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#6d5ce7] text-white'
                    : 'bg-[#f4f2ed] text-[#52505b] hover:bg-[#e9e6de] dark:bg-[#24242d] dark:text-[#c7c5d1] dark:hover:bg-[#2e2e39]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#f0ede6] dark:border-[#26262f]">
          <span className="text-xs font-medium text-[#686672] dark:text-[#9a98a5] mr-1">
            Difficulty
          </span>
          {['All', ...DIFFICULTIES].map((difficulty) => {
            const active = selectedDifficulty === difficulty;
            return (
              <button
                key={difficulty}
                type="button"
                onClick={() => {
                  setSelectedDifficulty(difficulty);
                  setShowAll(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1e1d22] text-white dark:bg-[#f3f2f5] dark:text-[#111114]'
                    : 'bg-[#f4f2ed] text-[#52505b] hover:bg-[#e9e6de] dark:bg-[#24242d] dark:text-[#c7c5d1] dark:hover:bg-[#2e2e39]'
                }`}
              >
                {difficulty}
              </button>
            );
          })}

          <span className="ml-auto text-xs text-[#686672] dark:text-[#9a98a5]">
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
                className="px-4 py-2 rounded-lg text-xs font-medium text-[#52505b] bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] hover:bg-[#f4f2ed] dark:hover:bg-[#24242d] transition-colors cursor-pointer"
              >
                {showAll
                  ? 'Show fewer challenges'
                  : `Show ${filteredChallenges.length - INITIAL_VISIBLE_COUNT} more`}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-10 text-center">
          <p className="text-sm font-medium text-[#1e1d22] dark:text-[#f3f2f5]">
            No challenges match those filters yet.
          </p>
          <p className="mt-1 text-xs text-[#686672] dark:text-[#9a98a5]">
            Try choosing another category or resetting to All.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedDifficulty('All');
            }}
            className="mt-4 px-4 py-2 rounded-lg text-xs font-medium bg-[#6d5ce7] text-white hover:bg-[#5b4bd6] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

export default DailyChallenges;
