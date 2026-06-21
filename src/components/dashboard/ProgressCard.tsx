type ProgressCardProps = {
  label: string;
  value: string;
  subtitle: string;
  progress: number;
};

export const ProgressCard = ({ label, value, subtitle, progress }: ProgressCardProps) => {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-muted">{label}</div>
          <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-sm font-semibold text-primary">
          {progress}%
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      <p className="mt-3 text-sm leading-6 text-muted">{subtitle}</p>
    </div>
  );
};
