function ProgressCard({ label, value, helper, icon: Icon }) {
  return (
    <div className="dose-card rounded-2xl bg-surface border border-border p-5">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
        {Icon && (
          <div className="w-7 h-7 rounded-lg bg-primary-soft text-primary-soft-text flex items-center justify-center">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <p className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
        {value}
      </p>
      {helper && (
        <p className="mt-1 text-xs text-muted-foreground">{helper}</p>
      )}
    </div>
  );
}

export default ProgressCard;
