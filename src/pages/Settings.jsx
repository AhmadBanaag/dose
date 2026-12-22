import Header from '../components/Header.jsx';
import { MoonIcon, SunIcon } from '../components/Icons.jsx';
import { CHALLENGE_CATEGORIES, DIFFICULTIES } from '../data/mockData.js';

function ToggleRow({ title, description, checked, onChange, badge }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-[#1e1d22] dark:text-[#f3f2f5]">
            {title}
          </p>
          {badge && (
            <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-full bg-[#f3f1ec] dark:bg-[#24242d] text-[#686672] dark:text-[#9a98a5]">
              {badge}
            </span>
          )}
        </div>
        <p className="text-xs text-[#686672] dark:text-[#9a98a5] mt-0.5">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-6 rounded-full transition-colors duration-150 shrink-0 cursor-pointer ${
          checked ? 'bg-[#6d5ce7]' : 'bg-[#d8d4cb] dark:bg-[#383846]'
        }`}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-xs transition-transform duration-150 ${
            checked ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

function Settings({ settings, onUpdateSettings }) {
  const platform = window.electronAPI?.platform ?? 'browser';

  const toggleCategory = (category) => {
    const exists = settings.enabledCategories.includes(category);
    const next = exists
      ? settings.enabledCategories.filter((c) => c !== category)
      : [...settings.enabledCategories, category];
    onUpdateSettings({ enabledCategories: next });
  };

  return (
    <div className="animate-dose-in max-w-3xl mx-auto space-y-5">
      <Header
        title="Settings"
        description="Preferences are stored in temporary frontend state during Phase 2 and reset on reload."
      />

      {/* Appearance */}
      <section className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-6">
        <h3 className="text-sm font-semibold text-[#1e1d22] dark:text-[#f3f2f5] mb-1">
          Appearance
        </h3>
        <p className="text-xs text-[#686672] dark:text-[#9a98a5] mb-4">
          Choose the theme that feels easiest on your eyes.
        </p>

        <div className="grid grid-cols-2 gap-3 max-w-sm">
          <button
            type="button"
            onClick={() => onUpdateSettings({ theme: 'light' })}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
              settings.theme === 'light'
                ? 'bg-[#f4f2fe] border-[#6d5ce7] text-[#5b4bd6]'
                : 'bg-[#fbfaf8] dark:bg-[#22222a] border-[#e7e4dc] dark:border-[#30303b] text-[#52505b] dark:text-[#c7c5d1]'
            }`}
          >
            <SunIcon className="w-4 h-4" />
            Light
          </button>

          <button
            type="button"
            onClick={() => onUpdateSettings({ theme: 'dark' })}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
              settings.theme === 'dark'
                ? 'bg-[#6d5ce7]/20 border-[#8b7cf6] text-[#c7bffd]'
                : 'bg-[#fbfaf8] dark:bg-[#22222a] border-[#e7e4dc] dark:border-[#30303b] text-[#52505b] dark:text-[#c7c5d1]'
            }`}
          >
            <MoonIcon className="w-4 h-4" />
            Dark
          </button>
        </div>
      </section>

      {/* Daily Challenges preferences */}
      <section className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-6 space-y-5">
        <div>
          <h3 className="text-sm font-semibold text-[#1e1d22] dark:text-[#f3f2f5] mb-1">
            Daily Challenges
          </h3>
          <p className="text-xs text-[#686672] dark:text-[#9a98a5]">
            Tune the pace and topics you prefer to see.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
              Preferred difficulty
            </label>
            <select
              value={settings.preferredDifficulty}
              onChange={(e) =>
                onUpdateSettings({ preferredDifficulty: e.target.value })
              }
              className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40"
            >
              {DIFFICULTIES.map((diff) => (
                <option key={diff} value={diff}>
                  {diff}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-1.5">
              Preferred challenge duration
            </label>
            <select
              value={settings.preferredDuration}
              onChange={(e) =>
                onUpdateSettings({ preferredDuration: e.target.value })
              }
              className="w-full rounded-lg border border-[#dedad1] dark:border-[#32323e] bg-[#fbfaf8] dark:bg-[#131318] px-3 py-2 text-sm text-[#1e1d22] dark:text-[#f3f2f5] focus:outline-none focus:ring-2 focus:ring-[#6d5ce7]/40"
            >
              <option value="5 min">5 minutes</option>
              <option value="10 min">10 minutes</option>
              <option value="15 min">15 minutes</option>
              <option value="20 min">20 minutes</option>
            </select>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-[#52505b] dark:text-[#b8b6c3] mb-2">
            Enabled categories
          </p>
          <div className="flex flex-wrap gap-2">
            {CHALLENGE_CATEGORIES.map((category) => {
              const enabled = settings.enabledCategories.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => toggleCategory(category)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    enabled
                      ? 'bg-[#f4f2fe] border-[#cfc7fb] text-[#5b4bd6] dark:bg-[#6d5ce7]/20 dark:border-[#6d5ce7]/50 dark:text-[#bfb6fc]'
                      : 'bg-transparent border-[#e2dfd7] dark:border-[#2e2e39] text-[#7c7985] dark:text-[#868392]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* General */}
      <section className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-6">
        <h3 className="text-sm font-semibold text-[#1e1d22] dark:text-[#f3f2f5] mb-2">
          General
        </h3>
        <div className="divide-y divide-[#f0ede6] dark:divide-[#26262f]">
          <ToggleRow
            title="Start DOSE with Windows"
            description="Launch DOSE quietly when you sign in to your desktop."
            checked={settings.startWithWindows}
            onChange={(value) => onUpdateSettings({ startWithWindows: value })}
            badge="Visual only"
          />
          <ToggleRow
            title="Desktop notifications"
            description="Show gentle reminders when you want a small nudge."
            checked={settings.desktopNotifications}
            onChange={(value) =>
              onUpdateSettings({ desktopNotifications: value })
            }
            badge="Visual only"
          />
        </div>
      </section>

      {/* About */}
      <section className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-6">
        <h3 className="text-sm font-semibold text-[#1e1d22] dark:text-[#f3f2f5] mb-3">
          About DOSE
        </h3>
        <div className="space-y-2 text-sm text-[#55535e] dark:text-[#b4b2bf]">
          <p className="italic text-[#5b4bd6] dark:text-[#bfb6fc]">
            “A little task. A little progress. Every day.”
          </p>
          <p className="text-xs leading-relaxed text-[#686672] dark:text-[#9a98a5]">
            DOSE is a calm desktop productivity companion that helps turn
            overwhelming responsibilities into small, achievable steps.
          </p>
          <div className="pt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#686672] dark:text-[#9a98a5]">
            <span>
              Version:{' '}
              <strong className="font-medium text-[#1e1d22] dark:text-[#f3f2f5]">
                0.2.0 (Phase 2 UI)
              </strong>
            </span>
            <span>
              Platform:{' '}
              <strong className="font-mono font-medium text-[#1e1d22] dark:text-[#f3f2f5]">
                {platform}
              </strong>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Settings;
