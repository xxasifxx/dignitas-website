import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

/** Steps the lumbar-belt undertaking passes through in "How it decides". */
export const BELT_GATES = [
  { id: "discovery", label: "Requirement tested" },
  { id: "development", label: "Product developed" },
  { id: "merit", label: "Workshop chosen on merit" },
  { id: "capital", label: "Capital matched" },
  { id: "shared", label: "Testing lab shared" },
] as const;
export type GateId = (typeof BELT_GATES)[number]["id"];
export type Seat = "capital" | "leadership" | "supplier" | "professional" | "client";

type State = {
  gates: Partial<Record<GateId, string>>;
  visited: string[];
  seat?: Seat;
  passGate: (id: GateId, outcome: string) => void;
  visit: (slug: string) => void;
  setSeat: (s: Seat) => void;
  reset: () => void;
};

export const useProspectus = create<State>()(
  persist(
    (set) => ({
      gates: {},
      visited: [],
      passGate: (id, outcome) => set((s) => ({ gates: { ...s.gates, [id]: outcome } })),
      visit: (slug) => set((s) => (s.visited.includes(slug) ? s : { visited: [...s.visited, slug] })),
      setSeat: (seat) => set({ seat }),
      reset: () => set({ gates: {}, visited: [], seat: undefined }),
    }),
    { name: "dignitas-prospectus", storage: createJSONStorage(() => sessionStorage) },
  ),
);
