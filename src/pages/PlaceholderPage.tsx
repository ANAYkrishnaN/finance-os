type PlaceholderPageProps = {
  title: string;
};

export const PlaceholderPage = ({ title }: PlaceholderPageProps) => {
  return (
    <div className="flex min-h-screen flex-col justify-between p-8">
      <div>
        <div className="text-xs uppercase tracking-[0.24em] text-muted">Phase 1 Module</div>
        <h1 className="mt-3 text-4xl font-semibold text-white">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          This screen is wired into routing and the application shell, but business workflows for{" "}
          {title.toLowerCase()} begin in later phases.
        </p>
      </div>

      <div className="rounded-[24px] border border-white/10 bg-white/5 p-6">
        <div className="text-sm font-medium text-white">Scaffold status</div>
        <div className="mt-2 text-sm leading-6 text-muted">
          Local navigation, theming, and data layer are in place. Detailed forms, calculations, and
          reports are intentionally deferred.
        </div>
      </div>
    </div>
  );
};
