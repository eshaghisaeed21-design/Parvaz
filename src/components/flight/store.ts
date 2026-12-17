import { create } from "zustand";
import type { Phase } from "@/lib/flight/sim";

export type Command = "start" | "pause" | "resume" | "restart";

type FlightState = {
  phase: Phase;
  score: number;
  best: number;
  newBest: boolean;
  showHint: boolean;
  muted: boolean;
  command: Command | null;
  setSnapshot: (s: {
    phase: Phase;
    score: number;
    best: number;
    newBest: boolean;
    showHint: boolean;
  }) => void;
  toggleMuted: () => void;
  request: (command: Command) => void;
  ack: () => void;
};

export const useFlight = create<FlightState>((set) => ({
  phase: "ready",
  score: 0,
  best: 0,
  newBest: false,
  showHint: false,
  muted: false,
  command: null,
  setSnapshot: (s) => set(s),
  toggleMuted: () => set((state) => ({ muted: !state.muted })),
  request: (command) => set({ command }),
  ack: () => set({ command: null }),
}));
