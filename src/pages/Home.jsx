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
        description="Pick one small task to start. Go at your own pace."
      />

      {/* Primary focus row: Today's Challenge + Suggested Next Step */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-7">
        <section className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-2.5 px-0.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Today’s Challenge
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('challenges')}
              className="text-xs font-medium text-primary-soft-text hover:underline cursor-pointer"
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
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5 px-0.5">
            Suggested Next Step
          </h3>
          <div className="dose-card flex-1 rounded-2xl bg-primary-soft border border-primary-soft-border p-6 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-xl bg-surface text-primary-soft-text flex items-center justify-center shadow-xs mb-4">
                <CompassIcon className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-semibold tracking-tight text-foreground">
                Not sure where to start?
              </h4>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                Let DOSE help you find one small thing to work on.
              </p>

              {suggestedItem && !suggestedItem.empty && (
                <div className="animate-dose-in mt-4 rounded-xl bg-surface border border-primary-soft-border p-4">
                  <p className="text-[11px] font-medium text-muted-foreground">
                    Project: {suggestedItem.projectName}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {suggestedItem.task.title}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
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
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11.5px] font-medium text-primary-soft-text bg-primary-soft hover:bg-primary-soft-hover cursor-pointer transition-colors"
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
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11.5px] font-medium text-success bg-success-soft hover:bg-success-soft-hover cursor-pointer transition-colors"
                      >
                        <CheckIcon className="w-3 h-3" />
                        Done
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {suggestedItem?.empty && (
                <div className="mt-4 rounded-xl bg-surface border border-primary-soft-border p-4 text-sm text-muted-foreground">
                  All project tasks are done. Try a Daily Challenge.
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleFindNextStep}
              className="mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wide bg-primary text-primary-foreground hover:bg-primary-hover transition-colors cursor-pointer"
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
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5 px-0.5">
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
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5 px-0.5">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={onOpenCreateProject}
            className="dose-card text-left rounded-2xl bg-surface border border-border hover:border-primary-soft-border p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-primary-soft text-primary-soft-text flex items-center justify-center shrink-0">
                <FolderIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  Create a project
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  Split a goal into small steps
                </p>
              </div>
            </div>
            <ArrowRightIcon className="w-4 h-4 text-muted-foreground group-hover:text-primary-soft-text shrink-0 transition-colors" />
          </button>

          <button
            type="button"
            onClick={onOpenAddTask}
            className="dose-card text-left rounded-2xl bg-surface border border-border hover:border-primary-soft-border p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-success-soft text-success flex items-center justify-center shrink-0">
                <PlusIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  Add a custom task
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  Capture one small step
                </p>
              </div>
            </div>
            <ArrowRightIcon className="w-4 h-4 text-muted-foreground group-hover:text-primary-soft-text shrink-0 transition-colors" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('challenges')}
            className="dose-card text-left rounded-2xl bg-surface border border-border hover:border-primary-soft-border p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-warning-soft text-warning flex items-center justify-center shrink-0">
                <SparkleIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  Explore challenges
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  Find an easy quick win
                </p>
              </div>
            </div>
            <ArrowRightIcon className="w-4 h-4 text-muted-foreground group-hover:text-primary-soft-text shrink-0 transition-colors" />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
