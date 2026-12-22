import Header from '../components/Header.jsx';
import { CheckIcon, ClockIcon, SparkleIcon } from '../components/Icons.jsx';
import ProgressCard from '../components/ProgressCard.jsx';
import { RECENT_ACCOMPLISHMENTS, WEEKLY_ACTIVITY } from '../data/mockData.js';

function Progress({
  challengesCompletedCount,
  projectTasksCompletedCount,
  totalMinutesSpent,
}) {
  const maxMinutes = Math.max(...WEEKLY_ACTIVITY.map((d) => d.minutes), 1);

  return (
    <div className="animate-dose-in max-w-5xl mx-auto">
      <Header
        title="Progress"
        description="A calm look at the small steps you’ve taken. No streaks, no pressure, and no penalty for rest days."
      />

      {/* Summary metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <ProgressCard
          label="Total completed challenges"
          value={challengesCompletedCount}
          helper="Quick wins finished so far"
          icon={SparkleIcon}
        />
        <ProgressCard
          label="Total completed project tasks"
          value={projectTasksCompletedCount}
          helper="Steady steps across projects"
          icon={CheckIcon}
        />
        <ProgressCard
          label="Total time spent"
          value={`${totalMinutesSpent} min`}
          helper="Focused time added up"
          icon={ClockIcon}
        />
      </div>

      {/* Weekly activity bar chart */}
      <section className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-base font-semibold text-[#1e1d22] dark:text-[#f3f2f5]">
              Weekly Activity Overview
            </h3>
            <p className="text-xs text-[#686672] dark:text-[#9a98a5] mt-0.5">
              Minutes spent on small tasks and daily challenges (mock overview)
            </p>
          </div>
          <span className="text-xs font-medium text-[#5b4bd6] dark:text-[#bfb6fc] bg-[#f4f2fe] dark:bg-[#6d5ce7]/15 px-2.5 py-1 rounded-full self-start sm:self-auto">
            {WEEKLY_ACTIVITY.reduce((sum, day) => sum + day.minutes, 0)} min this week
          </span>
        </div>

        <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
          {WEEKLY_ACTIVITY.map((entry) => {
            const heightPercent = Math.max(
              Math.round((entry.minutes / maxMinutes) * 100),
              12
            );
            return (
              <div
                key={entry.day}
                className="flex flex-col items-center h-full justify-end gap-2"
              >
                <span className="text-[11px] font-medium text-[#686672] dark:text-[#9a98a5] tabular-nums">
                  {entry.minutes}m
                </span>
                <div className="w-full max-w-[44px] h-28 rounded-xl bg-[#f3f1ec] dark:bg-[#23232c] flex items-end p-1">
                  <div
                    className="w-full rounded-lg bg-[#6d5ce7]/85 dark:bg-[#8b7cf6]/85 transition-all duration-300"
                    style={{ height: `${heightPercent}%` }}
                    title={`${entry.day}: ${entry.minutes} minutes (${entry.tasks} completed)`}
                  />
                </div>
                <span className="text-xs font-medium text-[#52505b] dark:text-[#c7c5d1]">
                  {entry.day}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent accomplishments */}
      <section className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-6">
        <h3 className="text-base font-semibold text-[#1e1d22] dark:text-[#f3f2f5] mb-1">
          Recent Accomplishments
        </h3>
        <p className="text-xs text-[#686672] dark:text-[#9a98a5] mb-4">
          Proof that even tiny sessions move things forward.
        </p>

        <ul className="divide-y divide-[#f0ede6] dark:divide-[#26262f]">
          {RECENT_ACCOMPLISHMENTS.map((item) => (
            <li
              key={item.id}
              className="py-3 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 h-6 rounded-full bg-[#eaf6f0] dark:bg-[#2e9b6e]/20 text-[#28825d] dark:text-[#78dab0] flex items-center justify-center shrink-0">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#1e1d22] dark:text-[#f3f2f5] truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#686672] dark:text-[#9a98a5] truncate">
                    {item.source}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="text-xs font-medium text-[#52505b] dark:text-[#c7c5d1]">
                  {item.duration}
                </p>
                <p className="text-[11px] text-[#84818e] dark:text-[#868392]">
                  {item.when}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Progress;
