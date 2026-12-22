import { CalendarIcon } from './Icons.jsx';

const PRIORITY_STYLES = {
  High: 'bg-[#fdf4e5] text-[#a76b1b] dark:bg-[#c98526]/15 dark:text-[#f0b965]',
  Medium: 'bg-[#f1effd] text-[#5b4bd6] dark:bg-[#6d5ce7]/20 dark:text-[#bfb6fc]',
  Low: 'bg-[#f3f1ec] text-[#5b5965] dark:bg-[#25252e] dark:text-[#b2b0bc]',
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
      className="dose-card w-full text-left rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] hover:border-[#c9c2f5] dark:hover:border-[#6d5ce7]/60 p-5 transition-all duration-150 flex flex-col h-full cursor-pointer group"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-medium bg-[#f3f1ec] text-[#4e4c56] dark:bg-[#24242d] dark:text-[#c7c5d1]">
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

      <h3 className="text-[16px] font-semibold tracking-tight text-[#1e1d22] dark:text-[#f3f2f5] group-hover:text-[#5b4bd6] dark:group-hover:text-[#b4a9fb] transition-colors">
        {project.name}
      </h3>
      <p className="mt-1.5 text-sm text-[#686672] dark:text-[#9a98a5] leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Progress bar */}
      <div className="mt-5 pt-4 border-t border-[#f0ede6] dark:border-[#26262f]">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-medium text-[#4a4854] dark:text-[#c7c5d1]">
            {completedTasks} of {totalTasks} tasks done
          </span>
          <span className="text-[#686672] dark:text-[#9a98a5]">{progress}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-[#efede8] dark:bg-[#262630] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#6d5ce7] dark:bg-[#8b7cf6] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {project.deadline && (
          <div className="mt-3 flex items-center gap-1.5 text-[11.5px] text-[#686672] dark:text-[#9a98a5]">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Target: {project.deadline}</span>
          </div>
        )}
      </div>
    </button>
  );
}

export default ProjectCard;
