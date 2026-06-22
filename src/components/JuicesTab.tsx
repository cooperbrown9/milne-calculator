import juicesRaw from '../data/juice-list.json';
import type { Juice } from '../data/types';

const juices = juicesRaw as Juice[];

interface JuicesTabProps {
  selectedName: string | null;
  onSelect: (juice: Juice) => void;
}

export default function JuicesTab({ selectedName, onSelect }: JuicesTabProps) {
  return (
    <div className="tab-panel juices-panel">
      <div className="juices-header">
        <p className="section-title">Single Strength Brix Values</p>
        <p className="section-subtitle">Select a juice to set the dilution target</p>
      </div>

      <div className="juices-list">
        {juices.map((juice) => {
          const active = juice.name === selectedName;
          return (
            <button
              type="button"
              key={juice.name}
              className={`juice-row${active ? ' is-active' : ''}`}
              onClick={() => onSelect(juice)}
            >
              <span className="juice-name">{juice.name}</span>
              <span className="juice-brix">{juice.brix}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
