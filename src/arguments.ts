/*
 * Example Usage:
 *
 *   import { Arguments, ruleType } from './arguments';
 *
 *   const rules: ruleType[] = [
 *     {
 *       shortKey: 'h',
 *       longKey: 'help',
 *       type: 'boolean',
 *       description: 'Show help',
 *     },
 *     // Boolean option
 *     {
 *       shortKey: 'v',
 *       longKey: 'version',
 *       type: 'boolean',
 *       description: 'Show version',
 *     },
 *     // String option
 *     {
 *       shortKey: 'o',
 *       longKey: 'output',
 *       type: 'string',
 *       description: 'Output file path',
 *     },
 *     // Number option
 *     {
 *       shortKey: 's',
 *       longKey: 'seconds',
 *       type: 'number',
 *       description: 'Number of seconds',
 *     },
 *   ];
 *
 *   let args = undefined;
 *   try {
 *     args = new Arguments(rules, process.argv);
 *   } catch (e) {
 *     console.error(e);
 *     console.log(args.generateHelp());
 *     process.exit(1);
 *   }
 *
 *   if (args.getBoolean('help').found) {
 *     console.log(args.generateHelp());
 *     process.exit(0);
 *   }
 * 
 *   if (args.getBoolean('version').found) {
 *     console.log('v1.0.0');
 *     process.exit(0);
 *   }
 *
 *   const outputs = args.getString('output');
 *   if (outputs.found) {
 *     console.log(outputs.values);
 *   }
 * 
 *   const seconds = args.getNumber('seconds');
 *   if (seconds.found) {
 *     console.log(seconds.values);
 *   }
 *
 */

// Builtin modules
// External modules
// Internal modules

type optionPositionType = {
  found: boolean;
  positions: number[];
};

export type ruleType = {
  shortKey: string;
  longKey: string;
  type: "number" | "string" | "boolean";
  description: string;
};

export type stringOptionType = {
  found: boolean;
  rule: ruleType | undefined;
  values: string[] | undefined;
};
export type numberOptionType = {
  found: boolean;
  rule: ruleType | undefined;
  values: number[] | undefined;
};
export type booleanOptionType = {
  found: boolean;
  rule: ruleType | undefined;
  values: boolean[] | undefined;
};
type strippedKeyType = {
  stripped: string;
  nStripped: number;
};

const stripHyphen = (original: string): strippedKeyType => {
  let stripped = original;
  let nStripped = 0;
  while (stripped.startsWith("-")) {
    nStripped++;
    stripped = stripped.substring(1);
  }
  return { stripped, nStripped };
};

export class Arguments {
  //
  // private
  //
  #argv: string[];

  #rules: ruleType[];

  #getRule(key: string): { found: boolean; rule: ruleType | undefined } {
    const truncatedKey = stripHyphen(key);
    const isShortKey = truncatedKey.stripped.length === 1;

