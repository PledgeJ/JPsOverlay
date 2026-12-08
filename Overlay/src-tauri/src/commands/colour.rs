use tauri::{AppHandle, Emitter, State};
use crate::store::{StateStore};
use crate::types::{ColourPayload, WSPacket};
use crate::ws::WsBroadcaster;

#[tauri::command]
pub async fn set_colours(
  payload: ColourPayload,
  store: State<'_, StateStore>,
  broadcaster: State<'_, WsBroadcaster>,
  app_handle: AppHandle,
) -> Result<(), String> {
  store.set_colours(payload.clone()).await;

  let packet = WSPacket::ColourPacket(payload);
  broadcaster.send(packet.clone());

  // Emit IPC to controlpanel
  let _ = app_handle.emit("overlay-update", &packet);

  Ok(())
}
