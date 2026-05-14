import { create } from "zustand";

export interface SimulationState {
  energyLevel: number; // 0-100
  factoryActivity: number; // 0-100
  carbonAbsorption: number; // 0-100
  employmentRate: number; // 0-100
  povertyLevel: number; // 0-100 (lower is better)
  pollutionLevel: number; // 0-100 (lower is better)
  aiEfficiency: number; // 0-100
}

interface SimulationStore extends SimulationState {
  setEnergyLevel: (v: number) => void;
  setFactoryActivity: (v: number) => void;
  setCarbonAbsorption: (v: number) => void;
  setEmploymentRate: (v: number) => void;
  tick: () => void;
  isRunning: boolean;
  toggleRunning: () => void;
  tickCount: number;
}

const calculateDerived = (state: SimulationState): Partial<SimulationState> => {
  const energyFactor = state.energyLevel / 100;
  const factoryFactor = state.factoryActivity / 100;
  const carbonFactor = state.carbonAbsorption / 100;

  // Employment depends on energy and factory activity
  const rawEmployment = (energyFactor * 40 + factoryFactor * 60) * 100;
  const targetEmployment = Math.min(100, rawEmployment);
  const smoothedEmployment =
    state.employmentRate + (targetEmployment - state.employmentRate) * 0.05;

  // Pollution depends on factory activity and carbon absorption
  const rawPollution = (factoryFactor * 70 - carbonFactor * 60) * 100;
  const targetPollution = Math.max(0, Math.min(100, rawPollution + 20));
  const smoothedPollution =
    state.pollutionLevel + (targetPollution - state.pollutionLevel) * 0.05;

  // Poverty decreases with employment
  const rawPoverty = 100 - smoothedEmployment * 0.9;
  const targetPoverty = Math.max(0, Math.min(100, rawPoverty));
  const smoothedPoverty =
    state.povertyLevel + (targetPoverty - state.povertyLevel) * 0.03;

  // AI efficiency improves with balanced system
  const balance =
    100 -
    Math.abs(energyFactor - factoryFactor) * 30 -
    Math.abs(carbonFactor - factoryFactor) * 20;
  const targetAI = Math.min(100, Math.max(0, balance));
  const smoothedAI = state.aiEfficiency + (targetAI - state.aiEfficiency) * 0.08;

  return {
    employmentRate: Math.round(smoothedEmployment * 10) / 10,
    pollutionLevel: Math.round(smoothedPollution * 10) / 10,
    povertyLevel: Math.round(smoothedPoverty * 10) / 10,
    aiEfficiency: Math.round(smoothedAI * 10) / 10,
  };
};

// Helper to recalculate derived values after a primary value changes
const setAndRecalc = (
  key: keyof SimulationState,
  value: number,
  set: (fn: (s: SimulationStore) => Partial<SimulationStore>) => void,
  get: () => SimulationStore
) => {
  const current = get();
  const newState = { ...current, [key]: value } as SimulationState;
  const derived = calculateDerived(newState);
  set({ ...derived, [key]: value });
};

export const useSimulationStore = create<SimulationStore>((set, get) => ({
  energyLevel: 65,
  factoryActivity: 55,
  carbonAbsorption: 50,
  employmentRate: 50,
  povertyLevel: 55,
  pollutionLevel: 45,
  aiEfficiency: 60,
  isRunning: false,
  tickCount: 0,

  setEnergyLevel: (v) => setAndRecalc("energyLevel", v, set, get),
  setFactoryActivity: (v) => setAndRecalc("factoryActivity", v, set, get),
  setCarbonAbsorption: (v) => setAndRecalc("carbonAbsorption", v, set, get),
  setEmploymentRate: (v) => setAndRecalc("employmentRate", v, set, get),

  toggleRunning: () => set((s) => ({ isRunning: !s.isRunning })),

  tick: () => {
    const state = get();
    if (!state.isRunning) return;
    const derived = calculateDerived(state);
    set({ ...derived, tickCount: state.tickCount + 1 });
  },
}));
