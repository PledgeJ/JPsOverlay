use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub enum OverlayMode {
  StartingSoon,
  MapScreen,
  InGame,
  CasterCamera,
  Bans,
  MapPool,
  Roster1,
  Roster2,
  Winner,
  Player,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct SinglePlayer {
  pub name: String,
  pub hero: String,
  pub role: String,
  pub mvp: bool,
  pub team: u8,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct ListenIn {
  pub team_1: bool,
  pub team_2: bool,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct Modifier {
  pub in_game_flipped: bool,
  pub listenin: ListenIn,
  pub in_game_camera: bool,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct PopUp {
  pub show: bool,
  pub message: String,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct OverlayPayload {
  pub mode: OverlayMode,
  pub modifier: Modifier,
  pub pop_up: PopUp,
  pub player: SinglePlayer,
}
