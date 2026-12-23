import { CheckIcon, ClockIcon, RefreshIcon, TimerIcon } from './Icons.jsx';

const DIFFICULTY_STYLES = {
  Easy: 'bg-success-soft text-success',
  Medium: 'bg-warning-soft text-warning',
  Stretch: 'bg-primary-soft text-primary-soft-text',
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
      className={`dose-card rounded-2xl border border-border bg-surface transition-all duration-150 ${
        featured ? 'p-6' : 'p-5 flex flex-col h-full'
      } ${challenge.completed ? 'opacity-85' : ''}`}
    >
      {/* Top badges */}
      <div className="flex flex-wrap items-center gap-2 mb-3.5">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium bg-surface-subtle text-foreground/80">
          {challenge.category}
        </span>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium ${difficultyClass}`}
        >
          {challenge.difficulty}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground ml-auto tabular-nums">
          <ClockIcon className="w-3.5 h-3.5" />
          {challenge.durationMinutes} min
        </span>
      </div>

      {/* Content */}
      <div className={featured ? 'mb-6' : 'mb-5 flex-1'}>
        <h3
          className={`font-semibold tracking-tight text-foreground ${
            featured ? 'text-xl' : 'text-[15.5px]'
          } ${challenge.completed ? 'line-through decoration-success/60' : ''}`}
        >
          {challenge.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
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
              ? 'bg-success-soft text-success hover:bg-success-soft-hover'
              : 'bg-primary text-primary-foreground hover:bg-primary-hover'
          }`}
        >
          <CheckIcon className="w-4 h-4" />
          {challenge.completed ? 'Completed' : 'Complete'}
        </button>

        {onReroll && (
          <button
            type="button"
            onClick={() => onReroll(challenge.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-medium text-foreground/80 bg-surface-subtle hover:bg-surface-hover transition-colors duration-150 cursor-pointer"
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
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12.5px] font-medium text-muted-foreground hover:text-primary-soft-text hover:bg-primary-soft transition-colors duration-150 ml-auto cursor-pointer"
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
