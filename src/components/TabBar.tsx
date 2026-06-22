export type TabId = 0 | 1 | 2 | 3;

const TABS: { id: TabId; label: string }[] = [
  { id: 0, label: 'Brix' },
  { id: 1, label: 'Dilution' },
  { id: 2, label: 'Juices' },
  { id: 3, label: 'Cost' },
];

interface TabBarProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

export default function TabBar({ active, onChange }: TabBarProps) {
  return (
    <nav className="tab-bar">
      {TABS.map((t) => (
        <button
          type="button"
          key={t.id}
          className={`tab${t.id === active ? ' is-active' : ''}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}
