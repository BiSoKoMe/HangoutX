interface Metric {
  label: string;
  value: string | number;
  caption: string;
}

interface Props {
  metrics: Metric[];
}

export const AdminMetrics = ({ metrics }: Props) => (
  <div className="grid gap-4 md:grid-cols-3">
    {metrics.map((metric) => (
      <div key={metric.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{metric.label}</p>
        <p className="mt-3 text-3xl font-semibold text-slate-900">{metric.value}</p>
        <p className="text-sm text-slate-500">{metric.caption}</p>
      </div>
    ))}
  </div>
);

