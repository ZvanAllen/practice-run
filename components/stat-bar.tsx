type StatBarProps = {
  label: string;
  value: number;
  hint?: string;
};

export function StatBar({ label, value, hint }: StatBarProps) {
  const tone =
    value >= 70 ? 'positive' : value >= 45 ? 'steady' : 'warning';

  return (
    <div className="stat-row">
      <div className="stat-meta">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="meter" aria-hidden="true">
        <div
          className={`meter-fill ${tone}`}
          style={{ width: `${value}%` }}
        />
      </div>
      {hint ? <p className="field-note">{hint}</p> : null}
    </div>
  );
}
