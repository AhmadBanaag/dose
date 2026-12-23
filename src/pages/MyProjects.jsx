import { useState } from 'react';
import Header from '../components/Header.jsx';
import {
  ArrowLeftIcon,
  CalendarIcon,
  CompassIcon,
  EditIcon,
  PlusIcon,
} from '../components/Icons.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import TaskCard from '../components/TaskCard.jsx';

function MyProjects({
  projects,
  onOpenCreateProject,
  onOpenEditProject,
  onOpenAddTask,
  onToggleTask,
  onStartFiveMinute,
}) {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [recommendedTaskId, setRecommendedTaskId] = useState(null);

  const selectedProject = projects.find((proj) => proj.id === selectedProjectId);

  if (selectedProject) {
    const totalTasks = selectedProject.tasks.length;
    const completedTasks = selectedProject.tasks.filter(
      (task) => task.completed
    ).length;
    const progress =
      totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    const handleRecommend = () => {
      const incomplete = selectedProject.tasks.filter((task) => !task.completed);
      if (incomplete.length === 0) {
        setRecommendedTaskId(null);
        return;
      }
      const next =
        incomplete.find((task) => task.id !== recommendedTaskId) || incomplete[0];
      setRecommendedTaskId(next.id);
    };

    return (
      <div className="animate-dose-in max-w-4xl mx-auto">
        <button
          type="button"
          onClick={() => {
            setSelectedProjectId(null);
            setRecommendedTaskId(null);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground mb-5 cursor-pointer transition-colors"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          Back to all projects
        </button>

        <div className="dose-card rounded-2xl bg-surface border border-border p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium bg-surface-subtle text-foreground/80">
                  {selectedProject.category}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium bg-primary-soft text-primary-soft-text">
                  {selectedProject.priority} priority
                </span>
                {selectedProject.deadline && (
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <CalendarIcon className="w-3.5 h-3.5" />
                    {selectedProject.deadline}
                  </span>
                )}
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                {selectedProject.name}
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                {selectedProject.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenEditProject(selectedProject)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-foreground/80 bg-surface-subtle hover:bg-surface-hover cursor-pointer transition-colors"
              >
                <EditIcon className="w-3.5 h-3.5" />
                Edit project
              </button>
              <button
                type="button"
                onClick={() => onOpenAddTask(selectedProject.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-primary text-primary-foreground hover:bg-primary-hover cursor-pointer transition-colors"
              >
                <PlusIcon className="w-3.5 h-3.5" />
                Add task
              </button>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-border-subtle">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-medium text-foreground/80">
                Overall progress · {completedTasks} of {totalTasks} tasks complete
              </span>
              <span className="font-medium text-primary-soft-text tabular-nums">
                {progress}%
              </span>
            </div>
            <div
              className="w-full h-2 rounded-full bg-surface-subtle overflow-hidden"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${selectedProject.name} overall progress`}
            >
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Starter recommendation banner */}
        <div className="rounded-2xl bg-primary-soft border border-primary-soft-border p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-surface text-primary-soft-text flex items-center justify-center shrink-0">
              <CompassIcon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Feeling stuck on this project?
              </p>
              <p className="text-xs text-muted-foreground">
                Highlight one open task to start.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRecommend}
            className="shrink-0 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide bg-primary text-primary-foreground hover:bg-primary-hover cursor-pointer transition-colors"
          >
            I DON'T KNOW WHERE TO START
          </button>
        </div>

        {/* Task list */}
        <div className="space-y-2.5">
          {selectedProject.tasks.length > 0 ? (
            selectedProject.tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                projectName={selectedProject.name}
                highlighted={task.id === recommendedTaskId && !task.completed}
                onToggle={(taskId) => onToggleTask(selectedProject.id, taskId)}
                onStartFiveMinute={onStartFiveMinute}
              />
            ))
          ) : (
            <div className="dose-card rounded-2xl bg-surface border border-border p-8 text-center">
              <p className="text-sm font-medium text-foreground">
                No tasks yet.
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Add one five-minute step to start.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-dose-in max-w-5xl mx-auto">
      <Header
        title="My Projects"
        description="Break big projects into small, doable tasks."
        action={
          <button
            type="button"
            onClick={onOpenCreateProject}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium bg-primary text-primary-foreground hover:bg-primary-hover shadow-xs transition-colors cursor-pointer"
          >
            <PlusIcon className="w-4 h-4" />
            Create Project
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={setSelectedProjectId}
          />
        ))}
      </div>
    </div>
  );
}

export default MyProjects;
