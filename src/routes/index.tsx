import { createFileRoute } from "@tanstack/react-router";
import { FlightCanvas } from "@/components/flight/flight-canvas";
import { Hud } from "@/components/flight/hud";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main className="game-root">
      <FlightCanvas />
      <Hud />
    </main>
  );
}
