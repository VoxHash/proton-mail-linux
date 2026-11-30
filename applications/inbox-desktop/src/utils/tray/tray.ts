import { Menu, Tray, app, nativeImage } from "electron";
import { c } from "ttag";
import { CALENDAR_APP_NAME, MAIL_APP_NAME } from "@proton/shared/lib/constants";
import { getIconResourcePath } from "../../constants/resources";
import { handleMailToUrls } from "../urls/mailtoLinks";
import { mainLogger } from "../log";
import { isWindowValid } from "../view/windowUtils";
import {
    bringWindowToFront,
    getMainWindow,
    openCalendarWithoutReload,
    openMailWithoutReload,
    viewCreationAppStartup,
} from "../view/viewManagement";
import { isLinux, isWindows } from "../helpers";
import { setAppQuitting } from "./appQuitting";

let tray: Tray | null = null;

const hideWindowToTray = () => {
    const mainWindow = getMainWindow();
    if (!isWindowValid(mainWindow)) {
        return;
    }

    mainWindow.hide();
    if (isLinux || isWindows) {
        mainWindow.setSkipTaskbar(true);
    }
};

const showAndFocusWindow = () => {
    if (!getMainWindow()) {
        void viewCreationAppStartup().then(() => {
            bringWindowToFront();
            updateTrayMenu();
        });
        return;
    }

    bringWindowToFront();
};

const toggleWindowVisibility = () => {
    const mainWindow = getMainWindow();
    if (isWindowValid(mainWindow) && mainWindow.isVisible()) {
        hideWindowToTray();
        return;
    }

    showAndFocusWindow();
};

const openMailFromTray = () => {
    openMailWithoutReload();
    showAndFocusWindow();
};

const openCalendarFromTray = () => {
    openCalendarWithoutReload();
    showAndFocusWindow();
};

const composeFromTray = () => {
    handleMailToUrls("mailto:");
    showAndFocusWindow();
};

const quitFromTray = () => {
    setAppQuitting(true);
    app.quit();
};

const buildTrayMenu = () => {
    const mainWindow = getMainWindow();
    const windowVisible = isWindowValid(mainWindow) && mainWindow.isVisible();
    const visibilityLabel = windowVisible ? c("Tray menu").t`Hide` : c("Tray menu").t`Show`;

    return Menu.buildFromTemplate([
        { label: visibilityLabel, click: toggleWindowVisibility },
        { type: "separator" },
        { label: MAIL_APP_NAME, click: openMailFromTray },
        { label: CALENDAR_APP_NAME, click: openCalendarFromTray },
        { label: c("Tray menu").t`Compose`, click: composeFromTray },
        { type: "separator" },
        { label: c("App menu").t`Quit ${MAIL_APP_NAME}`, click: quitFromTray },
    ]);
};

export const updateTrayMenu = () => {
    if (!tray) {
        return;
    }

    tray.setContextMenu(buildTrayMenu());
};

export const createTrayIcon = () => {
    if (tray) {
        return tray;
    }

    const trayIcon = nativeImage.createFromPath(getIconResourcePath("icon.png"));
    tray = new Tray(trayIcon.isEmpty() ? nativeImage.createEmpty() : trayIcon);
    tray.setToolTip(MAIL_APP_NAME);
    tray.setContextMenu(buildTrayMenu());
    tray.on("click", toggleWindowVisibility);

    if (isWindows) {
        tray.on("double-click", showAndFocusWindow);
    }

    const mainWindow = getMainWindow();
    if (isWindowValid(mainWindow)) {
        mainWindow.on("show", updateTrayMenu);
        mainWindow.on("hide", updateTrayMenu);
    }

    mainLogger.info("Created system tray icon");
    return tray;
};
