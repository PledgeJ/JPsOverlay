import { ColourPayload, Team, TeamColour } from "../../../types";

export interface Side {
  team: Team;
  score: number;
  ban: string;
  logo: string;
  colour: TeamColour;
}

export interface ScreenTheme {
  panel: string;    // card backgrounds
  border: string;   // card borders
  frame: string;    // camera frames
  accent: string;   // current map highlight
  text: string;     // main UI text
  muted: string;    // labels and placeholders
}

export function buildTheme(colourData: ColourPayload): ScreenTheme {
  const bg = colourData.background;

  return {
    panel: bg.main,
    border: bg.secondary,
    frame: bg.tertiary,
    accent: bg.accent,
    text: `color-mix(in srgb, ${bg.secondary}, white 85%)`,
    muted: `color-mix(in srgb, ${bg.secondary}, white 45%)`,
  };
}

// TRANSITION

/* ---------------------------------------------------------------- Layout */

export const SCREEN_HEIGHT = 1080;
export const EDGE = 28;          // gap at the top and bottom of the screen
export const BAR_HEIGHT = 120;   // bottom team bar

export const ROSTER_CARD_HEIGHT = 620;

export const ROSTER_GAP = (SCREEN_HEIGHT - EDGE - BAR_HEIGHT - ROSTER_CARD_HEIGHT) / 2;


export type IntermissionPage = 'cameras' | 'maps' | 'roster1' | 'roster2';

export const isRoster = (view: IntermissionPage): boolean => view === 'roster1' || view === 'roster2';

// Which pop-up the bottom bar shows, or 'teams' for none. The message pop-up wins while it's showing.
export type PopUpMode = 'teams' | 'roster1' | 'roster2' | 'message';

export const TIMING = {
  cameraSlide: 500,   // cameras sliding off or back on
  open: 600,          // map bars and player cards opening, or closing
  fade: 250,          // card contents fading in or out
  stagger: 60,        // gap between each camera or card starting
  popUp: 300,         // bottom bar swapping between team info and a pop-up
};

export const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';

// Everything that's leaving starts straight away. Everything that's arriving waits until
// the leaving parts have mostly gone, so any screen can switch to any other
// (cameras -> maps, maps -> roster 1, roster 1 -> roster 2, ...).
const CLOSE_AT = TIMING.fade * 0.6;                    // containers close once their contents have faded
export const ENTER_AT = CLOSE_AT + TIMING.open * 0.85;  // arrivals start once closing is nearly done

export function timing(active: boolean): { container: number; content: number; camera: number } {
  return active
    ? { container: ENTER_AT, content: ENTER_AT + TIMING.open * 0.7, camera: ENTER_AT }
    : { container: CLOSE_AT, content: 0, camera: 0 };
}

// Arrivals stagger one after another, departures all go together
export const stagger = (index: number, active: boolean): number => (active ? index * TIMING.stagger : 0);
