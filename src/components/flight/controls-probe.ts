export type ControlsProbe = {
  getYaw: () => number;
  getSpeed: () => number;
  getPitch: () => number;
  getY: () => number;
  setSteer: (v: number) => void;
  setKeys: (codes: string[]) => void;
};

declare global {
  interface Window {
    __controlsTest?: ControlsProbe;
  }
}
