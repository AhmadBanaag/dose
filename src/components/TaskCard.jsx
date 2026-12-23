import { CheckIcon, ClockIcon, TimerIcon } from './Icons.jsx';

function TaskCard({ task, projectName, onToggle, onStartFiveMinute, highlighted = false }) {
  return (
    <div
      className={`rounded-xl border px-4 py-3.5 flex items-center gap-3.5 transition-all duration-150 ${
        highlighted
          ? 'bg-primary-soft border-primary-soft-border'
          : 'bg-surface border-border hover:border-input-border'
      }`}
    >
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Mark "${task.title}" incomplete` : `Complete "${task.title}"`}
        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer ${
          task.completed
            ? 'bg-success-solid border-success-solid text-white'
            : 'border-input-border hover:border-primary'
        }`}
      >
        {task.completed && <CheckIcon className="w-3.5 h-3.5" />}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium leading-snug ${
            task.completed
              ? 'line-through text-muted-foreground'
              : 'text-foreground'
          }`}
        >
          {task.title}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <ClockIcon className="w-3.5 h-3.5" />
            {task.estimatedMinutes} min
          </span>
          {highlighted && (
            <span className="text-primary-soft-text font-medium">
              Suggested starting point
            </span>
          )}
        </div>
      </div>

      {!task.completed && onStartFiveMinute && (
        <button
          type="button"
          onClick={() =>
            onStartFiveMinute({
              title: task.title,
              action:
                task.fiveMinuteAction ||
                `Spend five minutes starting "${task.title}".`,
              context: projectName || 'Project Task',
            })
          }
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-primary-soft-text bg-primary-soft hover:bg-primary-soft-hover transition-colors cursor-pointer"
        >
          <TimerIcon className="w-3.5 h-3.5" />
          5-min mode
        </button>
      )}
    </div>
  );
}

export default TaskCard;
