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
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#686672] dark:text-[#9a98a5] hover:text-[#1e1d22] dark:hover:text-[#f3f2f5] mb-5 cursor-pointer"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          Back to all projects
        </button>

        <div className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium bg-[#f3f1ec] text-[#4e4c56] dark:bg-[#24242d] dark:text-[#c7c5d1]">
                  {selectedProject.category}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium bg-[#f1effd] text-[#5b4bd6] dark:bg-[#6d5ce7]/20 dark:text-[#bfb6fc]">
                  {selectedProject.priority} priority
                </span>
                {selectedProject.deadline && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#686672] dark:text-[#9a98a5]">
                    <CalendarIcon className="w-3.5 h-3.5" />
                    {selectedProject.deadline}
                  </span>
                )}
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#1e1d22] dark:text-[#f3f2f5]">
                {selectedProject.name}
              </h2>
              <p className="mt-1.5 text-sm text-[#686672] dark:text-[#9a98a5] leading-relaxed">
                {selectedProject.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenEditProject(selectedProject)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#52505b] bg-[#f4f2ed] hover:bg-[#e9e6de] dark:text-[#c7c5d1] dark:bg-[#24242d] dark:hover:bg-[#2e2e39] cursor-pointer"
              >
                <EditIcon className="w-3.5 h-3.5" />
                Edit project
              </button>
              <button
                type="button"
                onClick={() => onOpenAddTask(selectedProject.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#6d5ce7] text-white hover:bg-[#5b4bd6] cursor-pointer"
              >
                <PlusIcon className="w-3.5 h-3.5" />
                Add task
              </button>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#f0ede6] dark:border-[#26262f]">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-medium text-[#4a4854] dark:text-[#c7c5d1]">
                Overall progress · {completedTasks} of {totalTasks} tasks complete
              </span>
              <span className="font-medium text-[#5b4bd6] dark:text-[#bfb6fc]">
                {progress}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#efede8] dark:bg-[#262630] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#6d5ce7] dark:bg-[#8b7cf6] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Starter recommendation banner */}
        <div className="rounded-2xl bg-[#f4f2fe] dark:bg-[#1e1b2e] border border-[#dcd6fb] dark:border-[#393259] p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#2a2540] text-[#6d5ce7] dark:text-[#b4a9fb] flex items-center justify-center shrink-0">
              <CompassIcon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#1e1d22] dark:text-[#f3f2f5]">
                Feeling stuck on this project?
              </p>
              <p className="text-xs text-[#5d5970] dark:text-[#b3aec7]">
                DOSE can highlight one small incomplete task to start with.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRecommend}
            className="shrink-0 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide bg-[#6d5ce7] text-white hover:bg-[#5b4bd6] cursor-pointer"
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
            <div className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-8 text-center">
              <p className="text-sm font-medium text-[#1e1d22] dark:text-[#f3f2f5]">
                No tasks added yet.
              </p>
              <p className="mt-1 text-xs text-[#686672] dark:text-[#9a98a5]">
                Start with one tiny step—even something that takes five minutes.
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
        description="DOSE’s Project Breaker turns larger responsibilities into smaller, manageable steps."
        action={
          <button
            type="button"
            onClick={onOpenCreateProject}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#6d5ce7] text-white hover:bg-[#5b4bd6] shadow-xs transition-colors cursor-pointer"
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
