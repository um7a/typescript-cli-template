import assert from "node:assert";
import { describe, it } from "node:test";
import { Arguments, ruleType } from "../src/arguments.js";

describe("Test of arguments module", () => {
  describe("Test of constructor", () => {
    const validArgv = [
      "program-name",
      "-f",
      "-s",
      "some_string",
      "-n",
      "123",
      "other_arg1",
      "other_arg2",
      "other_arg3",
    ];

    const validRule: ruleType[] = [
      {
        shortKey: "f",
        longKey: "flag",
        type: "boolean",
        description: "some boolean option.",
      },
      {
        shortKey: "s",
        longKey: "str",
        type: "string",
        description: "some string option.",
      },
      {
        shortKey: "n",
        longKey: "num",
        type: "number",
        description: "some number option.",
      },
    ];

    it("constructor can be called successfully.", () => {
      const argv = validArgv;
      const rules = validRule;
      assert.doesNotThrow(() => new Arguments(rules, argv));
    });

    it("constructor throw error if shortKey is invalid.", () => {
      const argv = validArgv;
      const rules: ruleType[] = [
        {
          shortKey: "fl",
          longKey: "flag",
          type: "boolean",
          description: "some boolean option.",
        },
      ];
      assert.throws(() => new Arguments(rules, argv));
    });

    it("constructor throw error if longKey is invalid.", () => {
      const argv = validArgv;
      const rules: ruleType[] = [
        {
          shortKey: "f",
          longKey: "f",
          type: "boolean",
          description: "some boolean option.",
        },
      ];
      assert.throws(() => new Arguments(rules, argv));
    });
  });

  type testCaseType = {
    argv: string[];
    rule: ruleType;
    getFunction: "getBoolean" | "getString" | "getNumber";
    expectedFound: boolean;
    expectedValues?: boolean[] | string[] | number[];
  };

  const execValidTest = (testCase: testCaseType) => {
    const { getFunction, argv, rule, expectedFound, expectedValues } = testCase;

    it(`${getFunction} (key = [ ${rule.shortKey}, ${rule.longKey
      } ], argv = [${argv.toString()}], expectedFound = ${expectedFound}, expectedValue = [${expectedValues}])`, () => {
        const rules: ruleType[] = [rule];
        const args = new Arguments(rules, argv);

        const actualValueOfShort = args[getFunction](rule.shortKey);
        const actualValueOfLong = args[getFunction](rule.longKey);

        assert.equal(actualValueOfShort.found, expectedFound);
        assert.equal(actualValueOfLong.found, expectedFound);

        if (expectedValues) {
          if (typeof actualValueOfShort.values === "undefined") {
            throw new Error(
              `Test failed. Expected is [${expectedValues.toString()}], but the actualValueOfShort is undefined.`
            );
          }
          if (typeof actualValueOfLong.values === "undefined") {
            throw new Error(
              `Test failed. Expected is [${expectedValues.toString()}], but the actualValueOfLong is undefined.`
            );
          }

          assert.equal(actualValueOfShort.values.length, expectedValues.length);
          assert.equal(actualValueOfLong.values.length, expectedValues.length);

          for (let i = 0; i < expectedValues.length; i++) {
            assert.equal(actualValueOfShort.values[i], expectedValues[i]);
            assert.equal(actualValueOfLong.values[i], expectedValues[i]);
          }
        }
      });
  };

  const execThrowTest = (testCase: testCaseType) => {
    const { getFunction, argv, rule } = testCase;

    it(`${getFunction} (key = [ ${rule.shortKey}, ${rule.longKey
      } ], argv = [${argv.toString()}])`, () => {
        const rules: ruleType[] = [rule];
        assert.throws(() =>
          new Arguments(rules, argv)[getFunction](rule.shortKey)
        );
      });
  };

  describe("Test of getBoolean()", () => {
    const ruleForGetBooleanTest: ruleType = {
      shortKey: "f",
      longKey: "flag",
      type: "boolean",
      description: "some boolean option.",
    };

    describe("Test of getBoolean() with valid rules", () => {
      const testCases: testCaseType[] = [
        // no key and value
        {
          argv: ["program-name"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: false,
        },
        // only key
        {
          argv: ["program-name", "-f"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "--flag"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        // key and truthy value
        {
          argv: ["program-name", "-f", "True"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "--flag", "True"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "-f", "true"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "--flag", "true"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "-f", "Yes"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "--flag", "Yes"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "-f", "yes"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "--flag", "yes"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        // key and falsy value
        {
          argv: ["program-name", "-f", "False"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [false],
        },
        {
          argv: ["program-name", "--flag", "False"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [false],
        },
        {
          argv: ["program-name", "-f", "false"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [false],
        },
        {
          argv: ["program-name", "--flag", "false"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [false],
        },
        {
          argv: ["program-name", "-f", "No"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [false],
        },
        {
          argv: ["program-name", "--flag", "No"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [false],
        },
        {
          argv: ["program-name", "-f", "no"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [false],
        },
        {
          argv: ["program-name", "--flag", "no"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [false],
        },
        // key and other key
        {
          argv: ["program-name", "-o", "-f", "-o"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "--option", "--flag", "--option"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        // key and value and other key
        {
          argv: ["program-name", "-o", "-f", "true", "-o"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "--option", "--flag", "true", "--option"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
      ];
      testCases.forEach((testCase) => {
        execValidTest(testCase);
      });
    });

    describe("Test of getBoolean() with invalid rules", () => {
      const testCases: testCaseType[] = [
        // key and string value
        {
          argv: ["program-name", "-f", "some_str"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "--flag", "some_str"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        // key and number value
        {
          argv: ["program-name", "-f", "5"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
        {
          argv: ["program-name", "--flag", "5"],
          rule: ruleForGetBooleanTest,
          getFunction: "getBoolean",
          expectedFound: true,
          expectedValues: [true],
        },
      ];
      testCases.forEach((testCase) => {
        execThrowTest(testCase);
      });
    });
  });

  describe("Test of getString()", () => {
    const ruleForGetStringTest: ruleType = {
      shortKey: "s",
      longKey: "str",
      type: "string",
      description: "some string option.",
    };

    describe("Test of getString() with valid rules", () => {
      const testCases: testCaseType[] = [
        // no key and value
        {
          argv: ["program-name"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: false,
        },
        // key and string value
        {
          argv: ["program-name", "-s", "some_str"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: ["some_str"],
        },
        {
          argv: ["program-name", "--str", "some_str"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: ["some_str"],
        },
        // key and boolean value
        {
          argv: ["program-name", "-s", "true"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: ["true"],
        },
        {
          argv: ["program-name", "--str", "true"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: ["true"],
        },
        // key and number value
        {
          argv: ["program-name", "-s", "5"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: ["5"],
        },
        {
          argv: ["program-name", "--str", "5"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: ["5"],
        },
        // key and value and other key
        {
          argv: ["program-name", "-f", "-s", "some_string", "-f"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: ["some_string"],
        },
        {
          argv: ["program-name", "--flag", "--str", "some_string", "--flag"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: ["some_string"],
        },
      ];
      testCases.forEach((testCase) => {
        execValidTest(testCase);
      });
    });

    describe("Test of getString() with invalid rules", () => {
      const testCases: testCaseType[] = [
        // only key
        {
          argv: ["program-name", "-s"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: [],
        },
        {
          argv: ["program-name", "--str"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: [],
        },
        // key and other key
        {
          argv: ["program-name", "-f", "-s", "-f"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: [],
        },
        {
          argv: ["program-name", "--flag", "--str", "--flag"],
          rule: ruleForGetStringTest,
          getFunction: "getString",
          expectedFound: true,
          expectedValues: [],
        },
      ];
      testCases.forEach((testCase) => {
        execThrowTest(testCase);
      });
    });
  });

  describe("Test of getNumber()", () => {
    const ruleForGetNumberTest: ruleType = {
      shortKey: "n",
      longKey: "num",
      type: "number",
      description: "some number option.",
    };

    describe("Test of getNumber() with valid rules", () => {
      const testCases: testCaseType[] = [
        // no key and value
        {
          argv: ["program-name"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: false,
        },
        // key and number value
        {
          argv: ["program-name", "-n", "5"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [5],
        },
        {
          argv: ["program-name", "--num", "5"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [5],
        },
        // key and value and other key
        {
          argv: ["program-name", "-f", "-n", "5", "-f"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [5],
        },
        {
          argv: ["program-name", "--flag", "--num", "5", "--flag"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [5],
        },
      ];
      testCases.forEach((testCase) => {
        execValidTest(testCase);
      });
    });

    describe("Test of getNumber() with valid rules", () => {
      const testCases: testCaseType[] = [
        // key and string value
        {
          argv: ["program-name", "-n", "some_str"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [],
        },
        {
          argv: ["program-name", "--num", "some_str"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [],
        },
        // key and boolean value
        {
          argv: ["program-name", "-n", "true"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [],
        },
        {
          argv: ["program-name", "--num", "true"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [],
        },
        // key and other key
        {
          argv: ["program-name", "-f", "-n", "-f"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [],
        },
        {
          argv: ["program-name", "--flag", "--num", "--flag"],
          rule: ruleForGetNumberTest,
          getFunction: "getNumber",
          expectedFound: true,
          expectedValues: [],
        },
      ];
      testCases.forEach((testCase) => {
        execThrowTest(testCase);
      });
    });
  });
});