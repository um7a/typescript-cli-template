// Built-in modules
// External modules
// Inner modules

import { Arguments, ruleType } from "./arguments.js";
import { Config } from "./config.js";
import { Logger } from "./logger.js";
import pkg from "../package.json" with { type: "json" };

const PROGRAM_NAME = 'cli-template';
const PROGRAM_VERSION = pkg.version;
const DEFAULT_CONFIG_PATH = './config.yml';

function exec(config: Config, log?: Logger): void {
  log?.debug("Start exec().", [exec.name]);

  // Main processing goes here.

  log?.debug("End exec().", [exec.name]);
}

function needHelp(args: Arguments): boolean {
  const helpOption = args.getBoolean("help");
  if (!helpOption.found) {
    return false;
  }
  if (!helpOption.values) {
    return false;
  }
  for (const value of helpOption.values) {
    // If multiple options are specified,
    // the result is treated as true if any of them is true.
    if (value) {
      return true;
    }
  }
  return false;
}

function needVerbose(args: Arguments): boolean {
  const verboseOption = args.getBoolean("verbose");
  if (!verboseOption.found) {
    return false;
  }
  if (!verboseOption.values) {
    return false;
  }
  for (const value of verboseOption.values) {
    // If multiple options are specified,
    // the result is treated as true if any of them is true.
    if (value) {
      return true;
    }
  }
  return false;
}

function initConfig(args: Arguments, log: Logger): Config {
  const configOption = args.getString("config");
  let configPath: string = DEFAULT_CONFIG_PATH;
  if (configOption.found && configOption.values && configOption.values.length > 0) {
    configPath = configOption.values[0];
    log.debug(`Config path set to: ${configPath}`, ["initConfig"]);
  } else {
    log.debug(`Using default config path: ${configPath}`, ["initConfig"]);
  }

  const config = new Config(configPath);
  log.debug(`Config file loaded successfully from: ${configPath}`, ["initConfig"]);
  return config;
}


function initLogger(args: Arguments): Logger {
  const addColor = true;
  const log = new Logger(Logger.static.INFO, addColor);
  if (needVerbose(args)) {
    log.setLogLevel(Logger.static.DEBUG);
    log.debug("Verbose mode enabled");

    if (args.getString("debug-tag").found) {
      const debugTags = args.getString("debug-tag").values;
      if (debugTags !== undefined && debugTags.length > 0) {
        log.setDebugTags(debugTags);
        log.debug(`--debug-tag=${args.getString("debug-tag").values}`, ["args"]);
      }
    }
  }
  return log;
}

export default function main() {
  const rules: ruleType[] = [
    {
      shortKey: "c",
      longKey: "config",
      type: "string",
      description: `Path to config file (Default:'${DEFAULT_CONFIG_PATH}')`,
    },
    {
      shortKey: "d",
      longKey: "debug-tag",
      type: "string",
      description: "Debug tag",
    },
    {
      shortKey: "h",
      longKey: "help",
      type: "boolean",
      description: "Show help message",
    },
    {
      shortKey: "v",
      longKey: "verbose",
      type: "boolean",
      description: "Enable verbose output",
    },
  ];

  const args = new Arguments(rules, process.argv);

  const log = initLogger(args);

  if (needHelp(args)) {
    console.error(args.generateHelp());
    return;
  }

  let config: Config | undefined;
  try {
    config = initConfig(args, log);
  } catch (error) {
    log.error(`Failed to load config file: ${error}`);
    process.exit(1);
  }

  log.info(`Starting ${PROGRAM_NAME} ${PROGRAM_VERSION}...`);
  exec(config, log);
  log.info(`Successfully ended ${PROGRAM_NAME} ${PROGRAM_VERSION}.`);
}

main();