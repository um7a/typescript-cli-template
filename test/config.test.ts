import assert from "node:assert";
import { describe, it } from "node:test";
import { Config } from "../src/config.js";

describe("Test of config module", () => {
  it("Load YAML config and get values", () => {
    const configPath = "./test/test_data/config/test_config.yml";
    const config = new Config(configPath);

    assert.strictEqual(config.get("string"), "string");
    assert.strictEqual(config.get("number"), 42);
    assert.strictEqual(config.get("boolean"), true);
    assert.strictEqual(config.get("null_value"), null);
    assert.deepStrictEqual(config.get("list"), ["list_item1", "list_item2"]);
    assert.deepStrictEqual(config.get("object"), { key1: "value1", key2: "value2" });
    assert.deepStrictEqual(config.get("nested_object"), {
      key1: { sub_key1: "sub_value1", sub_key2: "sub_value2" },
      key2: ["list_item1", "list_item2"],
    });
    assert.strictEqual(config.get("undefined_key"), undefined);
  });
});