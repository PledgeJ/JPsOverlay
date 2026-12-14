export type OverlayMode =
  | 'starting_soon'
  | 'map_screen'
  | 'in_game'
  | 'caster_camera'
  | 'bans'
  | 'map_pool'
  | 'roster1'
  | 'roster2'
  | 'winner'
  | 'player' // Not in scene list

export interface SinglePlayer {
  name: string;
  hero: string;
  role: string;
  mvp: boolean;
  team: 0|1|2;
}

export interface ListenIn {
  team_1: boolean;
  team_2: boolean;
}

export interface Modifier {
  in_game_flipped: boolean;
  listenin: ListenIn;
  in_game_camera: boolean;
}

export interface PopUp {
  show: boolean;
  message: string;
}

export interface OverlayPayload {
  mode: OverlayMode;
  modifier: Modifier;
  pop_up: PopUp;
  player: SinglePlayer;
}
