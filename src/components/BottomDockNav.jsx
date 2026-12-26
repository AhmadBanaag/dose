import { BarChartIcon, FolderIcon, HomeIcon } from './Icons.jsx';

/**
 * Floating frosted-glass oval navigation dock modeled after the reference image.
 * Contains three clickable buttons:
 * - Left: first secondary page (default: Progress)
 * - Center: Home screen
 * - Right: other secondary page (default: Projects)
 */
function BottomDockNav({
  leftItem = { id: 'progress', label: 'Progress', icon: BarChartIcon },
  rightItem = { id: 'projects', label: 'Projects', icon: FolderIcon },
  onNavigate,
  homeLabel = 'Home',
}) {
  const LeftIcon = leftItem.icon;
  const RightIcon = rightItem.icon;

  return (
    <nav
      aria-label="Page navigation"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40"
    >
      <div className="flex items-center gap-2 sm:gap-3 rounded-full px-3 py-2 bg-[#caf0f8]/70 dark:bg-[#023e8a]/65 backdrop-blur-xl border border-[#48cae4]/70 dark:border-[#90e0ef]/40 shadow-[inset_0_1px_0_rgba(231,251,255,0.85),0_12px_32px_rgba(3,4,94,0.18)] dark:shadow-[inset_0_1px_0_rgba(231,251,255,0.22),0_12px_36px_rgba(3,4,94,0.55)]">
        {/* Left page button */}
        <button
          type="button"
          onClick={() => onNavigate(leftItem.id)}
          aria-label={leftItem.label}
          title={leftItem.label}
          className="group w-14 h-12 sm:w-16 sm:h-12 rounded-full flex items-center justify-center text-[#023e8a] dark:text-[#caf0f8] hover:bg-[#ade8f4]/80 dark:hover:bg-[#0077b6]/70 active:scale-95 transition-all duration-150 cursor-pointer"
        >
          <LeftIcon className="w-6 h-6 transition-transform duration-150 group-hover:scale-110" />
        </button>

        {/* Center highlighted pill: Home */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label={homeLabel}
          title={homeLabel}
          className="group w-[72px] h-12 sm:w-20 sm:h-12 rounded-full flex items-center justify-center bg-[#e7fbff]/90 dark:bg-[#00b4d8]/30 border border-[#90e0ef]/80 dark:border-[#48cae4]/60 text-[#03045e] dark:text-[#e7fbff] shadow-[inset_0_1px_0_rgba(231,251,255,0.95),0_4px_12px_rgba(0,119,182,0.16)] hover:bg-[#e7fbff] dark:hover:bg-[#00b4d8]/45 active:scale-95 transition-all duration-150 cursor-pointer"
        >
          <HomeIcon className="w-6 h-6 transition-transform duration-150 group-hover:scale-110" />
        </button>

        {/* Right page button */}
        <button
          type="button"
          onClick={() => onNavigate(rightItem.id)}
          aria-label={rightItem.label}
          title={rightItem.label}
          className="group w-14 h-12 sm:w-16 sm:h-12 rounded-full flex items-center justify-center text-[#023e8a] dark:text-[#caf0f8] hover:bg-[#ade8f4]/80 dark:hover:bg-[#0077b6]/70 active:scale-95 transition-all duration-150 cursor-pointer"
        >
          <RightIcon className="w-6 h-6 transition-transform duration-150 group-hover:scale-110" />
        </button>
      </div>
    </nav>
  );
}

export default BottomDockNav;
