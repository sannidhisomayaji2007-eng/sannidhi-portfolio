import { useEffect, useMemo, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

interface ExpenseEntry {
  id: string;
  label: string;
  category: 'Food & Dining' | 'Transport' | 'Cloud & Tools' | 'Academics';
  amount: number;
}

const INITIAL_EXPENSES: ExpenseEntry[] = [
  { id: '1', label: 'Campus Mess & Coffee', category: 'Food & Dining', amount: 3400 },
  { id: '2', label: 'Bengaluru Metro Pass', category: 'Transport', amount: 1450 },
  { id: '3', label: 'Cloud GPU Credits', category: 'Cloud & Tools', amount: 1800 },
  { id: '4', label: 'ML Reference Books', category: 'Academics', amount: 1150 },
];

interface CorridorHotspot {
  id: string;
  name: string;
  region: string;
  baseRisk: number;
  incidents90d: number;
  peakWindow: string;
  recommendation: string;
  coords: { x: number; y: number }[];
}

const CORRIDORS: CorridorHotspot[] = [
  {
    id: 'orr-bellandur',
    name: 'Outer Ring Road — Bellandur',
    region: 'Bengaluru',
    baseRisk: 68,
    incidents90d: 19,
    peakWindow: '18:30 – 21:00 IST',
    recommendation:
      'Deploy dynamic speed advisories and improve LED illumination 200m prior to service-road merge.',
    coords: [
      { x: 24, y: 66 },
      { x: 46, y: 48 },
      { x: 68, y: 36 },
      { x: 82, y: 28 },
    ],
  },
  {
    id: 'silk-board',
    name: 'Silk Board Junction Loop',
    region: 'Bengaluru',
    baseRisk: 74,
    incidents90d: 24,
    peakWindow: '08:45 – 11:15 IST',
    recommendation:
      'Synchronize pedestrian signal phase and enforce lane-channeling barriers near flyover ramp.',
    coords: [
      { x: 18, y: 32 },
      { x: 38, y: 42 },
      { x: 60, y: 58 },
      { x: 78, y: 70 },
    ],
  },
  {
    id: 'nh66-udupi',
    name: 'NH-66 Coastal Curve — Manipal/Udupi',
    region: 'Udupi',
    baseRisk: 59,
    incidents90d: 11,
    peakWindow: '20:00 – 23:30 IST',
    recommendation:
      'Install reflective chevron markers and wet-surface rumble strips ahead of curved overpass.',
    coords: [
      { x: 20, y: 74 },
      { x: 42, y: 56 },
      { x: 58, y: 34 },
      { x: 84, y: 24 },
    ],
  },
];

function ExpenseAIDemo() {
  const [budget, setBudget] = useState(12000);
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(INITIAL_EXPENSES);
  const [newLabel, setNewLabel] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState<ExpenseEntry['category']>('Food & Dining');

  const totalSpent = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses]
  );

  const remaining = budget - totalSpent;
  const utilization = Math.min(100, Math.round((totalSpent / Math.max(budget, 1)) * 100));

  const categoryTotals = useMemo(() => {
    const map: Record<ExpenseEntry['category'], number> = {
      'Food & Dining': 0,
      Transport: 0,
      'Cloud & Tools': 0,
      Academics: 0,
    };
    expenses.forEach((item) => {
      map[item.category] += item.amount;
    });
    return map;
  }, [expenses]);

  const topCategory = useMemo(() => {
    const entries = Object.entries(categoryTotals) as [ExpenseEntry['category'], number][];
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0];
  }, [categoryTotals]);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(newAmount);
    if (!newLabel.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) return;

    setExpenses((prev) => [
      {
        id: String(Date.now()),
        label: newLabel.trim(),
        category: newCategory,
        amount: Math.round(parsedAmount),
      },
      ...prev,
    ]);
    setNewLabel('');
    setNewAmount('');
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <div className="rounded bg-secondary-bg border border-outline-variant p-gutter-md">
          <p className="font-label text-label-md text-secondary-text">Monthly Budget</p>
          <p className="font-headline text-headline-md text-main-text tabular-nums mt-1">
            ₹{budget.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded bg-secondary-bg border border-outline-variant p-gutter-md">
          <p className="font-label text-label-md text-secondary-text">Total Spent</p>
          <p className="font-headline text-headline-md text-secondary-accent tabular-nums mt-1">
            ₹{totalSpent.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded bg-secondary-bg border border-outline-variant p-gutter-md">
          <p className="font-label text-label-md text-secondary-text">Projected Savings</p>
          <p
            className={`font-headline text-headline-md tabular-nums mt-1 ${
              remaining >= 0 ? 'text-success' : 'text-error'
            }`}
          >
            {remaining >= 0
              ? `₹${remaining.toLocaleString('en-IN')}`
              : `-₹${Math.abs(remaining).toLocaleString('en-IN')}`}
          </p>
        </div>
      </div>

      <div className="rounded bg-secondary-bg border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <label htmlFor="budget-slider" className="font-headline text-label-lg text-main-text">
            Adjust Monthly Budget Target
          </label>
          <span className="font-label text-label-md text-secondary-accent tabular-nums">
            {utilization}% utilized
          </span>
        </div>
        <input
          id="budget-slider"
          type="range"
          min={5000}
          max={25000}
          step={500}
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-full accent-primary-accent cursor-pointer"
        />
        <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
          <div
            className={`h-full transition-all duration-200 ${
              utilization > 90 ? 'bg-error' : 'bg-secondary-accent'
            }`}
            style={{ width: `${utilization}%` }}
          />
        </div>
      </div>

      <div className="rounded bg-primary-container/25 border border-primary-accent/40 p-gutter-md flex items-start gap-gutter-sm">
        <span className="material-symbols-outlined text-[20px] text-secondary-accent shrink-0 mt-0.5">
          auto_awesome
        </span>
        <div>
          <p className="font-headline text-label-lg text-main-text">AI Spending Insight</p>
          <p className="font-body text-body-sm text-secondary-text mt-0.5">
            {remaining < 0
              ? `You have exceeded your budget by ₹${Math.abs(remaining).toLocaleString(
                  'en-IN'
                )}. Trimming 20% from ${topCategory[0]} recovers ₹${Math.round(
                  topCategory[1] * 0.2
                ).toLocaleString('en-IN')} this month.`
              : `${topCategory[0]} currently accounts for ₹${topCategory[1].toLocaleString(
                  'en-IN'
                )} (${Math.round(
                  (topCategory[1] / Math.max(totalSpent, 1)) * 100
                )}% of spending). Staying under ₹${Math.round(budget * 0.8).toLocaleString(
                  'en-IN'
                )} keeps your savings streak intact.`}
          </p>
        </div>
      </div>

      <form onSubmit={handleAddExpense} className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm">
        <input
          type="text"
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          placeholder="Add expense item..."
          aria-label="Expense description"
          className="sm:col-span-5 rounded bg-secondary-bg border border-outline px-3 py-2 font-body text-body-sm text-main-text placeholder:text-secondary-text/60 focus:outline-none focus:border-secondary-accent"
        />
        <select
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value as ExpenseEntry['category'])}
          aria-label="Expense category"
          className="sm:col-span-3 rounded bg-secondary-bg border border-outline px-3 py-2 font-body text-body-sm text-main-text focus:outline-none focus:border-secondary-accent"
        >
          <option value="Food & Dining">Food &amp; Dining</option>
          <option value="Transport">Transport</option>
          <option value="Cloud & Tools">Cloud &amp; Tools</option>
          <option value="Academics">Academics</option>
        </select>
        <input
          type="number"
          min={1}
          value={newAmount}
          onChange={(e) => setNewAmount(e.target.value)}
          placeholder="Amount (₹)"
          aria-label="Expense amount"
          className="sm:col-span-2 rounded bg-secondary-bg border border-outline px-3 py-2 font-label text-label-md text-main-text placeholder:text-secondary-text/60 focus:outline-none focus:border-secondary-accent"
        />
        <button
          type="submit"
          className="sm:col-span-2 px-3 py-2 rounded bg-primary text-on-primary font-headline text-label-lg hover:bg-primary-accent transition-colors cursor-pointer whitespace-nowrap"
        >
          Add
        </button>
      </form>

      <div className="max-h-44 overflow-y-auto divide-y divide-outline-variant border border-outline-variant rounded bg-secondary-bg">
        {expenses.map((item) => (
          <div key={item.id} className="px-gutter-md py-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="font-body text-body-sm text-main-text">{item.label}</p>
              <p className="font-label text-label-sm text-secondary-text">{item.category}</p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-md text-main-text tabular-nums">
                ₹{item.amount.toLocaleString('en-IN')}
              </span>
              <button
                type="button"
                onClick={() => setExpenses((prev) => prev.filter((e) => e.id !== item.id))}
                aria-label={`Remove ${item.label}`}
                className="text-secondary-text hover:text-error transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RoadSafeAIDemo() {
  const [selectedId, setSelectedId] = useState(CORRIDORS[0].id);
  const [condition, setCondition] = useState<'clear' | 'rain' | 'night'>('rain');

  const corridor = CORRIDORS.find((c) => c.id === selectedId) ?? CORRIDORS[0];
  const multiplier = condition === 'clear' ? 0.85 : condition === 'rain' ? 1.18 : 1.12;
  const computedRisk = Math.min(98, Math.round(corridor.baseRisk * multiplier));
  const riskTier = computedRisk >= 75 ? 'High Risk' : computedRisk >= 55 ? 'Elevated' : 'Moderate';

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-wrap gap-gutter-xs">
          {CORRIDORS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3 py-1.5 rounded font-headline text-label-md transition-colors cursor-pointer ${
                selectedId === item.id
                  ? 'bg-primary text-on-primary'
                  : 'bg-secondary-bg border border-outline-variant text-secondary-text hover:text-main-text'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 rounded bg-secondary-bg border border-outline-variant">
          {(
            [
              { id: 'clear', label: 'Clear Day' },
              { id: 'rain', label: 'Heavy Rain' },
              { id: 'night', label: 'Night Fog' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setCondition(mode.id)}
              className={`px-2.5 py-1 rounded font-label text-label-sm transition-colors cursor-pointer ${
                condition === mode.id
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-secondary-text hover:text-main-text'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Geospatial Heatmap Visualization */}
      <div className="relative rounded-lg border border-outline-variant bg-secondary-bg p-gutter-md overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-headline text-title-md text-main-text">{corridor.name}</p>
            <p className="font-label text-label-sm text-secondary-text">
              {corridor.region} • Peak Risk Window: {corridor.peakWindow}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full font-label text-label-md tabular-nums ${
              computedRisk >= 75
                ? 'bg-error/20 text-error border border-error/40'
                : 'bg-secondary-container/60 text-on-secondary-container border border-secondary-accent/40'
            }`}
          >
            {riskTier} • {computedRisk}/100
          </span>
        </div>

        <svg
          viewBox="0 0 100 44"
          className="w-full h-44 rounded bg-primary-bg border border-outline-variant/60"
          role="img"
          aria-label={`Risk heatmap plot for ${corridor.name}`}
        >
          {/* Subtle grid */}
          <path
            d="M0 11 H100 M0 22 H100 M0 33 H100 M25 0 V44 M50 0 V44 M75 0 V44"
            stroke="#2A3040"
            strokeWidth="0.35"
          />
          {/* Corridor route line */}
          <polyline
            fill="none"
            stroke="#6366F1"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={corridor.coords.map((p) => `${p.x},${p.y * 0.44}`).join(' ')}
          />
          {/* Risk hotspot rings */}
          {corridor.coords.map((pt, index) => {
            const radius = index === 1 || index === 2 ? 7 : 4.5;
            const fill = computedRisk >= 75 ? '#DE3730' : '#06B6D4';
            return (
              <g key={`${pt.x}-${pt.y}`}>
                <circle cx={pt.x} cy={pt.y * 0.44} r={radius} fill={fill} fillOpacity="0.22" />
                <circle cx={pt.x} cy={pt.y * 0.44} r={1.8} fill={fill} />
              </g>
            );
          })}
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm mt-3">
          <div className="rounded bg-card-bg/70 border border-outline-variant p-3">
            <p className="font-label text-label-sm text-secondary-text">90-Day Incidents</p>
            <p className="font-headline text-title-lg text-main-text tabular-nums mt-0.5">
              {corridor.incidents90d}
            </p>
          </div>
          <div className="rounded bg-card-bg/70 border border-outline-variant p-3 sm:col-span-2">
            <p className="font-label text-label-sm text-secondary-accent">
              AI Safety Intervention
            </p>
            <p className="font-body text-body-sm text-secondary-text mt-0.5">
              {corridor.recommendation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectDemoModal({ project, onClose }: ProjectDemoModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-primary-bg/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-card-bg border border-outline-variant shadow-2xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <div>
            <span className="font-label text-label-md text-secondary-accent uppercase tracking-wider">
              Interactive Project Preview • {project.category}
            </span>
            <h2 id="demo-modal-title" className="font-headline text-headline-md text-main-text mt-1">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project demo"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-secondary-bg text-secondary-text hover:text-main-text hover:border-secondary-accent transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {project.id === 'expense-ai' ? <ExpenseAIDemo /> : <RoadSafeAIDemo />}

        <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-outline-variant">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant font-label text-label-sm text-secondary-text"
              >
                {tech}
              </span>
            ))}
          </div>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-secondary-bg border border-outline text-main-text font-headline text-label-lg hover:border-secondary-accent transition-colors whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">code</span>
            <span>View Source</span>
          </a>
        </div>
      </div>
    </div>
  );
}
