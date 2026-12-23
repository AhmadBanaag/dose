import Header from '../components/Header.jsx';
import { MoonIcon, SunIcon } from '../components/Icons.jsx';
import { CHALLENGE_CATEGORIES, DIFFICULTIES } from '../data/mockData.js';

function ToggleRow({ title, description, checked, onChange, badge }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-foreground">{title}</p>
          {badge && (
            <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-full bg-surface-subtle text-muted-foreground">
              {badge}
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-6 rounded-full transition-colors duration-150 shrink-0 cursor-pointer ${
          checked ? 'bg-primary' : 'bg-input-border'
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
        description="Changes stay in memory for now and reset when the app reloads."
      />

      {/* Appearance */}
      <section className="dose-card rounded-2xl bg-surface border border-border p-6">
        <h3 className="text-sm font-semibold text-foreground mb-1">
          Appearance
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Pick light or dark mode.
        </p>

        <div className="grid grid-cols-2 gap-3 max-w-sm">
          <button
            type="button"
            aria-pressed={settings.theme === 'light'}
            onClick={() => onUpdateSettings({ theme: 'light' })}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
              settings.theme === 'light'
                ? 'bg-primary-soft border-primary text-primary-soft-text'
                : 'bg-input border-border text-foreground/80 hover:bg-surface-subtle'
            }`}
          >
            <SunIcon className="w-4 h-4" />
            Light
          </button>

          <button
            type="button"
            aria-pressed={settings.theme === 'dark'}
            onClick={() => onUpdateSettings({ theme: 'dark' })}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
              settings.theme === 'dark'
                ? 'bg-primary-soft border-primary text-primary-soft-text'
                : 'bg-input border-border text-foreground/80 hover:bg-surface-subtle'
            }`}
          >
            <MoonIcon className="w-4 h-4" />
            Dark
          </button>
        </div>
      </section>

      {/* Daily Challenges preferences */}
      <section className="dose-card rounded-2xl bg-surface border border-border p-6 space-y-5">
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-1">
            Daily Challenges
          </h3>
          <p className="text-xs text-muted-foreground">
            Choose your default pace and topics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="pref-difficulty"
              className="block text-xs font-medium text-foreground/80 mb-1.5"
            >
              Preferred difficulty
            </label>
            <select
              id="pref-difficulty"
              value={settings.preferredDifficulty}
              onChange={(e) =>
                onUpdateSettings({ preferredDifficulty: e.target.value })
              }
              className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
            >
              {DIFFICULTIES.map((diff) => (
                <option key={diff} value={diff}>
                  {diff}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="pref-duration"
              className="block text-xs font-medium text-foreground/80 mb-1.5"
            >
              Preferred challenge duration
            </label>
            <select
              id="pref-duration"
              value={settings.preferredDuration}
              onChange={(e) =>
                onUpdateSettings({ preferredDuration: e.target.value })
              }
              className="w-full rounded-lg border border-input-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
            >
              <option value="5 min">5 minutes</option>
              <option value="10 min">10 minutes</option>
              <option value="15 min">15 minutes</option>
              <option value="20 min">20 minutes</option>
            </select>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-foreground/80 mb-2">
            Enabled categories
          </p>
          <div className="flex flex-wrap gap-2">
            {CHALLENGE_CATEGORIES.map((category) => {
              const enabled = settings.enabledCategories.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={enabled}
                  onClick={() => toggleCategory(category)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    enabled
                      ? 'bg-primary-soft border-primary-soft-border text-primary-soft-text'
                      : 'bg-transparent border-border text-muted-foreground hover:bg-surface-subtle'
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
      <section className="dose-card rounded-2xl bg-surface border border-border p-6">
        <h3 className="text-sm font-semibold text-foreground mb-2">
          General
        </h3>
        <div className="divide-y divide-border-subtle">
          <ToggleRow
            title="Start DOSE with Windows"
            description="Open DOSE when Windows starts."
            checked={settings.startWithWindows}
            onChange={(value) => onUpdateSettings({ startWithWindows: value })}
            badge="Visual only"
          />
          <ToggleRow
            title="Desktop notifications"
            description="Show desktop reminders."
            checked={settings.desktopNotifications}
            onChange={(value) =>
              onUpdateSettings({ desktopNotifications: value })
            }
            badge="Visual only"
          />
        </div>
      </section>

      {/* About */}
      <section className="dose-card rounded-2xl bg-surface border border-border p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">
          About DOSE
        </h3>
        <div className="space-y-2 text-sm text-foreground/80">
          <p className="italic text-primary-soft-text">
            “A little task. A little progress. Every day.”
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            DOSE turns overwhelming work into small, achievable steps.
          </p>
          <div className="pt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground">
            <span>
              Version:{' '}
              <strong className="font-medium text-foreground">
                0.2.0 (Phase 2 UI)
              </strong>
            </span>
            <span>
              Platform:{' '}
              <strong className="font-mono font-medium text-foreground">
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
