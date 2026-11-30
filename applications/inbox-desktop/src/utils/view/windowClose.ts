import { BrowserWindow, app } from "electron";
import { saveWindowBounds } from "../../store/boundsStore";
import { getSettings } from "../../store/settingsStore";
import { mainLogger } from "../log";
import { quitTracker } from "../log/quitTracker";
import { isAppQuitting } from "../tray/appQuitting";

export const macOSExitEvent = (window: BrowserWindow) => {
    saveWindowBounds(window);

    if (window.isFullScreen()) {
        mainLogger.info("close, isFullScreen on macOS");
        window.setFullScreen(false);

        window.on("leave-full-screen", () => {
            mainLogger.info("close, leave-full-screen on macOS");
            window.hide();
        });
    } else {
        window.hide();
    }
};

export const windowsAndLinuxExitEvent = (window: BrowserWindow) => {
    const closeToTray = getSettings().closeToTray !== false && !isAppQuitting();

    if (closeToTray) {
        saveWindowBounds(window);
        window.hide();
        window.setSkipTaskbar(true);
        mainLogger.info("close, hiding to tray on Windows or Linux");
        return;
    }

    window.hide();

    // Close the application if all windows are closed
    if (!window.isVisible()) {
        mainLogger.info("close, window not visible on Windows or Linux");

        if (!window.isDestroyed()) {
            window.destroy();
        }

        quitTracker.setReason("windows-linux-exit-event");
        app.quit();
    }
};
