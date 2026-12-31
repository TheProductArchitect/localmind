import { readFileSync } from "fs";
import path from "path";
import { describe, expect, it } from "vitest";

const read = (file: string) => readFileSync(path.join(__dirname, "..", file), "utf8");

// The app gives requests from this computer owner access without a login, so
// every way of starting it must accept connections from this computer only.
describe("the web server only listens on this computer", () => {
  const { scripts } = JSON.parse(read("package.json"));

  it.each(["dev", "start"])("npm run %s", (name) => {
    expect(scripts[name]).toContain("-H 127.0.0.1");
  });

  it("PM2", () => {
    expect(read("ecosystem.config.js")).toContain('"start -p 3000 -H 127.0.0.1"');
  });

  it("the desktop app", () => {
    expect(read("electron/main.js")).toContain('"start", "-p", String(PORT), "-H", "127.0.0.1"');
  });
});
