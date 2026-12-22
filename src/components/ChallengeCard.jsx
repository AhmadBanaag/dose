import { CheckIcon, ClockIcon, RefreshIcon, TimerIcon } from './Icons.jsx';

const DIFFICULTY_STYLES = {
  Easy: 'bg-[#eaf6f0] text-[#28825d] dark:bg-[#2e9b6e]/15 dark:text-[#6fd4a6]',
  Medium: 'bg-[#fdf4e5] text-[#a76b1b] dark:bg-[#c98526]/15 dark:text-[#f0b965]',
  Stretch: 'bg-[#f1effd] text-[#5b4bd6] dark:bg-[#6d5ce7]/20 dark:text-[#bfb6fc]',
};

function ChallengeCard({
  challenge,
  onToggleComplete,
  onReroll,
  onStartFiveMinute,
  featured = false,
}) {
  if (!challenge) return null;

  const difficultyClass =
    DIFFICULTY_STYLES[challenge.difficulty] || DIFFICULTY_STYLES.Easy;

  return (
    <div
      className={`dose-card rounded-2xl border transition-all duration-150 ${
        featured
          ? 'bg-white dark:bg-[#19191f] border-[#e7e4dc] dark:border-[#2a2a33] p-6'
          : 'bg-white dark:bg-[#19191f] border-[#e7e4dc] dark:border-[#2a2a33] p-5 flex flex-col h-full'
      } ${challenge.completed ? 'opacity-85' : ''}`}
    >
      {/* Top badges */}
      <div className="flex flex-wrap items-center gap-2 mb-3.5">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium bg-[#f3f1ec] text-[#4e4c56] dark:bg-[#24242d] dark:text-[#c7c5d1]">
          {challenge.category}
        </span>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium ${difficultyClass}`}
        >
          {challenge.difficulty}
        </span>
        <span className="inline-flex items-center gap-1 text-[12px] text-[#686672] dark:text-[#9a98a5] ml-auto">
          <ClockIcon className="w-3.5 h-3.5" />
          {challenge.durationMinutes} min
        </span>
      </div>

      {/* Content */}
      <div className={featured ? 'mb-6' : 'mb-5 flex-1'}>
        <h3
          className={`font-semibold tracking-tight text-[#1e1d22] dark:text-[#f3f2f5] ${
            featured ? 'text-xl' : 'text-[15.5px]'
          } ${challenge.completed ? 'line-through decoration-[#2e9b6e]/60' : ''}`}
        >
          {challenge.title}
        </h3>
        <p className="mt-2 text-sm text-[#686672] dark:text-[#9a98a5] leading-relaxed">
          {challenge.description}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => onToggleComplete(challenge.id)}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
            challenge.completed
              ? 'bg-[#eaf6f0] text-[#28825d] hover:bg-[#dff1e8] dark:bg-[#2e9b6e]/20 dark:text-[#78dab0] dark:hover:bg-[#2e9b6e]/30'
              : 'bg-[#6d5ce7] text-white hover:bg-[#5b4bd6] dark:bg-[#7767ee] dark:hover:bg-[#6a5ae2]'
          }`}
        >
          <CheckIcon className="w-4 h-4" />
          {challenge.completed ? 'Completed' : 'Complete'}
        </button>

        {onReroll && (
          <button
            type="button"
            onClick={() => onReroll(challenge.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-medium text-[#52505b] bg-[#f4f2ed] hover:bg-[#eae7e0] dark:text-[#c7c5d1] dark:bg-[#24242d] dark:hover:bg-[#2e2e39] transition-colors duration-150 cursor-pointer"
          >
            <RefreshIcon className="w-3.5 h-3.5" />
            {featured ? 'Try another' : 'Reroll'}
          </button>
        )}

        {onStartFiveMinute && !challenge.completed && (
          <button
            type="button"
            onClick={() =>
              onStartFiveMinute({
                title: challenge.title,
                action: challenge.starterAction,
                context: `Daily Challenge · ${challenge.category}`,
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12.5px] font-medium text-[#686672] hover:text-[#5b4bd6] hover:bg-[#f4f2fe] dark:text-[#9a98a5] dark:hover:text-[#bfb6fc] dark:hover:bg-[#6d5ce7]/15 transition-colors duration-150 ml-auto cursor-pointer"
          >
            <TimerIcon className="w-3.5 h-3.5" />
            5-min start
          </button>
        )}
      </div>
    </div>
  );
}

export default ChallengeCard;
