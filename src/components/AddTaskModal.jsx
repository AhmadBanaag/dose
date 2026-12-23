import { useEffect, useState } from 'react';
import { CloseIcon } from './Icons.jsx';

function AddTaskModal({ isOpen, projects, defaultProjectId, onClose, onAddTask }) {
  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState(defaultProjectId || projects[0]?.id || '');
  const [estimatedMinutes, setEstimatedMinutes] = useState(15);
  const [fiveMinuteAction, setFiveMinuteAction] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setProjectId(defaultProjectId || projects[0]?.id || '');
      setEstimatedMinutes(15);
      setFiveMinuteAction('');
    }
  }, [isOpen, defaultProjectId, projects]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle || !projectId) return;

    onAddTask(projectId, {
      id: `t-${Date.now()}`,
      title: trimmedTitle,
      estimatedMinutes: Number(estimatedMinutes) || 10,
      completed: false,
      fiveMinuteAction:
        fiveMinuteAction.trim() ||
        `Spend five minutes starting "${trimmedTitle}".`,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add task"
    >
      <div className="animate-dose-in w-full max-w-md rounded-2xl bg-surface border border-border shadow-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-foreground">
            Add Small Task
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-muted-foreground hover:bg-surface-subtle hover:text-foreground cursor-pointer transition-colors"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="task-title-input"
              className="block text-xs font-medium text-foreground/80 mb-1.5"
            >
              Task title
            </label>
            <input
              id="task-title-input"
              type="text"
              required
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Draft the footer links"
              className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="task-project-select"
                className="block text-xs font-medium text-foreground/80 mb-1.5"
              >
                Project
              </label>
              <select
                id="task-project-select"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              >
                {projects.map((proj) => (
                  <option key={proj.id} value={proj.id}>
                    {proj.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="task-time-input"
                className="block text-xs font-medium text-foreground/80 mb-1.5"
              >
                Estimated time (min)
              </label>
              <input
                id="task-time-input"
                type="number"
                min="2"
                max="120"
                value={estimatedMinutes}
                onChange={(e) => setEstimatedMinutes(e.target.value)}
                className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="task-starter-input"
              className="block text-xs font-medium text-foreground/80 mb-1.5"
            >
              Five-minute starting action (optional)
            </label>
            <input
              id="task-starter-input"
              type="text"
              value={fiveMinuteAction}
              onChange={(e) => setFiveMinuteAction(e.target.value)}
              placeholder="e.g. Open the file and add one heading"
              className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-foreground/80 bg-surface-subtle hover:bg-surface-hover cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary-hover cursor-pointer transition-colors"
            >
              Add task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTaskModal;
