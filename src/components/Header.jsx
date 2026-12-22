function Header({ eyebrow, title, description, action }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-xs font-medium text-[#686672] dark:text-[#9a98a5] mb-1.5">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-semibold tracking-tight text-[#1e1d22] dark:text-[#f3f2f5]">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 text-sm text-[#686672] dark:text-[#9a98a5] leading-relaxed max-w-2xl">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}

export default Header;
