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

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    onSave({
      id: initialProject?.id || `proj-${Date.now()}`,
      name: trimmedName,
      description:
        description.trim() || 'Break this down into a few small, calm next steps.',
      category,
      priority,
      deadline: deadline.trim() || null,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label={initialProject ? 'Edit project' : 'Create project'}
    >
      <div className="animate-dose-in w-full max-w-md rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] shadow-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-[#1e1d22] dark:text-[#f3f2f5]">
            {initialProject ? 'Edit Project' : 'Create Project'}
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
              Project name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Build Study Planner"
              className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40 focus:border-[#6d5ce7]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
              Short description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What does finished look like?"
              className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40 focus:border-[#6d5ce7] resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40"
              >
                {CHALLENGE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
              Target deadline (optional)
            </label>
            <input
              type="text"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              placeholder="e.g. Jan 30, 2027"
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
              {initialProject ? 'Save changes' : 'Create project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateProjectModal;
