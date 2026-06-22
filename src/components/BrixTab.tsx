import BrixSelector from './BrixSelector';
import { toKilograms } from '../calc';
import type { BrixMetrics } from '../data/types';

interface BrixTabProps {
  whole: number;
  decimal: number;
  onBrixChange: (whole: number, decimal: number) => void;
  metrics: BrixMetrics;
  onImperial: boolean;
  onToggleImperial: () => void;
}

// Imperial shows the raw table value; metric multiplies by the kg rate (4 dp).
const fmt = (value: number, imperial: boolean): string =>
  imperial ? String(value) : toKilograms(value).toFixed(4);

export default function BrixTab({
  whole,
  decimal,
  onBrixChange,
  metrics,
  onImperial,
  onToggleImperial,
}: BrixTabProps) {
  const unit = onImperial ? 'LBs' : 'KGs';

  return (
    <div className="tab-panel">
      <BrixSelector whole={whole} decimal={decimal} onChange={onBrixChange} />

      <div className="gravity-bar">
        <span>Gravity</span>
        <span>{metrics.gravity}</span>
      </div>

      <div className="stat-grid">
        <div className="stat">
          <span className="stat-value">{fmt(metrics.solidLbsPerGal, onImperial)}</span>
          <span className="stat-label">{unit} Solid/Gallon</span>
        </div>
        <div className="stat">
          <span className="stat-value">{fmt(metrics.lbsPerGal, onImperial)}</span>
          <span className="stat-label">Total {unit}/Gallon</span>
        </div>
        <div className="stat">
          <span className="stat-value">{fmt(metrics.solidLbsPerMetricTon, onImperial)}</span>
          <span className="stat-label">Solid {unit}/Metric Ton</span>
        </div>
        <div className="stat">
          <span className="stat-value">{metrics.totalGallonspermetricTon}</span>
          <span className="stat-label">Gallons/Metric Ton</span>
        </div>
      </div>

      <button type="button" className="btn btn-primary" onClick={onToggleImperial}>
        {onImperial ? 'Convert to Metric' : 'Convert to Imperial'}
      </button>
    </div>
  );
}
