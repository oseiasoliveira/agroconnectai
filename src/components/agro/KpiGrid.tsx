import type { KpiMetric } from "./types";

type KpiGridProps = {
  metrics: KpiMetric[];
};

export function KpiGrid({ metrics }: KpiGridProps) {
  return (
    <section className="agro-kpi-grid">
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <article className="agro-card agro-kpi-card" key={metric.label}>
            <div className={`agro-kpi-icon agro-kpi-${metric.tone}`}>
              <Icon aria-hidden="true" />
            </div>
            <div>
              <small>{metric.label}</small>
              <h3>{metric.value}</h3>
              <small
                className={
                  metric.tone === "green"
                    ? "agro-success-text"
                    : metric.tone === "red"
                      ? "agro-danger-text"
                      : "agro-warning-text"
                }
              >
                {metric.helper}
              </small>
            </div>
          </article>
        );
      })}
    </section>
  );
}
