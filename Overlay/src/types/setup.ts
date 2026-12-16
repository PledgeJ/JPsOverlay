export interface RosterPlayer {
  name: string;
  hero: string;
  role: string;
}

export interface Roster {
  active: RosterPlayer[],
  subs: string
}

export interface Team {
  name: string;
  short_name: string;
  logo: string | null;
  roster: Roster;
}

export interface SetupPayload {
  team_1: Team;
  team_2: Team;
  title: string;
  ft: number;
}
