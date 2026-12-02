"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { temperature, type TempUnit } from "@/lib/format";

const STORAGE_KEY = "temp-unit";
const UnitContext = createContext<{ unit: TempUnit; setUnit: (u: TempUnit) => void }>({ unit: "C", setUnit: () => {} });

export function UnitProvider({ children }: { children: React.ReactNode }) {
  const [unit, setUnitState] = useState<TempUnit>("C");

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "F") setUnitState("F");
    } catch {}
  }, []);

  const setUnit = (u: TempUnit) => {
    setUnitState(u);
    try {
      localStorage.setItem(STORAGE_KEY, u);
    } catch {}
  };

  return <UnitContext.Provider value={{ unit, setUnit }}>{children}</UnitContext.Provider>;
}

export function UnitToggle() {
  const { unit, setUnit } = useContext(UnitContext);
  return (
    <div className="unit-toggle" role="group" aria-label="Temperature unit">
      {(["C", "F"] as const).map((u) => (
        <button key={u} type="button" aria-pressed={unit === u} onClick={() => setUnit(u)}>
          °{u}
        </button>
      ))}
    </div>
  );
}

export function Temp({ c }: { c: number | null }) {
  const { unit } = useContext(UnitContext);
  return <>{temperature(c, unit)}</>;
}
