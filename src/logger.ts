/*
 * Example Usage:
 *
 *   import { Logger } from './logger';
 *
 *   const addColor = true;
 *   const log = new Logger(Logger.static.DEBUG, addColor);
 *   log.setDebugTags(['tag1', 'tag2']);
 *
 *   // Debug
 *   log.debug('This is debug message.', ['tag1']);
 *   log.debug('This is debug message.', ['tag2']);
 *   log.debug('This is debug message.', ['tag3']);  // This debug message is not shown.
 *
 *   // Information
 *   log.info('This is information message.');
 *
 *   // Notice
 *   log.notice('This is notice message.');
 *
 *   // Warning
 *   log.warn('This is warning message.');
 *
 *   // Error
 *   log.error('This is error message.');
 *
 *   // Critical
 *   log.crit('This is critical message.');
 *
 */

// Builtin modules
// External modules
// Internal modules

/*
 * Variables
 */

const FG_RED = "\u001b[31m";
const FG_GREEN = "\u001b[32m";
const FG_YELLOW = "\u001b[33m";
const FG_BLUE = "\u001b[34m";
const FG_MAGENTA = "\u001b[35m";
const FG_CYAN = "\u001b[36m";
const RESET = "\u001b[0m";

/*
 * Classes
 */

type LogLevelType = { color: string; index: number; prefix: string };

type ToLocaleStringOptionsType = {
  weekday: 'short' | 'long' | 'narrow',
  year: 'numeric' | '2-digit',
  month: 'short' | 'long' | 'narrow' | 'numeric' | '2-digit',
  day: 'numeric' | '2-digit',
  hour: 'numeric' | '2-digit',
  minute: 'numeric' | '2-digit',
  second: 'numeric' | '2-digit',
  timeZone: string,
  hour12: boolean,
  timeZoneName: 'short' | 'long' | 'shortOffset' | 'longOffset' | 'shortGeneric' | 'longGeneric',
};

type PrinterType = (...args: any[]) => void;

export class Logger {
  static static = {
    DEBUG: {
      color: FG_BLUE,
      index: 5,
      prefix: "DEBUG",
    },
    INFO: {
      color: FG_GREEN,
      index: 4,
      prefix: "INFO",
    },
    NOTICE: {
      color: FG_CYAN,
      index: 3,
      prefix: "NOTICE",
    },
    WARN: {
      color: FG_YELLOW,
      index: 2,
      prefix: "WARN",
    },
    ERROR: {
      color: FG_RED,
      index: 1,
      prefix: "ERROR",
    },
    CRIT: {
      color: FG_MAGENTA,
      index: 0,
      prefix: "CRITICAL",
    },
  };

  //
  // private
  //

  private logLevel: LogLevelType;

  private addColor: boolean;

  private debugTags: string[] | undefined = undefined;

  private printer: PrinterType;

  private generatePrefix(logLevel: LogLevelType): string {
    let prefix = '';
    if (this.addColor) {
      prefix = `${logLevel.color}${logLevel.prefix}${RESET}`;
    } else {
      prefix = logLevel.prefix;
    }
    return prefix;
  }

  private generateCurrentDateTime(): string {
    const options: ToLocaleStringOptionsType = {
      weekday: 'short',   // Sat
      year: 'numeric',    // 2025
      month: 'short',     // Jun
      day: '2-digit',     // 21
      hour: '2-digit',    // 14
      minute: '2-digit',  // 04
      second: '2-digit',  // 00
      timeZone: 'America/Los_Angeles',
      hour12: false,      // 24-hour format
      timeZoneName: 'short' // PDT
    };

    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(now);
    const get = (type: string) => parts.find(p => p.type === type)?.value;
    const formatted = `${get('weekday')} ${get('month')} ${get('day')} ${get('year')} ${get('hour')}:${get('minute')}:${get('second')} ${get('timeZoneName')}`;

    return formatted;
  }

  private log(msg: string, logLevel: LogLevelType) {
    msg = msg === undefined ? "" : msg;

    if (this.logLevel.index >= logLevel.index) {
      const prefix = this.generatePrefix(logLevel);
      const currentDateTime = this.generateCurrentDateTime();

      if (typeof msg === "string") {
        this.printer(`${currentDateTime} ${prefix} ${msg}`);
        return;
      }
      process.stdout.write(`${currentDateTime} ${prefix} `);
      this.printer(msg);
    }
  }

  //
  // public
  //

  constructor(logLevel: LogLevelType, addColor: boolean = true, debugTags?: string[], printer: PrinterType = console.log) {
    this.logLevel = logLevel;
    this.addColor = addColor !== undefined ? addColor : true;
    if (debugTags) {
      this.debugTags = [...debugTags];
    }
    this.printer = printer;
  }

  setLogLevel(logLevel: LogLevelType) {
    this.logLevel = logLevel;
  }

  setDebugTags(debugTags: string[]) {
    this.debugTags = [...debugTags];
  }

  debug(msg: string, debugTags?: string[]) {
    // if debug tags are not set in logger configuration, always write debug logs.
    if (!this.debugTags) {
      if (debugTags && debugTags.length > 0) {
        this.log(`${JSON.stringify(debugTags)} ` + msg, Logger.static.DEBUG);
        return;
      }
      this.log(msg, Logger.static.DEBUG);
      return;
    }

    // if debug tags are not set to debug() function, always write debug logs.
    if (this.debugTags && !debugTags) {
      this.log(msg, Logger.static.DEBUG);
      return;
    }

    // if debug tags are set in logger configuration and debug function call
    if (this.debugTags && debugTags) {
      if (this.debugTags.includes('*')) {
        this.log(`${JSON.stringify(debugTags)} ` + msg, Logger.static.DEBUG);
        return;
      }

      for (const debugTag of debugTags) {
        if (this.debugTags.includes(debugTag)) {
          this.log(`${JSON.stringify(debugTags)} ` + msg, Logger.static.DEBUG);
          return;
        }
      }
    }
  }

  info(msg: string) {
    this.log(msg, Logger.static.INFO);
  }

  notice(msg: string) {
    this.log(msg, Logger.static.NOTICE);
  }

  warn(msg: string) {
    this.log(msg, Logger.static.WARN);
  }

  error(msg: string) {
    this.log(msg, Logger.static.ERROR);
  }

  crit(msg: string) {
    this.log(msg, Logger.static.CRIT);
  }
}