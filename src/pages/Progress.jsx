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
  const weeklyTotal = WEEKLY_ACTIVITY.reduce((sum, day) => sum + day.minutes, 0);

  return (
    <div className="animate-dose-in max-w-5xl mx-auto">
      <Header
        title="Progress"
        description="A look at the tasks you finished. Rest days count too."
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
      <section className="dose-card rounded-2xl bg-surface border border-border p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Weekly Activity Overview
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Minutes spent on small tasks and daily challenges (mock overview)
            </p>
          </div>
          <span className="text-xs font-medium text-primary-soft-text bg-primary-soft px-2.5 py-1 rounded-full self-start sm:self-auto tabular-nums">
            {weeklyTotal} min this week
          </span>
        </div>

        <div
          className="grid grid-cols-7 gap-3 items-end h-44 pt-4"
          role="img"
          aria-label={`Weekly activity chart totaling ${weeklyTotal} minutes across Monday through Sunday`}
        >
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
                <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
                  {entry.minutes}m
                </span>
                <div className="w-full max-w-[44px] h-28 rounded-xl bg-surface-subtle flex items-end p-1">
                  <div
                    className="w-full rounded-lg bg-primary/85 transition-all duration-300"
                    style={{ height: `${heightPercent}%` }}
                    title={`${entry.day}: ${entry.minutes} minutes (${entry.tasks} completed)`}
                  />
                </div>
                <span className="text-xs font-medium text-foreground/80">
                  {entry.day}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent accomplishments */}
      <section className="dose-card rounded-2xl bg-surface border border-border p-6">
        <h3 className="text-base font-semibold text-foreground mb-1">
          Recent Accomplishments
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Small sessions add up.
        </p>

        <ul className="divide-y divide-border-subtle">
          {RECENT_ACCOMPLISHMENTS.map((item) => (
            <li
              key={item.id}
              className="py-3 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 h-6 rounded-full bg-success-soft text-success flex items-center justify-center shrink-0">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {item.source}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="text-xs font-medium text-foreground/80 tabular-nums">
                  {item.duration}
                </p>
                <p className="text-[11px] text-muted-foreground">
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
