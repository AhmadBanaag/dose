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
    <aside className="w-60 shrink-0 h-full flex flex-col justify-between bg-white dark:bg-[#17171c] border-r border-[#e7e4dc] dark:border-[#2a2a33] px-3.5 py-5 select-none">
      <div>
        {/* Brand header */}
        <div className="px-2.5 mb-7">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#6d5ce7] text-white flex items-center justify-center shadow-sm">
              <span className="text-sm font-bold tracking-tight">D</span>
            </div>
            <div>
              <h1 className="text-[15px] font-semibold tracking-tight text-[#1e1d22] dark:text-[#f3f2f5] leading-none">
                DOSE
              </h1>
              <p className="mt-1 text-[11px] text-[#686672] dark:text-[#9a98a5] leading-none">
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
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#f1effd] text-[#5b4bd6] dark:bg-[#6d5ce7]/20 dark:text-[#b4a9fb]'
                    : 'text-[#55535e] hover:bg-[#f5f3ee] hover:text-[#1e1d22] dark:text-[#a8a6b3] dark:hover:bg-[#22222a] dark:hover:text-[#f3f2f5]'
                }`}
              >
                <Icon
                  className={`w-[17px] h-[17px] shrink-0 ${
                    isActive
                      ? 'text-[#6d5ce7] dark:text-[#a99df9]'
                      : 'text-[#7c7985] dark:text-[#82808e]'
                  }`}
                />
                <span>{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#6d5ce7] dark:bg-[#a99df9]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="space-y-3 pt-4 border-t border-[#eeebe4] dark:border-[#26262f]">
        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors duration-150 cursor-pointer ${
            activePage === 'settings'
              ? 'bg-[#f1effd] text-[#5b4bd6] dark:bg-[#6d5ce7]/20 dark:text-[#b4a9fb]'
              : 'text-[#55535e] hover:bg-[#f5f3ee] hover:text-[#1e1d22] dark:text-[#a8a6b3] dark:hover:bg-[#22222a] dark:hover:text-[#f3f2f5]'
          }`}
        >
          <SettingsIcon
            className={`w-[17px] h-[17px] shrink-0 ${
              activePage === 'settings'
                ? 'text-[#6d5ce7] dark:text-[#a99df9]'
                : 'text-[#7c7985] dark:text-[#82808e]'
            }`}
          />
          <span>Settings</span>
          {activePage === 'settings' && (
            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#6d5ce7] dark:bg-[#a99df9]" />
          )}
        </button>

        {/* Local user placeholder */}
        <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-[#f8f7f4] dark:bg-[#202028]">
          <div className="w-8 h-8 rounded-full bg-[#e9e5fd] dark:bg-[#6d5ce7]/25 text-[#5b4bd6] dark:text-[#c5bdfc] flex items-center justify-center text-xs font-semibold shrink-0">
            A
          </div>
          <div className="min-w-0">
            <p className="text-[12.5px] font-medium text-[#1e1d22] dark:text-[#f3f2f5] truncate">
              Welcome back
            </p>
            <p className="text-[11px] text-[#686672] dark:text-[#9694a2] truncate">
              Local workspace
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
