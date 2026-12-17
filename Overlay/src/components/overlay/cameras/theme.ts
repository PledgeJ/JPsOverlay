import { ColourPayload, Team, TeamColour } from "../../../types";

export interface Side {
  team: Team;
  score: number;
  ban: string;
  logo: string;
  colour: TeamColour;
}

export interface ScreenTheme {
  panel: string; 
  border: string;
  frame: string; 
  accent: string; 
  text: string; 
  muted: string; 
}

// Every colour comes from colourData.background. Text shades are mixed from it so they follow the theme.
export function buildTheme(colourData: ColourPayload): ScreenTheme {
  const bg = colourData.background;

  return {
    panel: `color-mix(in srgb, ${bg.main} 88%, transparent)`,
    border: bg.secondary,
    frame: bg.tertiary,
    accent: bg.accent,
    text: `color-mix(in srgb, ${bg.secondary}, white 85%)`,
    muted: `color-mix(in srgb, ${bg.secondary}, white 45%)`,
  };
}
