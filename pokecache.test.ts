import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test("cache stores and expires data", async () => {
  const cache = new Cache(500);

  cache.add("key", "value");
  expect(cache.get("key")).toBe("value");

  await new Promise((r) => setTimeout(r, 600));

  expect(cache.get("key")).toBe(undefined);

  cache.stopReapLoop();
});
