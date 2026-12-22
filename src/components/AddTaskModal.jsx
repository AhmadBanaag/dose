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
        `Open what you need and spend five minutes starting "${trimmedTitle}".`,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add task"
    >
      <div className="animate-dose-in w-full max-w-md rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] shadow-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-[#1e1d22] dark:text-[#f3f2f5]">
            Add Small Task
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-lg text-[#686672] hover:bg-[#f3f1ec] dark:hover:bg-[#26262f] cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
              Task title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Draft the footer links"
              className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40 focus:border-[#6d5ce7]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
                Project
              </label>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40"
              >
                {projects.map((proj) => (
                  <option key={proj.id} value={proj.id}>
                    {proj.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
                Estimated time (min)
              </label>
              <input
                type="number"
                min="2"
                max="120"
                value={estimatedMinutes}
                onChange={(e) => setEstimatedMinutes(e.target.value)}
                className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
              Five-minute starting action (optional)
            </label>
            <input
              type="text"
              value={fiveMinuteAction}
              onChange={(e) => setFiveMinuteAction(e.target.value)}
              placeholder="e.g. Open the file and add one heading"
              className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-[#52505b] bg-[#f4f2ed] hover:bg-[#eae7e0] dark:text-[#c7c5d1] dark:bg-[#24242d] dark:hover:bg-[#2e2e39] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-sm font-medium bg-[#6d5ce7] text-white hover:bg-[#5b4bd6] cursor-pointer"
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
