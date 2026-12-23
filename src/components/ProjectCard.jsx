import { CalendarIcon } from './Icons.jsx';

const PRIORITY_STYLES = {
  High: 'bg-warning-soft text-warning',
  Medium: 'bg-primary-soft text-primary-soft-text',
  Low: 'bg-surface-subtle text-muted-foreground',
};

function ProjectCard({ project, onSelect }) {
  const totalTasks = project.tasks.length;
  const completedTasks = project.tasks.filter((task) => task.completed).length;
  const progress =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <button
      type="button"
      onClick={() => onSelect(project.id)}
      className="dose-card w-full text-left rounded-2xl bg-surface border border-border hover:border-primary-soft-border p-5 transition-all duration-150 flex flex-col h-full cursor-pointer group"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium bg-surface-subtle text-foreground/80">
          {project.category}
        </span>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium ${
            PRIORITY_STYLES[project.priority] || PRIORITY_STYLES.Medium
          }`}
        >
          {project.priority}
        </span>
      </div>

      <h3 className="text-[16px] font-semibold tracking-tight text-foreground group-hover:text-primary-soft-text transition-colors">
        {project.name}
      </h3>
      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Progress bar */}
      <div className="mt-5 pt-4 border-t border-border-subtle">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-medium text-foreground/80">
            {completedTasks} of {totalTasks} tasks done
          </span>
          <span className="text-muted-foreground tabular-nums">{progress}%</span>
        </div>
        <div
          className="w-full h-1.5 rounded-full bg-surface-subtle overflow-hidden"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${project.name} progress`}
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {project.deadline && (
          <div className="mt-3 flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Target: {project.deadline}</span>
          </div>
        )}
      </div>
    </button>
  );
}

export default ProjectCard;
