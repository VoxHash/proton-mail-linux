import { isAppQuitting, setAppQuitting } from "./appQuitting";

describe("appQuitting", () => {
    afterEach(() => {
        setAppQuitting(false);
    });

    it("defaults to not quitting", () => {
        expect(isAppQuitting()).toBe(false);
    });

    it("tracks explicit quit", () => {
        setAppQuitting(true);
        expect(isAppQuitting()).toBe(true);
    });
});
