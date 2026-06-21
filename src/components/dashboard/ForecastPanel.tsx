import { AlertCircle, Sparkles, TrendingUp } from "lucide-react";

type Recommendation = {
  id: string;
  title: string;
  detail: string;
  tone: "info" | "success" | "warning";
};

const toneIcon = {
  info: Sparkles,
  success: TrendingUp,
  warning: AlertCircle
} satisfies Record<Recommendation["tone"], typeof Sparkles>;

const toneClass = {
  info: "text-primary",
  success: "text-success",
  warning: "text-warning"
} satisfies Record<Recommendation["tone"], string>;

export const ForecastPanel = ({ recommendations }: { recommendations: Recommendation[] }) => {
  return (
    <section className="rounded-[24px] border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-muted">Local feed</div>
          <h2 className="mt-2 text-2xl font-semibold text-white">Recommendations shell</h2>
        </div>
        <div className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          Rule engine pending
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {recommendations.map((item) => {
          const Icon = toneIcon[item.tone];

          return (
            <article
              key={item.id}
              className="rounded-2xl border border-white/10 bg-black/10 p-4 transition hover:border-white/20"
            >
              <div className="flex items-start gap-3">
                <Icon className={`mt-0.5 h-4 w-4 ${toneClass[item.tone]}`} />
                <div>
                  <div className="text-sm font-medium text-white">{item.title}</div>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
