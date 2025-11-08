import assert from "node:assert";
import { describe, it, beforeEach } from "node:test";
import { Logger } from "../src/logger.js";

describe("Test of logger module", () => {
  describe("Test of constructor", () => {
    describe("constructor can be called successfully.", () => {
      it("Log level DEBUG", () => {
        assert.doesNotThrow(() => new Logger(Logger.static.DEBUG));
      });
      it("Log level DEBUG with debug tags", () => {
        const addColor = true;
        assert.doesNotThrow(() => new Logger(Logger.static.DEBUG, addColor, ["tag1", "tag2"]));
      });
      it("Log level INFO", () => {
        assert.doesNotThrow(() => new Logger(Logger.static.INFO));
      });
      it("Log level NOTICE", () => {
        assert.doesNotThrow(() => new Logger(Logger.static.NOTICE));
      });
      it("Log level WARNING", () => {
        assert.doesNotThrow(() => new Logger(Logger.static.WARN));
      });
      it("Log level ERROR", () => {
        assert.doesNotThrow(() => new Logger(Logger.static.ERROR));
      });
      it("Log level CRITICAL", () => {
        assert.doesNotThrow(() => new Logger(Logger.static.CRIT));
      });
      it("addColor: true", () => {
        assert.doesNotThrow(() => new Logger(Logger.static.INFO, true));
      });
      it("addColor: false", () => {
        assert.doesNotThrow(() => new Logger(Logger.static.INFO, false));
      });
      it("With printer", () => {
        const debugTags = undefined;
        const printer = console.log;
        assert.doesNotThrow(() => new Logger(Logger.static.INFO, true, debugTags, printer));
      });
    });
  });

  describe("Test of debug(), info(), notice(), warn(), error(), crit()", () => {
    const printer = (msg: string) => {
      actualMessages.push(msg);
    }
    let actualMessages: string[] = [];

    beforeEach(() => {
      actualMessages = [];
    });

    const expectedMessages = [
      "This is a debug message",
      "This is an information message",
      "This is a notice message",
      "This is a warning message",
      "This is an error message",
      "This is a critical message",
    ];
    const expectedColors = [
      "\x1B[34m",
      "\x1B[32m",
      "\x1B[36m",
      "\x1B[33m",
      "\x1B[31m",
      "\x1B[35m",
    ]
    const expectedMessagesWithColor = [
      `${expectedColors[0]}DEBUG\x1B[0m ${expectedMessages[0]}`,
      `${expectedColors[1]}INFO\x1B[0m ${expectedMessages[1]}`,
      `${expectedColors[2]}NOTICE\x1B[0m ${expectedMessages[2]}`,
      `${expectedColors[3]}WARN\x1B[0m ${expectedMessages[3]}`,
      `${expectedColors[4]}ERROR\x1B[0m ${expectedMessages[4]}`,
      `${expectedColors[5]}CRITICAL\x1B[0m ${expectedMessages[5]}`,
    ];
    const expectedMessagesWithoutColor = [
      `DEBUG ${expectedMessages[0]}`,
      `INFO ${expectedMessages[1]}`,
      `NOTICE ${expectedMessages[2]}`,
      `WARN ${expectedMessages[3]}`,
      `ERROR ${expectedMessages[4]}`,
      `CRITICAL ${expectedMessages[5]}`,
    ];

    describe("Log level DEBUG", () => {
      const debugTags = undefined;
      const level = Logger.static.DEBUG;

      it("With color", () => {
        const addColor = true;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 6);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithColor[0]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithColor[1]));
        assert.ok(actualMessages[2].endsWith(expectedMessagesWithColor[2]));
        assert.ok(actualMessages[3].endsWith(expectedMessagesWithColor[3]));
        assert.ok(actualMessages[4].endsWith(expectedMessagesWithColor[4]));
        assert.ok(actualMessages[5].endsWith(expectedMessagesWithColor[5]));
      });

      it("Without color", () => {
        const addColor = false;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 6);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithoutColor[0]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithoutColor[1]));
        assert.ok(actualMessages[2].endsWith(expectedMessagesWithoutColor[2]));
        assert.ok(actualMessages[3].endsWith(expectedMessagesWithoutColor[3]));
        assert.ok(actualMessages[4].endsWith(expectedMessagesWithoutColor[4]));
        assert.ok(actualMessages[5].endsWith(expectedMessagesWithoutColor[5]));
      });
    });

    describe("Log level INFO", () => {
      const debugTags = undefined;
      const level = Logger.static.INFO;

      it("With color", () => {
        const addColor = true;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 5);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithColor[1]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithColor[2]));
        assert.ok(actualMessages[2].endsWith(expectedMessagesWithColor[3]));
        assert.ok(actualMessages[3].endsWith(expectedMessagesWithColor[4]));
        assert.ok(actualMessages[4].endsWith(expectedMessagesWithColor[5]));
      });

      it("Without color", () => {
        const addColor = false;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 5);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithoutColor[1]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithoutColor[2]));
        assert.ok(actualMessages[2].endsWith(expectedMessagesWithoutColor[3]));
        assert.ok(actualMessages[3].endsWith(expectedMessagesWithoutColor[4]));
        assert.ok(actualMessages[4].endsWith(expectedMessagesWithoutColor[5]));
      });
    });

    describe("Log level NOTICE", () => {
      const debugTags = undefined;
      const level = Logger.static.NOTICE;

      it("With color", () => {
        const addColor = true;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 4);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithColor[2]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithColor[3]));
        assert.ok(actualMessages[2].endsWith(expectedMessagesWithColor[4]));
        assert.ok(actualMessages[3].endsWith(expectedMessagesWithColor[5]));
      });

      it("Without color", () => {
        const addColor = false;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 4);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithoutColor[2]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithoutColor[3]));
        assert.ok(actualMessages[2].endsWith(expectedMessagesWithoutColor[4]));
        assert.ok(actualMessages[3].endsWith(expectedMessagesWithoutColor[5]));
      });
    });

    describe("Log level WARN", () => {
      const debugTags = undefined;
      const level = Logger.static.WARN;

      it("With color", () => {
        const addColor = true;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 3);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithColor[3]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithColor[4]));
        assert.ok(actualMessages[2].endsWith(expectedMessagesWithColor[5]));
      });

      it("Without color", () => {
        const addColor = false;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 3);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithoutColor[3]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithoutColor[4]));
        assert.ok(actualMessages[2].endsWith(expectedMessagesWithoutColor[5]));
      });
    });

    describe("Log level ERROR", () => {
      const debugTags = undefined;
      const level = Logger.static.ERROR;

      it("With color", () => {
        const addColor = true;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 2);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithColor[4]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithColor[5]));
      });

      it("Without color", () => {
        const addColor = false;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 2);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithoutColor[4]));
        assert.ok(actualMessages[1].endsWith(expectedMessagesWithoutColor[5]));
      });
    });

    describe("Log level CRIT", () => {
      const debugTags = undefined;
      const level = Logger.static.CRIT;

      it("With color", () => {
        const addColor = true;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 1);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithColor[5]));
      });

      it("Without color", () => {
        const addColor = false;
        const logger = new Logger(level, addColor, debugTags, printer);

        logger.debug(expectedMessages[0]);
        logger.info(expectedMessages[1]);
        logger.notice(expectedMessages[2]);
        logger.warn(expectedMessages[3]);
        logger.error(expectedMessages[4]);
        logger.crit(expectedMessages[5]);

        assert.strictEqual(actualMessages.length, 1);
        assert.ok(actualMessages[0].endsWith(expectedMessagesWithoutColor[5]));
      });
    });
  });

  describe("Test of debug tags", () => {
    const printer = (msg: string) => {
      actualMessages.push(msg);
    }
    let actualMessages: string[] = [];

    beforeEach(() => {
      actualMessages = [];
    });

    describe("Debug tags: undefined in logger configuration", () => {
      const level = Logger.static.DEBUG;
      const addColor = true;
      const debugTags = undefined;

      it("debug() with Tags: undefined", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message");
        assert.strictEqual(actualMessages.length, 1);
      });

      it("debug() with Tags: []", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", []);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag1"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag1", "tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1", "tag2"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag2", "tag3"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2", "tag3"]);
        assert.strictEqual(actualMessages.length, 1);
      });
    });

    describe("Debug tags: [] in logger configuration", () => {
      const debugTags: string[] = [];
      const level = Logger.static.DEBUG;
      const addColor = true;

      it("debug() with Tags: null", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message");
        assert.strictEqual(actualMessages.length, 1);
      });

      it("debug() with Tags: []", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", []);
        assert.strictEqual(actualMessages.length, 0);
      });

      it(`debug() with Tags: ["tag1"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1"]);
        assert.strictEqual(actualMessages.length, 0);
      });

      it(`debug() with Tags: ["tag1", "tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1", "tag2"]);
        assert.strictEqual(actualMessages.length, 0);
      });

      it(`debug() with Tags: ["tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2"]);
        assert.strictEqual(actualMessages.length, 0);
      });

      it(`debug() with Tags: ["tag2", "tag3"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2", "tag3"]);
        assert.strictEqual(actualMessages.length, 0);
      });
    });

    describe(`Debug tags: ["*"] in logger configuration`, () => {
      const debugTags = ["*"];
      const level = Logger.static.DEBUG;
      const addColor = true;

      it("debug() with Tags: null", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message");
        assert.strictEqual(actualMessages.length, 1);
      });

      it("debug() with Tags: []", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", []);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag1"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag1", "tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1", "tag2"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag2", "tag3"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2", "tag3"]);
        assert.strictEqual(actualMessages.length, 1);
      });
    });

    describe(`Debug tags: ["tag1"] in logger configuration`, () => {
      const debugTags = ["tag1"];
      const level = Logger.static.DEBUG;
      const addColor = true;

      it("debug() with Tags: null", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message");
        assert.strictEqual(actualMessages.length, 1);
      });

      it("debug() with Tags: []", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", []);
        assert.strictEqual(actualMessages.length, 0);
      });

      it(`debug() with Tags: ["tag1"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag1", "tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1", "tag2"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2"]);
        assert.strictEqual(actualMessages.length, 0);
      });

      it(`debug() with Tags: ["tag2", "tag3"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2", "tag3"]);
        assert.strictEqual(actualMessages.length, 0);
      });
    });

    describe(`Debug tags: ["tag1", "tag2"] in logger configuration`, () => {
      const debugTags = ["tag1", "tag2"];
      const level = Logger.static.DEBUG;
      const addColor = true;

      it("debug() with Tags: null", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message");
        assert.strictEqual(actualMessages.length, 1);
      });

      it("debug() with Tags: []", () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", []);
        assert.strictEqual(actualMessages.length, 0);
      });

      it(`debug() with Tags: ["tag1"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag1", "tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag1", "tag2"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag2"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2"]);
        assert.strictEqual(actualMessages.length, 1);
      });

      it(`debug() with Tags: ["tag2", "tag3"]`, () => {
        const logger = new Logger(level, addColor, debugTags, printer);
        logger.debug("This is a debug message", ["tag2", "tag3"]);
        assert.strictEqual(actualMessages.length, 1);
      });
    });
  });
});