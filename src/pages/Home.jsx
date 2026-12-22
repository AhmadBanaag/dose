import { useState } from 'react';
import ChallengeCard from '../components/ChallengeCard.jsx';
import Header from '../components/Header.jsx';
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  CompassIcon,
  FolderIcon,
  PlusIcon,
  SparkleIcon,
  TimerIcon,
} from '../components/Icons.jsx';
import ProgressCard from '../components/ProgressCard.jsx';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning.';
  if (hour < 18) return 'Good afternoon.';
  return 'Good evening.';
}

function getFormattedDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

function Home({
  todayChallenge,
  onToggleChallenge,
  onRerollTodayChallenge,
  projects,
  challengesCompletedCount,
  projectTasksCompletedCount,
  totalMinutesSpent,
  onToggleTask,
  onStartFiveMinute,
  onOpenCreateProject,
  onOpenAddTask,
  onNavigate,
}) {
  const [suggestedItem, setSuggestedItem] = useState(null);

  const handleFindNextStep = () => {
    const incompleteTasks = projects.flatMap((project) =>
      project.tasks
        .filter((task) => !task.completed)
        .map((task) => ({ projectId: project.id, projectName: project.name, task }))
    );

    if (incompleteTasks.length === 0) {
      setSuggestedItem({ empty: true });
      return;
    }

    // Rotate cleanly to a different task if the user asks again.
    const currentId = suggestedItem?.task?.id;
    const nextIndex = incompleteTasks.findIndex(
      (entry) => entry.task.id !== currentId
    );
    setSuggestedItem(incompleteTasks[nextIndex >= 0 ? nextIndex : 0]);
  };

  return (
    <div className="animate-dose-in max-w-5xl mx-auto">
      <Header
        eyebrow={getFormattedDate()}
        title={`${getGreeting()} Let’s make today a little productive.`}
        description="Pick one small thing to start with. There is no rush to finish everything at once."
      />

      {/* Primary focus row: Today's Challenge + Suggested Next Step */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-7">
        <section className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-2.5 px-0.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#686672] dark:text-[#9a98a5]">
              Today’s Challenge
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('challenges')}
              className="text-xs font-medium text-[#5b4bd6] dark:text-[#b4a9fb] hover:underline cursor-pointer"
            >
              Browse all
            </button>
          </div>
          <ChallengeCard
            featured
            challenge={todayChallenge}
            onToggleComplete={onToggleChallenge}
            onReroll={onRerollTodayChallenge}
            onStartFiveMinute={onStartFiveMinute}
          />
        </section>

        <section className="lg:col-span-5 flex flex-col">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#686672] dark:text-[#9a98a5] mb-2.5 px-0.5">
            Suggested Next Step
          </h3>
          <div className="dose-card flex-1 rounded-2xl bg-[#f4f2fe] dark:bg-[#1e1b2e] border border-[#dcd6fb] dark:border-[#393259] p-6 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#2a2540] text-[#6d5ce7] dark:text-[#b4a9fb] flex items-center justify-center shadow-xs mb-4">
                <CompassIcon className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-semibold tracking-tight text-[#1e1d22] dark:text-[#f3f2f5]">
                Not sure where to start?
              </h4>
              <p className="mt-1.5 text-sm text-[#575468] dark:text-[#b6b2c9] leading-relaxed">
                Let DOSE help you find one small thing to work on.
              </p>

              {suggestedItem && !suggestedItem.empty && (
                <div className="animate-dose-in mt-4 rounded-xl bg-white dark:bg-[#171523] border border-[#e3defc] dark:border-[#332c52] p-4">
                  <p className="text-[11px] font-medium text-[#686672] dark:text-[#9d98b5]">
                    Project: {suggestedItem.projectName}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1e1d22] dark:text-[#f3f2f5]">
                    {suggestedItem.task.title}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs text-[#686672] dark:text-[#9d98b5]">
                      <ClockIcon className="w-3.5 h-3.5" />
                      {suggestedItem.task.estimatedMinutes} minutes
                    </span>
                    <div className="ml-auto flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onStartFiveMinute({
                            title: suggestedItem.task.title,
                            action: suggestedItem.task.fiveMinuteAction,
                            context: suggestedItem.projectName,
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11.5px] font-medium text-[#5b4bd6] bg-[#f1effd] hover:bg-[#e5e0fc] dark:text-[#bfb6fc] dark:bg-[#6d5ce7]/20 cursor-pointer"
                      >
                        <TimerIcon className="w-3 h-3" />
                        5-min
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onToggleTask(suggestedItem.projectId, suggestedItem.task.id);
                          setSuggestedItem(null);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11.5px] font-medium text-[#28825d] bg-[#eaf6f0] hover:bg-[#dcf0e6] dark:text-[#78dab0] dark:bg-[#2e9b6e]/20 cursor-pointer"
                      >
                        <CheckIcon className="w-3 h-3" />
                        Done
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {suggestedItem?.empty && (
                <div className="mt-4 rounded-xl bg-white dark:bg-[#171523] border border-[#e3defc] dark:border-[#332c52] p-4 text-sm text-[#575468] dark:text-[#b6b2c9]">
                  Every project task is complete for now. Try exploring a Daily Challenge.
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleFindNextStep}
              className="mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wide bg-[#6d5ce7] text-white hover:bg-[#5b4bd6] dark:bg-[#7b6bf0] dark:hover:bg-[#6c5ce7] transition-colors cursor-pointer"
            >
              {suggestedItem && !suggestedItem.empty
                ? 'PICK ANOTHER SMALL STEP'
                : "I DON'T KNOW WHERE TO START"}
            </button>
          </div>
        </section>
      </div>

      {/* Section C: Your Progress Today */}
      <section className="mb-7">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#686672] dark:text-[#9a98a5] mb-2.5 px-0.5">
          Your Progress Today
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ProgressCard
            label="Challenges completed"
            value={challengesCompletedCount}
            helper="Small wins that add up"
            icon={SparkleIcon}
          />
          <ProgressCard
            label="Project tasks completed"
            value={projectTasksCompletedCount}
            helper="Across your active projects"
            icon={CheckIcon}
          />
          <ProgressCard
            label="Total time spent"
            value={`${totalMinutesSpent} min`}
            helper="Gentle, steady focus"
            icon={ClockIcon}
          />
        </div>
      </section>

      {/* Section D: Quick Actions */}
      <section>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#686672] dark:text-[#9a98a5] mb-2.5 px-0.5">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={onOpenCreateProject}
            className="dose-card text-left rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] hover:border-[#c9c2f5] dark:hover:border-[#6d5ce7]/60 p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#f4f2fe] dark:bg-[#6d5ce7]/15 text-[#6d5ce7] dark:text-[#b4a9fb] flex items-center justify-center shrink-0">
                <FolderIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#1e1d22] dark:text-[#f3f2f5] truncate">
                  Create a project
                </p>
                <p className="text-xs text-[#686672] dark:text-[#9a98a5] truncate">
                  Break a big goal down
                </p>
              </div>
            </div>
            <ArrowRightIcon className="w-4 h-4 text-[#9a97a4] group-hover:text-[#6d5ce7] shrink-0 transition-colors" />
          </button>

          <button
            type="button"
            onClick={onOpenAddTask}
            className="dose-card text-left rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] hover:border-[#c9c2f5] dark:hover:border-[#6d5ce7]/60 p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#eaf6f0] dark:bg-[#2e9b6e]/15 text-[#28825d] dark:text-[#78dab0] flex items-center justify-center shrink-0">
                <PlusIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#1e1d22] dark:text-[#f3f2f5] truncate">
                  Add a custom task
                </p>
                <p className="text-xs text-[#686672] dark:text-[#9a98a5] truncate">
                  Capture one small step
                </p>
              </div>
            </div>
            <ArrowRightIcon className="w-4 h-4 text-[#9a97a4] group-hover:text-[#6d5ce7] shrink-0 transition-colors" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('challenges')}
            className="dose-card text-left rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] hover:border-[#c9c2f5] dark:hover:border-[#6d5ce7]/60 p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#fdf4e5] dark:bg-[#c98526]/15 text-[#a76b1b] dark:text-[#f0b965] flex items-center justify-center shrink-0">
                <SparkleIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#1e1d22] dark:text-[#f3f2f5] truncate">
                  Explore challenges
                </p>
                <p className="text-xs text-[#686672] dark:text-[#9a98a5] truncate">
                  Find an easy quick win
                </p>
              </div>
            </div>
            <ArrowRightIcon className="w-4 h-4 text-[#9a97a4] group-hover:text-[#6d5ce7] shrink-0 transition-colors" />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
