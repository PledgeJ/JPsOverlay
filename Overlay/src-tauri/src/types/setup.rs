use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct RosterPlayer {
  pub name: String,
  pub hero: String,
  pub role: String
}

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct Roster {
  pub active: Vec<RosterPlayer>,
  pub subs: String
}

#[derive(Serialize, Deserialize, Debug, Clone, Default)]
pub struct Team {
  pub name: String,
  pub short_name: String,
  pub logo: Option<String>,
  pub roster: Roster
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct SetupPayload {
  pub team_1: Team,
  pub team_2: Team,
  pub title: String,
  pub ft: u8,
}
