import { useEffect, useState } from 'react';
import { CHALLENGE_CATEGORIES } from '../data/mockData.js';
import { CloseIcon } from './Icons.jsx';

function CreateProjectModal({ isOpen, initialProject = null, onClose, onSave }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Coding');
  const [priority, setPriority] = useState('Medium');
  const [deadline, setDeadline] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(initialProject?.name || '');
      setDescription(initialProject?.description || '');
      setCategory(initialProject?.category || 'Coding');
      setPriority(initialProject?.priority || 'Medium');
      setDeadline(initialProject?.deadline || '');
    }
  }, [isOpen, initialProject]);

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
    const trimmedName = name.trim();
    if (!trimmedName) return;

    onSave({
      id: initialProject?.id || `proj-${Date.now()}`,
      name: trimmedName,
      description:
        description.trim() || 'Break this down into a few small next steps.',
      category,
      priority,
      deadline: deadline.trim() || null,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label={initialProject ? 'Edit project' : 'Create project'}
    >
      <div className="animate-dose-in w-full max-w-md rounded-2xl bg-surface border border-border shadow-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-foreground">
            {initialProject ? 'Edit Project' : 'Create Project'}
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
              htmlFor="project-name-input"
              className="block text-xs font-medium text-foreground/80 mb-1.5"
            >
              Project name
            </label>
            <input
              id="project-name-input"
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Build Study Planner"
              className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-primary"
            />
          </div>

          <div>
            <label
              htmlFor="project-desc-input"
              className="block text-xs font-medium text-foreground/80 mb-1.5"
            >
              Short description
            </label>
            <textarea
              id="project-desc-input"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What does finished look like?"
              className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-primary resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="project-cat-select"
                className="block text-xs font-medium text-foreground/80 mb-1.5"
              >
                Category
              </label>
              <select
                id="project-cat-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              >
                {CHALLENGE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="project-priority-select"
                className="block text-xs font-medium text-foreground/80 mb-1.5"
              >
                Priority
              </label>
              <select
                id="project-priority-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="project-deadline-input"
              className="block text-xs font-medium text-foreground/80 mb-1.5"
            >
              Target deadline (optional)
            </label>
            <input
              id="project-deadline-input"
              type="text"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              placeholder="e.g. Jan 30, 2027"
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
              {initialProject ? 'Save changes' : 'Create project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateProjectModal;
