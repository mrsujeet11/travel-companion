import { useEffect, useState } from "react";
import type { Trip } from "./types";
import type { TempUnit } from "./lib/format";
import TripPlanner from "./components/TripPlanner";
import Briefing from "./components/Briefing";

export default function App() {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [unit, setUnit] = useState<TempUnit>(
    () => (localStorage.getItem("tm-unit") as TempUnit) || "C"
  );
  const todayISO = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    localStorage.setItem("tm-unit", unit);
  }, [unit]);

  if (trip) {
    // Briefing fills the whole browser and adapts to its width.
    return (
      <Briefing
        trip={trip}
        onBack={() => setTrip(null)}
        unit={unit}
        onUnitChange={setUnit}
      />
    );
  }

  // Planner fills the browser and adapts to its width.
  return <TripPlanner onPlan={setTrip} todayISO={todayISO} />;
}
