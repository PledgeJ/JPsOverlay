use tauri::{AppHandle, Emitter, State, Manager};
use crate::store::{StateStore};
use crate::types::{SetupPayload, WSPacket};
use crate::ws::WsBroadcaster;

#[tauri::command]
pub async fn set_setup(
  payload: SetupPayload,
  store: State<'_, StateStore>,
  broadcaster: State<'_, WsBroadcaster>,
  app_handle: AppHandle,
) -> Result<(), String> {
  store.set_setup(payload.clone()).await;

  let packet = WSPacket::SetupPacket(payload);
  broadcaster.send(packet.clone());

  // Emit IPC to controlpanel
  let _ = app_handle.emit("overlay-update", &packet);

  Ok(())
}

#[tauri::command]
pub fn save_logo(app: tauri::AppHandle, src: String, name: String) -> Result<String, String> {
    let dir = app.path().app_data_dir().map_err(|e| e.to_string())?.join("logos");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;

    let ext = std::path::Path::new(&src)
        .extension().and_then(|e| e.to_str()).unwrap_or("png");
    let stamp = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH).map_err(|e| e.to_string())?.as_millis();
    let file = format!("{name}-{stamp}.{ext}");   // timestamp stops stale cached images

    std::fs::copy(&src, dir.join(&file)).map_err(|e| e.to_string())?;
    Ok(format!("http://127.0.0.1:8080/logos/{file}"))
}
