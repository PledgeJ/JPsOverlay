import { CasterPayload } from "./caster";
import { ColourPayload } from "./colour";
import { SupportedGame } from "./game";
import { OverlayPayload } from "./overlay";
import { SetupPayload } from "./setup";

export interface AppState {
  active_game: SupportedGame;
  overlay_mode: OverlayPayload;
  setup: SetupPayload;
  colours: ColourPayload;
  casters: CasterPayload;
  match_data: Record<SupportedGame, any>;
}
