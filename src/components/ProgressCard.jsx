function ProgressCard({ label, value, helper, icon: Icon }) {
  return (
    <div className="dose-card rounded-2xl bg-white dark:bg-[#19191f] border border-[#e7e4dc] dark:border-[#2a2a33] p-5">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-medium text-[#686672] dark:text-[#9a98a5]">
          {label}
        </span>
        {Icon && (
          <div className="w-7 h-7 rounded-lg bg-[#f4f2fe] dark:bg-[#6d5ce7]/15 text-[#6d5ce7] dark:text-[#a99df9] flex items-center justify-center">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <p className="text-2xl font-semibold tracking-tight text-[#1e1d22] dark:text-[#f3f2f5]">
        {value}
      </p>
      {helper && (
        <p className="mt-1 text-xs text-[#686672] dark:text-[#9a98a5]">{helper}</p>
      )}
    </div>
  );
}

export default ProgressCard;
