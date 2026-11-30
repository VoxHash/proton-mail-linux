import { Menu } from "electron";
import { getSettings, updateSettings } from "../../store/settingsStore";
import { setApplicationMenu } from "./menuApplication";

jest.mock("electron", () => ({
    app: {
        on: jest.fn(),
        getVersion: jest.fn(() => "1.16.1"),
        getPath: jest.fn(() => "/mock/path"),
        getLoginItemSettings: jest.fn(() => ({ openAtLogin: false })),
        name: "Proton Mail",
    },
    clipboard: { writeText: jest.fn() },
    dialog: { showMessageBox: jest.fn() },
    Menu: {
        buildFromTemplate: jest.fn((template) => ({
            getMenuItemById: jest.fn(() => undefined),
            template,
        })),
        setApplicationMenu: jest.fn(),
    },
    shell: { openPath: jest.fn() },
}));

jest.mock("../../macos/uninstall", () => ({
    uninstallProton: jest.fn(),
}));

jest.mock("../helpers", () => ({
    isMac: false,
    isSnap: false,
    isWindows: false,
    clearStorage: jest.fn(),
}));

jest.mock("../view/viewManagement", () => ({
    getCurrentView: jest.fn(),
    getMainWindow: jest.fn(),
    getSpellCheckStatus: jest.fn(() => true),
    openCalendarWithoutReload: jest.fn(),
    openMailWithoutReload: jest.fn(),
    resetZoom: jest.fn(),
    toggleSpellCheck: jest.fn(),
    updateZoom: jest.fn(),
}));

jest.mock("../isProdEnv", () => ({
    isProdEnv: jest.fn(() => true),
}));

jest.mock("../../store/settingsStore", () => ({
    getSettings: jest.fn(),
    updateSettings: jest.fn(),
}));

jest.mock("../protocol/default", () => ({
    setDefaultMailtoApp: jest.fn(),
}));

jest.mock("../profiler/profiler", () => ({
    profiler: { arm: jest.fn() },
}));

jest.mock("../restartApp", () => ({
    restartApp: jest.fn(),
}));

jest.mock("../../constants/resources", () => ({
    getIconResourcePath: jest.fn(() => "/mock/icon.png"),
}));

jest.mock("../flags/manager", () => ({
    getFeatureFlagManager: () => ({ isEnabled: () => false }),
}));

jest.mock("../view/windowUtils", () => ({
    isWindowValid: jest.fn(() => true),
}));

const getSettingsMock = getSettings as jest.MockedFunction<typeof getSettings>;
const updateSettingsMock = updateSettings as jest.MockedFunction<typeof updateSettings>;
const buildFromTemplateMock = Menu.buildFromTemplate as jest.MockedFunction<typeof Menu.buildFromTemplate>;

const findMenuItem = (id: string) => {
    const template = buildFromTemplateMock.mock.calls[0][0] as Electron.MenuItemConstructorOptions[];
    const fileMenu = template.find((item) => item.id === "close-to-tray")
        ? template
        : template.flatMap((item) => (Array.isArray(item.submenu) ? item.submenu : []));
    return fileMenu.find((item) => item.id === id);
};

describe("setApplicationMenu tray settings", () => {
    beforeEach(() => {
        jest.clearAllMocks();
        getSettingsMock.mockReturnValue({
            spellChecker: true,
            overrideError: false,
            closeToTray: true,
            startMinimized: false,
        });
    });

    it("adds close-to-tray and start-minimized checkboxes on Linux and Windows", () => {
        setApplicationMenu();

        const closeToTray = findMenuItem("close-to-tray");
        const startMinimized = findMenuItem("start-minimized");

        expect(closeToTray).toMatchObject({ type: "checkbox", checked: true });
        expect(startMinimized).toMatchObject({ type: "checkbox", checked: false });
    });

    it("writes closeToTray and startMinimized when the checkboxes are toggled", () => {
        setApplicationMenu();

        findMenuItem("close-to-tray")?.click?.(
            { checked: false } as Electron.MenuItem,
            undefined,
            {} as Electron.KeyboardEvent,
        );
        findMenuItem("start-minimized")?.click?.(
            { checked: true } as Electron.MenuItem,
            undefined,
            {} as Electron.KeyboardEvent,
        );

        expect(updateSettingsMock).toHaveBeenCalledWith({ closeToTray: false });
        expect(updateSettingsMock).toHaveBeenCalledWith({ startMinimized: true });
    });
});
