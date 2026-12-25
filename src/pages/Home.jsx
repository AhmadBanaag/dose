import {
  BarChartIcon,
  FolderIcon,
  SettingsIcon,
  SparkleIcon,
} from '../components/Icons.jsx';

const XP_PER_CHALLENGE = 50;
const XP_PER_TASK = 25;
const XP_PER_MINUTE = 2;
const XP_PER_LEVEL = 100;

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function Home({
  todayChallenge,
  projects,
  challengesCompletedCount,
  projectTasksCompletedCount,
  totalMinutesSpent,
  onNavigate,
}) {
  const totalTasksRemaining = projects.reduce(
    (sum, project) =>
      sum + project.tasks.filter((task) => !task.completed).length,
    0
  );

  const totalXp =
    challengesCompletedCount * XP_PER_CHALLENGE +
    projectTasksCompletedCount * XP_PER_TASK +
    totalMinutesSpent * XP_PER_MINUTE;

  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = totalXp % XP_PER_LEVEL;
  const xpPercent = Math.min(100, (xpIntoLevel / XP_PER_LEVEL) * 100);

  const launcherItems = [
    {
      id: 'challenges',
      label: 'Daily Challenges',
      subtitle: todayChallenge?.completed
        ? 'Today’s win done'
        : 'Pick a quick win',
      icon: SparkleIcon,
      accentClass: 'bg-warning-soft text-warning',
      ringClass: 'hover:border-warning/40',
    },
    {
      id: 'progress',
      label: 'Progress',
      subtitle: `Level ${level} · ${totalXp} XP`,
      icon: BarChartIcon,
      accentClass: 'bg-primary-soft text-primary-soft-text',
      ringClass: 'hover:border-primary-soft-border',
    },
    {
      id: 'projects',
      label: 'Projects',
      subtitle:
        totalTasksRemaining === 1
          ? '1 task left'
          : `${totalTasksRemaining} tasks left`,
      icon: FolderIcon,
      accentClass: 'bg-success-soft text-success',
      ringClass: 'hover:border-success/40',
    },
  ];

  return (
    <div className="animate-dose-in min-h-full max-w-4xl mx-auto flex flex-col justify-between">
      {/* Top minimal bar */}
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 select-none">
          <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
            <span className="text-sm font-bold tracking-tight">D</span>
          </div>
          <div>
            <p className="text-[15px] font-semibold tracking-tight text-foreground leading-none">
              DOSE
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground leading-none">
              Small steps, every day
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('settings')}
          aria-label="Open settings"
          className="w-9 h-9 rounded-xl bg-surface border border-border text-muted-foreground hover:text-foreground hover:bg-surface-subtle flex items-center justify-center transition-colors cursor-pointer"
        >
          <SettingsIcon className="w-[18px] h-[18px]" />
        </button>
      </header>

      {/* Center launcher: greeting + 3 primary icons */}
      <section className="flex-1 flex flex-col items-center justify-center py-10">
        <div className="text-center mb-10">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            {getGreeting()}.
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Where would you like to start?
          </p>
        </div>

        <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {launcherItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`dose-card group rounded-2xl bg-surface border border-border ${item.ringClass} p-6 sm:p-7 flex flex-col items-center text-center transition-all duration-150 hover:-translate-y-0.5 cursor-pointer`}
              >
                <div
                  className={`w-16 h-16 rounded-2xl ${item.accentClass} flex items-center justify-center transition-transform duration-150 group-hover:scale-105`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <span className="mt-4 text-[15px] font-semibold tracking-tight text-foreground">
                  {item.label}
                </span>
                <span className="mt-1 text-xs text-muted-foreground tabular-nums">
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom XP bar */}
      <footer className="w-full max-w-2xl mx-auto pt-4">
        <div className="dose-card rounded-2xl bg-surface border border-border px-5 py-4">
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary-soft text-primary-soft-text tabular-nums">
                LV {level}
              </span>
              <span className="text-xs font-medium text-muted-foreground truncate">
                {challengesCompletedCount} challenges · {projectTasksCompletedCount} tasks · {totalMinutesSpent} min
              </span>
            </div>
            <span className="text-xs font-semibold text-foreground tabular-nums shrink-0">
              {xpIntoLevel} / {XP_PER_LEVEL} XP
            </span>
          </div>

          <div
            className="h-2.5 w-full rounded-full bg-surface-subtle overflow-hidden"
            role="progressbar"
            aria-label="Experience progress"
            aria-valuenow={xpIntoLevel}
            aria-valuemin={0}
            aria-valuemax={XP_PER_LEVEL}
          >
            <div
              className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
