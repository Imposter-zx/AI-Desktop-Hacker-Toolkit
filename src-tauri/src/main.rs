#![cfg_attr(
  all(not(debug_assertions), target_os = "windows"),
  windows_subsystem = "windows"
)]

use tauri::api::process::{Command, CommandEvent};
use tauri::Manager;

#[tauri::command]
async fn start_backend(app_handle: tauri::AppHandle) {
    let (mut rx, mut _child) = Command::new_sidecar("backend")
        .expect("failed to setup sidecar")
        .spawn()
        .expect("failed to spawn sidecar");

    tauri::async_runtime::spawn(async move {
        while let Some(event) = rx.recv().await {
            if let CommandEvent::Stdout(line) = event {
                println!("backend: {}", line);
            }
        }
    });
}

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let _window = app.get_window("main").unwrap();
            #[cfg(debug_assertions)]
            // window.open_devtools();
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![start_backend])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
