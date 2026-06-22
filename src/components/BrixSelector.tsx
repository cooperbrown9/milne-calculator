import { useEffect, useRef } from 'react';

interface BrixSelectorProps {
  whole: number; // selected whole part, e.g. 11
  decimal: number; // selected decimal part in tenths, 0-9
  onChange: (whole: number, decimal: number) => void;
  minWhole?: number;
  maxWhole?: number;
}

const range = (start: number, end: number): number[] => {
  const out: number[] = [];
  for (let i = start; i <= end; i++) out.push(i);
  return out;
};

/**
 * Two scrollable columns (whole numbers + tenths), mirroring the React Native
 * brix/dilution pickers. The selected value is highlighted and scrolled into view.
 */
export default function BrixSelector({
  whole,
  decimal,
  onChange,
  minWhole = 1,
  maxWhole = 76,
}: BrixSelectorProps) {
  const wholes = range(minWhole, maxWhole);
  const decimals = range(0, 9);

  const wholeColRef = useRef<HTMLDivElement>(null);
  const decimalColRef = useRef<HTMLDivElement>(null);

  // Keep the active value centered when it changes.
  useEffect(() => {
    wholeColRef.current
      ?.querySelector('.is-selected')
      ?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [whole]);

  useEffect(() => {
    decimalColRef.current
      ?.querySelector('.is-selected')
      ?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [decimal]);

  return (
    <div className="brix-selector">
      <div className="brix-display">
        <span className="brix-display-value">
          {whole}.{decimal}
        </span>
        <span className="brix-display-label">BRIX</span>
      </div>

      <div className="brix-columns">
        <div className="brix-column" ref={wholeColRef}>
          {wholes.map((w) => (
            <button
              type="button"
              key={w}
              className={`brix-cell${w === whole ? ' is-selected' : ''}`}
              onClick={() => onChange(w, decimal)}
            >
              {w}
            </button>
          ))}
        </div>

        <div className="brix-column" ref={decimalColRef}>
          {decimals.map((d) => (
            <button
              type="button"
              key={d}
              className={`brix-cell${d === decimal ? ' is-selected' : ''}`}
              onClick={() => onChange(whole, d)}
            >
              .{d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
