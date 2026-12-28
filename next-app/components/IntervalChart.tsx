import type { Lang } from '@/lib/i18n';
import { formatNumber, type IntervalChartData } from '@/lib/consulting';

/** Estimates with their intervals, one row each. Built in HTML so the text stays readable on a phone. */
export function IntervalChart({ chart, lang }: { chart: IntervalChartData; lang: Lang }) {
  const at = (value: number) => `${(value / chart.max) * 100}%`;
  const format = (value: number) => formatNumber(value, lang, chart.decimals);
  const between = lang === 'es' ? 'a' : 'to';

  return (
    <figure className="case-chart">
      <figcaption>{chart.title}</figcaption>
      <div className="chart-grid">
        <span className="chart-axis-name">{chart.yLabel}</span>
        <div className="chart-top">
          {chart.reference && (
            <span className="chart-reference-label" style={{ left: at(chart.reference.value) }}>
              {chart.reference.label}
            </span>
          )}
        </div>
        {chart.rows.map((row) => (
          <div className="chart-row" key={row.label}>
            <span className="chart-label">
              {row.label}
              <span className="chart-value">
                <strong>{format(row.value)}</strong> ({format(row.low)} {between} {format(row.high)})
              </span>
            </span>
            <div className="chart-track" aria-hidden="true">
              {chart.ticks.map((tick) => (
                <i key={tick} className="chart-gridline" style={{ left: at(tick) }} />
              ))}
              {chart.reference && (
                <i className="chart-reference" style={{ left: at(chart.reference.value) }} />
              )}
              <i className="chart-interval" style={{ left: at(row.low), width: at(row.high - row.low) }} />
              <i className="chart-point" style={{ left: at(row.value) }} />
            </div>
          </div>
        ))}
        <div className="chart-ticks" aria-hidden="true">
          {chart.ticks.map((tick) => (
            <span key={tick} style={{ left: at(tick) }}>
              {formatNumber(tick, lang)}
            </span>
          ))}
        </div>
        <span className="chart-axis-name chart-x-name">{chart.xLabel}</span>
      </div>
      <p className="case-note">{chart.note}</p>
    </figure>
  );
}
