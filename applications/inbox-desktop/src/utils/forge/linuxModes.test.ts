import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { lockLinuxAppModes } from "./linuxModes";

const runHook = (buildPath: string, platform: string) =>
    new Promise<void>((resolve, reject) =>
        lockLinuxAppModes(buildPath, "39.0.0", platform, "x64", (err) => (err ? reject(err) : resolve())),
    );

const mode = async (target: string) => (await fs.lstat(target)).mode & 0o777;

describe("lockLinuxAppModes", () => {
    let root: string;
    let outside: string;

    beforeEach(async () => {
        root = await fs.mkdtemp(path.join(os.tmpdir(), "inbox-linux-modes-"));
        outside = await fs.mkdtemp(path.join(os.tmpdir(), "inbox-linux-modes-outside-"));
        await fs.mkdir(path.join(root, "resources"));
        await fs.writeFile(path.join(root, "resources", "app.asar"), "asar");
        await fs.writeFile(path.join(outside, "target"), "outside");
        await fs.chmod(path.join(root, "resources", "app.asar"), 0o666);
        await fs.chmod(path.join(root, "resources"), 0o777);
        await fs.chmod(path.join(outside, "target"), 0o666);
        await fs.symlink(path.join(outside, "target"), path.join(root, "resources", "link"));
    });

    afterEach(async () => {
        await fs.rm(root, { recursive: true, force: true });
        await fs.rm(outside, { recursive: true, force: true });
    });

    it("removes group and other write bits on Linux and leaves symlink targets alone", async () => {
        await runHook(root, "linux");

        expect(await mode(path.join(root, "resources"))).toBe(0o755);
        expect(await mode(path.join(root, "resources", "app.asar"))).toBe(0o644);
        expect(await mode(path.join(outside, "target"))).toBe(0o666);
    });

    it("does nothing on other platforms", async () => {
        await runHook(root, "win32");

        expect(await mode(path.join(root, "resources", "app.asar"))).toBe(0o666);
    });
});