    for (let i = 0; i < this.#rules.length; i++) {
      const rule = this.#rules[i];
      if (typeof rule === "undefined") {
        continue;
      }
      if (isShortKey) {
        if (truncatedKey.stripped === rule.shortKey) {
          return { found: true, rule };
        }
      } else if (truncatedKey.stripped === rule.longKey) {
        return { found: true, rule };
      }
    }
    return { found: false, rule: undefined };
  }

  /**
   * This function returns the position of the option on #argv.
   *
   * Note:
   *   The format of an option should be follow the format bellow.
   *     (1) "-<single character>"
   *     (2) "-<single character> <value>"
   *     (3) "--<multiple characters>"
   *     (4) "--<multiple characters> <value>"
   *
   */
  #findOptionPosition(rule: ruleType): optionPositionType {
    const notFoundPosition = {
      found: false,
      positions: [],
    };

    // Find the options using the specified rule
    const positions: number[] = [];
    for (let i = 0; i < this.#argv.length; i++) {
      const candidateKey = this.#argv[i];
      if (candidateKey === null || typeof candidateKey === "undefined") {
        continue;
      }

      const nonHyphenCandidateKey = stripHyphen(candidateKey);
      const candidateIsShortKey = nonHyphenCandidateKey.stripped.length === 1;

      // If the candidate is not option, stop checking and continue.
      if (nonHyphenCandidateKey.stripped.length <= 0) {
        continue;
      }
      // If the candidate has only 1 character,
      // but the hyphen length is not 1, stop checking and continue.
      if (candidateIsShortKey && nonHyphenCandidateKey.nStripped !== 1) {
        continue;
      }
      // If the candidate has 2 or more characters,
      // but the hyphen length is not 2, stop checking and continue.
      if (!candidateIsShortKey && nonHyphenCandidateKey.nStripped !== 2) {
        continue;
      }

      if (candidateIsShortKey) {
        if (nonHyphenCandidateKey.stripped === rule.shortKey) {
          positions.push(i);
          continue;
        }
      }

      if (nonHyphenCandidateKey.stripped === rule.longKey) {
        positions.push(i);
        continue;
      }
    }
    if (positions.length > 0) {
      return { found: true, positions };
    }
    return notFoundPosition;
  }

  #get(key: string): stringOptionType {
    const notFoundOption: stringOptionType = {
      found: false,
      rule: undefined,
      values: undefined,
    };
    const rule = this.#getRule(key);
    if (!rule.found) {
      return notFoundOption;
    }
    if (typeof rule.rule === "undefined") {
      throw new Error(
        "rule.rule is undefined. But it must not be undefined because rule.found is true."
      );
    }

    const optionPosition = this.#findOptionPosition(rule.rule);
    if (!optionPosition.found) {
      return notFoundOption;
    }
    if (typeof optionPosition.positions === "undefined") {
      throw new Error(
        "optionPosition.position is undefined. But it must not be undefined because optionPosition.found is true."
      );
    }
    const values: string[] = [];
    for (let i = 0; i < optionPosition.positions.length; i++) {
      const position = optionPosition.positions[i];
      const value = this.#argv[position + 1];
      // The key is the last of argv.
      if (value === undefined) {
        continue;
      }
      // Check value is not next option key.
      if (value.startsWith("-")) {
        continue;
      }
      values.push(value);
    }
    // The value is treated as string.
    return {
      found: true,
      rule: rule.rule,
      values,
    };
  }

  //
  // public
  //
  constructor(rules: ruleType[], argv: string[]) {
    // Deep copy rules to this.#rules.
    this.#rules = [];
    for (let i = 0; i < rules.length; i++) {
      const rule = rules[i];
      if (typeof rule === "undefined") {
        continue;
      }
      const ruleCopy = {
        shortKey: rule.shortKey,
        longKey: rule.longKey,
        type: rule.type,
        description: rule.description,
      };
      // Get non hyphen shortKey
      const nonHyphenShortKey = stripHyphen(ruleCopy.shortKey);
      if (
        nonHyphenShortKey.nStripped !== 1 &&
        nonHyphenShortKey.nStripped !== 0
      ) {
        throw new Error(
          `Invalid rule. shortKey is invalid format. Invalid hyphen length ${nonHyphenShortKey.nStripped}: '${ruleCopy.shortKey}'.`
        );
      }
      if (nonHyphenShortKey.stripped.length !== 1) {
        throw new Error(
          `Invalid rule. shortKey is invalid format. Short key length should be 1, but the actual length is ${nonHyphenShortKey.stripped.length}: '${ruleCopy.shortKey}'.`
        );
      }

      ruleCopy.shortKey = nonHyphenShortKey.stripped;

      // Get non hyphen longKey
      const nonHyphenLongKey = stripHyphen(ruleCopy.longKey);
      if (
        nonHyphenLongKey.nStripped !== 2 &&
        nonHyphenShortKey.nStripped !== 0
      ) {
        throw new Error(
          `Invalid rule. longKey is invalid format. Invalid hyphen length ${nonHyphenLongKey.nStripped}: '${ruleCopy.longKey}'.`
        );
      }
      if (nonHyphenLongKey.stripped.length < 2) {
        throw new Error(
          `Invalid rule. longKey is invalid format. Long key length should be 2 or more, but the actual length is ${nonHyphenLongKey.stripped.length}.: '${ruleCopy.longKey}'.`
        );
      }

      ruleCopy.longKey = nonHyphenLongKey.stripped;

      this.#rules.push(ruleCopy);
    }
    // Note: Array.from() is not deep copy.
    // But it does not cause any issues, because the all of argv's elements are string type, and string is not reference type.
    this.#argv = Array.from(argv);
  }

  getBoolean(key: string): booleanOptionType {
    const returnedOption: booleanOptionType = {
      found: false,
      rule: undefined,
      values: undefined,
    };

    const option = this.#get(key);
    // Option does not exists.
    if (option.found === false) {
      return returnedOption;
    }
    if (typeof option.rule === "undefined") {
      throw new Error(
        "option.rule is undefined. But it must not be undefined because option.found is true."
      );
    }
    returnedOption.found = true;
    returnedOption.rule = option.rule;

    // If the option exists, but its value does not exists,
    // treat this case as true.
    if (option.values === undefined || option.values.length === 0) {
      returnedOption.values = [true];
      return returnedOption;
    }

    returnedOption.values = [];
    for (let i = 0; i < option.values.length; i++) {
      const value = option.values[i];
      if (value.match(/[tT]rue/)) {
        returnedOption.values.push(true);
        continue;
      }
      if (value.match(/[yY]es/)) {
        returnedOption.values.push(true);
        continue;
      }
      if (value.match(/[fF]alse/)) {
        returnedOption.values.push(false);
        continue;
      }
      if (value.match(/[nN]o/)) {
        returnedOption.values.push(false);
        continue;
      }
      // Treat unknown string as an exception.
      throw new Error(
        `Invalid value for boolean option '${key}'. The value is '${value}'. The value must be '[tT]rue', '[fF]alse', '[yY]es', '[nN]o'.`
      );
    }
    return returnedOption;
  }

  getString(key: string): stringOptionType {
    const option = this.#get(key);
    if (option.found === false) {
      return option;
    }
    if (typeof option.rule === "undefined") {
      throw new Error(
        "option.rule is undefined. But it must not be undefined because option.found is true."
      );
    }
    if (option.values === undefined || option.values.length === 0) {
      throw new Error(`Value for string option '${key}' is not found.`);
    }
    return option;
  }

  getNumber(key: string): numberOptionType {
    const returnOption: numberOptionType = {
      found: false,
      rule: undefined,
      values: undefined,
    };

    const option = this.#get(key);
    // Option does not exists.
    if (option.found === false) {
      return returnOption;
    }
    if (typeof option.rule === "undefined") {
      throw new Error(
        "option.rule is undefined. But it must not be undefined because option.found is true."
      );
    }
    returnOption.found = true;
    returnOption.rule = option.rule;

    if (option.values === undefined || option.values.length === 0) {
      throw new Error(`Value for number option '${key}' is not found.`);
    }

    returnOption.values = [];
    for (let i = 0; i < option.values.length; i++) {
      const value = option.values[i];
      // Check value can be parsed as int.
      if (!Number.isNaN(Number.parseInt(value, 10))) {
        returnOption.values.push(Number.parseInt(value, 10));
        continue;
      }
      // Check value can be parsed as float.
      if (!Number.isNaN(Number.parseFloat(value))) {
        returnOption.values.push(Number.parseFloat(value));
        continue;
      }
      // Treat unknown string as an exception.
      throw new Error(
        `Invalid value for number option '${key}'. The value is '${value}'. The value must be a number.`
      );
    }
    return returnOption;
  }

  /**
   * The returned string is formatted as below.
   * ```
   * Usage:
   *  -<shortKey1>, --<longKey1> : <description1>
   *  -<shortKey2>, --<longKey2> : <description2>
   *  ...
   * ```
   */
  generateHelp(): string {
    let help = "\nUsage: \n";

    let maxLineLen = 0;
    const optionLines: {
      ruleIndex: number;
      line: string;
      description: string;
    }[] = [];

    for (let i = 0; i < this.#rules.length; i++) {
      const rule = this.#rules[i];
      if (rule === undefined) {
        continue;
      }
      const optionLine: string = `  -${rule.shortKey}, --${rule.longKey}`;
      if (optionLine.length > maxLineLen) {
        maxLineLen = optionLine.length;
      }
      optionLines.push({
        ruleIndex: i,
        line: optionLine,
        description: rule.description,
      });
    }

    for (let lineIndex = 0; lineIndex < optionLines.length; lineIndex++) {
      const optionLine = optionLines[lineIndex];
      if (typeof optionLine === "undefined") {
        continue;
      }
      help += optionLine.line;
      for (let i = 0; i < maxLineLen - optionLine.line.length; i++) {
        help += " ";
      }

      help += ` : ${optionLine.description}\n`;
    }

    return help;
  }
}