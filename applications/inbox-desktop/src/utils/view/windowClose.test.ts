import { app } from "electron";
import { windowsAndLinuxExitEvent } from "./windowClose";
import { getSettings } from "../../store/settingsStore";
import { isAppQuitting } from "../tray/appQuitting";
import { quitTracker } from "../log/quitTracker";
import { saveWindowBounds } from "../../store/boundsStore";

jest.mock("../../store/settingsStore", () => ({
    getSettings: jest.fn(),
}));

jest.mock("../../store/boundsStore", () => ({
    saveWindowBounds: jest.fn(),
}));

jest.mock("../tray/appQuitting", () => ({
    isAppQuitting: jest.fn(),
}));

jest.mock("../log/quitTracker", () => ({
    quitTracker: {
        setReason: jest.fn(),
    },
}));

jest.mock("../log", () => ({
    mainLogger: { info: jest.fn(), debug: jest.fn(), warn: jest.fn(), error: jest.fn() },
}));

const getSettingsMock = getSettings as jest.MockedFunction<typeof getSettings>;
const isAppQuittingMock = isAppQuitting as jest.MockedFunction<typeof isAppQuitting>;
const saveWindowBoundsMock = saveWindowBounds as jest.MockedFunction<typeof saveWindowBounds>;

const createWindow = () => ({
    hide: jest.fn(),
    isVisible: jest.fn(() => false),
    isDestroyed: jest.fn(() => false),
    destroy: jest.fn(),
    setSkipTaskbar: jest.fn(),
});

describe("windowsAndLinuxExitEvent", () => {
    beforeEach(() => {
        jest.clearAllMocks();
        isAppQuittingMock.mockReturnValue(false);
        getSettingsMock.mockReturnValue({
            spellChecker: true,
            overrideError: false,
            closeToTray: true,
        });
    });

    it("hides to tray instead of quitting when closeToTray is enabled", () => {
        const window = createWindow();

        windowsAndLinuxExitEvent(window as never);

        expect(window.hide).toHaveBeenCalled();
        expect(window.setSkipTaskbar).toHaveBeenCalledWith(true);
        expect(saveWindowBoundsMock).toHaveBeenCalledWith(window);
        expect(window.destroy).not.toHaveBeenCalled();
        expect(quitTracker.setReason).not.toHaveBeenCalled();
    });

    it("quits when closeToTray is disabled", () => {
        getSettingsMock.mockReturnValue({
            spellChecker: true,
            overrideError: false,
            closeToTray: false,
        });
        const window = createWindow();

        windowsAndLinuxExitEvent(window as never);

        expect(window.destroy).toHaveBeenCalled();
        expect(quitTracker.setReason).toHaveBeenCalledWith("windows-linux-exit-event");
        expect(app.quit).toHaveBeenCalled();
    });
});
