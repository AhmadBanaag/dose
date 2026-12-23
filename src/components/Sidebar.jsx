import {
  BarChartIcon,
  FolderIcon,
  HomeIcon,
  SettingsIcon,
  SparkleIcon,
} from './Icons.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'challenges', label: 'Daily Challenges', icon: SparkleIcon },
  { id: 'projects', label: 'My Projects', icon: FolderIcon },
  { id: 'progress', label: 'Progress', icon: BarChartIcon },
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="w-60 shrink-0 h-full flex flex-col justify-between bg-sidebar border-r border-border px-3.5 py-5 select-none">
      <div>
        {/* Brand header */}
        <div className="px-2.5 mb-7">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
              <span className="text-sm font-bold tracking-tight">D</span>
            </div>
            <div>
              <h1 className="text-[15px] font-semibold tracking-tight text-foreground leading-none">
                DOSE
              </h1>
              <p className="mt-1 text-[11px] text-muted-foreground leading-none">
                Small steps, every day
              </p>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <nav aria-label="Main navigation" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-primary-soft text-primary-soft-text'
                    : 'text-muted-foreground hover:bg-surface-subtle hover:text-foreground'
                }`}
              >
                <Icon
                  className={`w-[17px] h-[17px] shrink-0 ${
                    isActive ? 'text-primary-soft-text' : 'text-muted-foreground'
                  }`}
                />
                <span>{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="space-y-3 pt-4 border-t border-border-subtle">
        <button
          type="button"
          aria-current={activePage === 'settings' ? 'page' : undefined}
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors duration-150 cursor-pointer ${
            activePage === 'settings'
              ? 'bg-primary-soft text-primary-soft-text'
              : 'text-muted-foreground hover:bg-surface-subtle hover:text-foreground'
          }`}
        >
          <SettingsIcon
            className={`w-[17px] h-[17px] shrink-0 ${
              activePage === 'settings'
                ? 'text-primary-soft-text'
                : 'text-muted-foreground'
            }`}
          />
          <span>Settings</span>
          {activePage === 'settings' && (
            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
          )}
        </button>

        {/* Local user placeholder */}
        <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-surface-subtle">
          <div className="w-8 h-8 rounded-full bg-primary-soft border border-primary-soft-border text-primary-soft-text flex items-center justify-center text-xs font-semibold shrink-0">
            A
          </div>
          <div className="min-w-0">
            <p className="text-[12.5px] font-medium text-foreground truncate">
              Welcome back
            </p>
            <p className="text-[11px] text-muted-foreground truncate">
              Local workspace
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
