import { createRoot } from "react-dom/client";
import { FlightCanvas } from "@/components/flight/flight-canvas";
import { Hud } from "@/components/flight/hud";
import "@/styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("root missing");

createRoot(root).render(
  <main className="game-root">
    <FlightCanvas />
    <Hud />
  </main>,
);
