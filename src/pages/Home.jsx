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
        ? "Today's win done"
        : 'Pick a quick win',
      icon: SparkleIcon,
      iconWellClass:
        'bg-[#caf0f8] text-[#0077b6] border-[#48cae4] dark:bg-[#0077b6] dark:text-[#e7fbff] dark:border-[#48cae4]',
    },
    {
      id: 'progress',
      label: 'Progress',
      subtitle: `Level ${level} · ${totalXp} XP`,
      icon: BarChartIcon,
      iconWellClass:
        'bg-[#ade8f4] text-[#023e8a] border-[#0096c7] dark:bg-[#0096c7] dark:text-[#e7fbff] dark:border-[#90e0ef]',
    },
    {
      id: 'projects',
      label: 'Projects',
      subtitle:
        totalTasksRemaining === 1
          ? '1 task left'
          : `${totalTasksRemaining} tasks left`,
      icon: FolderIcon,
      iconWellClass:
        'bg-[#90e0ef] text-[#03045e] border-[#0077b6] dark:bg-[#03045e] dark:text-[#48cae4] dark:border-[#00b4d8]',
    },
  ];

  return (
    <div className="animate-dose-in h-full w-full flex flex-col justify-between overflow-hidden select-none">
      {/* Minimal top-right settings button (top-left intentionally empty) */}
      <header className="w-full flex items-center justify-end px-6 sm:px-10 pt-3 shrink-0">
        <button
          type="button"
          onClick={() => onNavigate('settings')}
          aria-label="Open settings"
          className="dose-circle-btn w-12 h-12 rounded-full flex items-center justify-center transition-all duration-150 cursor-pointer"
        >
          <SettingsIcon className="w-5 h-5" />
        </button>
      </header>

      {/* Centered Wii-style channel field */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 sm:px-8 pb-4 min-h-0">
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            {getGreeting()}.
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
            Where should we start?
          </p>
        </div>

        <div className="w-full max-w-[1160px] grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {launcherItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="dose-card dose-channel group min-w-0 rounded-2xl bg-surface border-2 border-border p-5 sm:p-6 flex flex-col items-center text-center transition-all duration-150 hover:-translate-y-1 active:translate-y-0 cursor-pointer"
              >
                <div
                  className={`w-80 h-80 max-w-full aspect-square rounded-2xl border-2 ${item.iconWellClass} flex items-center justify-center shadow-inner transition-transform duration-150 group-hover:scale-[1.03]`}
                >
                  <Icon className="w-36 h-36 max-w-[52%] max-h-[52%]" />
                </div>

                <span className="mt-4 text-base font-bold tracking-tight text-foreground leading-snug">
                  {item.label}
                </span>

                <span className="mt-1.5 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-surface-subtle text-primary-soft-text border border-border-subtle tabular-nums">
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Floating oval XP bar container at the bottom */}
      <footer className="w-full shrink-0 px-6 sm:px-10 pt-2 pb-5">
        <div className="dose-card max-w-2xl mx-auto rounded-full bg-dock border-2 border-dock-line px-7 sm:px-9 py-3.5">
          <div className="flex items-baseline justify-between gap-2 mb-1.5 px-1">
            <span className="text-[11px] sm:text-xs font-bold text-primary-soft-text truncate tabular-nums">
              LV {level} · {challengesCompletedCount} challenges · {projectTasksCompletedCount} tasks · {totalMinutesSpent} min
            </span>
            <span className="text-xs font-bold text-foreground tabular-nums shrink-0">
              {xpIntoLevel} / {XP_PER_LEVEL} XP
            </span>
          </div>

          <div
            className="dose-xp-track relative h-4 w-full rounded-full overflow-hidden"
            role="progressbar"
            aria-label="Experience progress"
            aria-valuenow={xpIntoLevel}
            aria-valuemin={0}
            aria-valuemax={XP_PER_LEVEL}
          >
            <div
              className="h-full bg-gradient-to-r from-[#0077b6] via-[#00b4d8] to-[#48cae4] transition-all duration-300 ease-out"
              style={{ width: `${xpPercent}%` }}
            />
            {/* Crisp 8-bit segment ticks overlay */}
            <div
              className="dose-xp-segments pointer-events-none absolute inset-0"
              aria-hidden="true"
            />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
