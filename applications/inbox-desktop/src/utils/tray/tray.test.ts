import { Menu, Tray, nativeImage } from "electron";
import { createTrayIcon, updateTrayMenu } from "./tray";

jest.mock("electron", () => {
    const trayOn = jest.fn();
    const setContextMenu = jest.fn();
    const setToolTip = jest.fn();

    return {
        Menu: {
            buildFromTemplate: jest.fn((template) => template),
        },
        Tray: jest.fn().mockImplementation(() => ({
            setToolTip,
            setContextMenu,
            on: trayOn,
        })),
        nativeImage: {
            createFromPath: jest.fn(() => ({ isEmpty: () => false })),
            createEmpty: jest.fn(),
        },
        app: {
            quit: jest.fn(),
            on: jest.fn(),
        },
    };
});

jest.mock("../../constants/resources", () => ({
    getIconResourcePath: jest.fn(() => "/mock/icon.png"),
}));

jest.mock("../urls/mailtoLinks", () => ({
    handleMailToUrls: jest.fn(),
}));

jest.mock("../view/windowUtils", () => ({
    isWindowValid: jest.fn(() => true),
}));

jest.mock("../view/viewManagement", () => ({
    bringWindowToFront: jest.fn(),
    getMainWindow: jest.fn(() => ({
        isVisible: () => true,
        on: jest.fn(),
        hide: jest.fn(),
        setSkipTaskbar: jest.fn(),
        isDestroyed: () => false,
    })),
    openCalendarWithoutReload: jest.fn(),
    openMailWithoutReload: jest.fn(),
    viewCreationAppStartup: jest.fn(),
}));

describe("createTrayIcon", () => {
    it("creates a tray with a context menu", () => {
        const created = createTrayIcon();

        expect(Tray).toHaveBeenCalled();
        expect(nativeImage.createFromPath).toHaveBeenCalledWith("/mock/icon.png");
        expect(created.setToolTip).toHaveBeenCalled();
        expect(created.setContextMenu).toHaveBeenCalled();
        expect(Menu.buildFromTemplate).toHaveBeenCalled();
    });

    it("refreshes the tray menu", () => {
        createTrayIcon();
        updateTrayMenu();

        expect(Menu.buildFromTemplate).toHaveBeenCalled();
    });
});
