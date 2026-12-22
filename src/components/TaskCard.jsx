import { CheckIcon, ClockIcon, TimerIcon } from './Icons.jsx';

function TaskCard({ task, projectName, onToggle, onStartFiveMinute, highlighted = false }) {
  return (
    <div
      className={`rounded-xl border px-4 py-3.5 flex items-center gap-3.5 transition-all duration-150 ${
        highlighted
          ? 'bg-[#f4f2fe] border-[#cfc7fb] dark:bg-[#6d5ce7]/15 dark:border-[#6d5ce7]/50'
          : 'bg-white dark:bg-[#19191f] border-[#e7e4dc] dark:border-[#2a2a33] hover:border-[#d7d3ca] dark:hover:border-[#393945]'
      }`}
    >
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Mark "${task.title}" incomplete` : `Complete "${task.title}"`}
        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer ${
          task.completed
            ? 'bg-[#2e9b6e] border-[#2e9b6e] text-white'
            : 'border-[#c8c4ba] dark:border-[#4b4b5a] hover:border-[#6d5ce7] dark:hover:border-[#8b7cf6]'
        }`}
      >
        {task.completed && <CheckIcon className="w-3.5 h-3.5" />}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium leading-snug ${
            task.completed
              ? 'line-through text-[#8c8a96] dark:text-[#6f6d7b]'
              : 'text-[#1e1d22] dark:text-[#f3f2f5]'
          }`}
        >
          {task.title}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#686672] dark:text-[#9a98a5]">
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="w-3.5 h-3.5" />
            {task.estimatedMinutes} min
          </span>
          {highlighted && (
            <span className="text-[#5b4bd6] dark:text-[#bfb6fc] font-medium">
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
                `Spend just five calm minutes opening and starting "${task.title}".`,
              context: projectName || 'Project Task',
            })
          }
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#5b4bd6] bg-[#f1effd] hover:bg-[#e5e0fc] dark:text-[#bfb6fc] dark:bg-[#6d5ce7]/20 dark:hover:bg-[#6d5ce7]/30 transition-colors cursor-pointer"
        >
          <TimerIcon className="w-3.5 h-3.5" />
          5-min mode
        </button>
      )}
    </div>
  );
}

export default TaskCard;
