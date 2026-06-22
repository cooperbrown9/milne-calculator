import BrixSelector from './BrixSelector';
import { diluteWeightToVolume, diluteVolumeToWeight } from '../calc';
import type { BrixMetrics } from '../data/types';

export type DilutionMode = 'volume' | 'weight';

interface DilutionTabProps {
  startingBrix: number;
  startingMetrics: BrixMetrics;
  dilutionWhole: number;
  dilutionDecimal: number;
  onDilutionChange: (whole: number, decimal: number) => void;
  mode: DilutionMode;
  onToggleMode: () => void;
}

export default function DilutionTab({
  startingBrix,
  startingMetrics,
  dilutionWhole,
  dilutionDecimal,
  onDilutionChange,
  mode,
  onToggleMode,
}: DilutionTabProps) {
  const dilutionBrix = parseFloat(`${dilutionWhole}.${dilutionDecimal}`);

  const result =
    mode === 'volume'
      ? diluteWeightToVolume(startingBrix, dilutionBrix, startingMetrics)
      : diluteVolumeToWeight(startingBrix, dilutionBrix);

  return (
    <div className="tab-panel">
      <BrixSelector
        whole={dilutionWhole}
        decimal={dilutionDecimal}
        onChange={onDilutionChange}
      />

      <p className="section-title">Dilute From</p>

      <div className="from-to">
        <div className="from-to-item">
          <span className="from-to-value">{startingBrix}</span>
          <span className="from-to-label">BRIX</span>
        </div>
        <span className="from-to-arrow">→</span>
        <div className="from-to-item">
          <span className="from-to-value">{dilutionBrix}</span>
          <span className="from-to-label">BRIX</span>
        </div>
      </div>

      <div className="dilution-result">
        <div className="dilution-stat">
          <span className="dilution-value">{result.waterPerc.toFixed(2)}%</span>
          <span className="dilution-label">Water</span>
        </div>
        <div className="dilution-mode">{mode === 'volume' ? 'By Volume' : 'By Weight'}</div>
        <div className="dilution-stat">
          <span className="dilution-value">{result.productPerc.toFixed(2)}%</span>
          <span className="dilution-label">Concentrate</span>
        </div>
      </div>

      <button type="button" className="btn btn-green" onClick={onToggleMode}>
        {mode === 'volume' ? 'Volume to Weight' : 'Weight to Volume'}
      </button>
    </div>
  );
}
