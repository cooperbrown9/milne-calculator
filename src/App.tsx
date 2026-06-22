import { useState } from 'react';
import './App.css';

import BrixSelector from './components/BrixSelector';
import TabBar, { type TabId } from './components/TabBar';
import BrixTab from './components/BrixTab';
import DilutionTab, { type DilutionMode } from './components/DilutionTab';
import JuicesTab from './components/JuicesTab';
import CostTab from './components/CostTab';

import {
  composeBrix,
  metricsForBrix,
  computeCost,
  EMPTY_METRICS,
  EMPTY_COST,
} from './calc';
import type { CostUnit, Juice } from './data/types';

export default function App() {
  const [screen, setScreen] = useState<'start' | 'calc'>('start');

  // Starting brix
  const [startWhole, setStartWhole] = useState(10);
  const [startDecimal, setStartDecimal] = useState(0);

  // Tabs
  const [activeTab, setActiveTab] = useState<TabId>(0);

  // Dilution
  const [dilWhole, setDilWhole] = useState(8);
  const [dilDecimal, setDilDecimal] = useState(0);
  const [dilMode, setDilMode] = useState<DilutionMode>('volume');

  // Brix tab unit toggle
  const [onImperial, setOnImperial] = useState(true);

  // Cost
  const [price, setPrice] = useState('');
  const [costUnit, setCostUnit] = useState<CostUnit | null>(null);

  // Juices
  const [selectedJuice, setSelectedJuice] = useState<string | null>(null);

  const startingBrix = composeBrix(startWhole, startDecimal);
  const startingMetrics = metricsForBrix(startingBrix) ?? EMPTY_METRICS;

  const cost = costUnit
    ? computeCost(parseFloat(price) || 0, costUnit, startingMetrics)
    : EMPTY_COST;

  const handleJuiceSelect = (juice: Juice) => {
    const whole = Math.floor(juice.brix);
    const decimal = Math.round((juice.brix - whole) * 10);
    setDilWhole(whole);
    setDilDecimal(decimal);
    setSelectedJuice(juice.name);
    setActiveTab(1);
  };

  if (screen === 'start') {
    return (
      <div className="app start-screen">
        <header className="brand">
          <h1>Milne</h1>
          <p>Brix Calculator</p>
        </header>
        <div className="start-card">
          <p className="section-title">Select your starting Brix value</p>
          <BrixSelector
            whole={startWhole}
            decimal={startDecimal}
            onChange={(w, d) => {
              setStartWhole(w);
              setStartDecimal(d);
            }}
          />
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setScreen('calc')}
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="calc-header">
        <button
          type="button"
          className="header-back"
          aria-label="Change starting value"
          onClick={() => setScreen('start')}
        >
          ‹
        </button>
        <span className="header-title">{startingBrix} Brix</span>
        <span className="header-brand">Milne</span>
      </header>

      <TabBar active={activeTab} onChange={setActiveTab} />

      <main className="calc-body">
        {activeTab === 0 && (
          <BrixTab
            whole={startWhole}
            decimal={startDecimal}
            onBrixChange={(w, d) => {
              setStartWhole(w);
              setStartDecimal(d);
            }}
            metrics={startingMetrics}
            onImperial={onImperial}
            onToggleImperial={() => setOnImperial((v) => !v)}
          />
        )}

        {activeTab === 1 && (
          <DilutionTab
            startingBrix={startingBrix}
            startingMetrics={startingMetrics}
            dilutionWhole={dilWhole}
            dilutionDecimal={dilDecimal}
            onDilutionChange={(w, d) => {
              setDilWhole(w);
              setDilDecimal(d);
            }}
            mode={dilMode}
            onToggleMode={() => setDilMode((m) => (m === 'volume' ? 'weight' : 'volume'))}
          />
        )}

        {activeTab === 2 && (
          <JuicesTab selectedName={selectedJuice} onSelect={handleJuiceSelect} />
        )}

        {activeTab === 3 && (
          <CostTab
            startingBrix={startingBrix}
            price={price}
            onPriceChange={setPrice}
            unit={costUnit}
            onUnitChange={setCostUnit}
            cost={cost}
            onReset={() => {
              setPrice('');
              setCostUnit(null);
            }}
          />
        )}
      </main>
    </div>
  );
}
