import type { CostBreakdown, CostUnit } from '../data/types';

interface CostTabProps {
  startingBrix: number;
  price: string;
  onPriceChange: (value: string) => void;
  unit: CostUnit | null;
  onUnitChange: (unit: CostUnit) => void;
  cost: CostBreakdown;
  onReset: () => void;
}

const UNIT_OPTIONS: { label: string; unit: CostUnit }[] = [
  { label: 'Cost/Gal', unit: 'perGal' },
  { label: 'Cost/LB', unit: 'perLB' },
  { label: 'Cost/Ton', unit: 'perMetricTon' },
  { label: 'Cost/Kg', unit: 'perKG' },
  { label: 'Cost/Solid LB', unit: 'perLBSolid' },
];

const STAT_META: { unit: CostUnit; label: string }[] = [
  { unit: 'perGal', label: 'Price per Gallon' },
  { unit: 'perLB', label: 'Price per LB' },
  { unit: 'perMetricTon', label: 'Price per Ton' },
  { unit: 'perKG', label: 'Price per KG' },
  { unit: 'perLBSolid', label: 'Price per Solid LB' },
];

export default function CostTab({
  startingBrix,
  price,
  onPriceChange,
  unit,
  onUnitChange,
  cost,
  onReset,
}: CostTabProps) {
  // Mirror the app: the entered unit is hidden, the other four are shown.
  const shownStats = STAT_META.filter((s) => s.unit !== unit);

  return (
    <div className="tab-panel cost-panel">
      <label className="cost-label" htmlFor="cost-price">
        Price
      </label>

      <div className="cost-input-row">
        <span className="cost-currency">$</span>
        <input
          id="cost-price"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          placeholder="0.00"
          value={price}
          onChange={(e) => onPriceChange(e.target.value)}
          className="cost-input"
        />
        <span className="cost-brix-badge">@ {startingBrix} Brix</span>
      </div>

      <div className="cost-options">
        {UNIT_OPTIONS.map((opt) => (
          <button
            type="button"
            key={opt.unit}
            className={`cost-option${opt.unit === unit ? ' is-active' : ''}`}
            onClick={() => onUnitChange(opt.unit)}
          >
            {opt.label}
          </button>
        ))}
        <button type="button" className="cost-option cost-reset" onClick={onReset}>
          Reset
        </button>
      </div>

      {unit ? (
        <div className="stat-grid cost-results">
          {shownStats.map((s) => (
            <div className="stat" key={s.unit}>
              <span className="stat-value">$ {cost[s.unit].toFixed(2)}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="cost-hint">Enter a price and choose a unit to see conversions.</p>
      )}
    </div>
  );
}
