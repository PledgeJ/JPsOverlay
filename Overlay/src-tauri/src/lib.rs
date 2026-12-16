mod commands;
mod store;
mod types;
mod ws;

use store::StateStore;
use tauri::Manager;

use crate::ws::WsBroadcaster;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let store = StateStore::new();
    let broadcaster = WsBroadcaster::new();

    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())

        .manage(store.clone())
        .manage(broadcaster.clone())

        .setup({
            let store = store.clone();
            let broadcaster = broadcaster.clone();
            move |app| {
                let logos = app.path().app_data_dir()?.join("logos");
                std::fs::create_dir_all(&logos)?;
                broadcaster.start_server(store, logos);
                Ok(())
            }
        })
        
        .invoke_handler(tauri::generate_handler![
            commands::set_active_game,
            commands::get_app_state,
            commands::get_active_match,
            commands::set_match_data,
            commands::set_overlay_mode,
            commands::set_casters,
            commands::set_setup,
            commands::set_colours,
            commands::save_logo,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
