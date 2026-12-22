import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { marked } from "marked";

const source = readFileSync("profile/README.md", "utf8");
const html = marked.parse(source, { async: false });

test("Both wordmarks have alt text and render from local PNGs", () => {
  const images = [...html.matchAll(/<img src="([^"]+)" alt="([^"]+)"/g)];
  assert.deepEqual(
    images.map(([, file]) => file),
    ["acuo.png", "tandem.png"],
  );
  for (const [, file, alt] of images) {
    assert.ok(alt.trim());
    const data = readFileSync("profile/" + file);
    assert.equal(data.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.ok(data.readUInt32BE(16) > data.readUInt32BE(20));
  }
});

test("The product name and artwork both link to Tandem", () => {
  const url = "https://github.com/DisplacedForest/tandem";
  assert.ok(html.includes(`<a href="${url}">Tandem</a>`));
  assert.ok(html.includes(`<a href="${url}"><img src="tandem.png"`));
});
