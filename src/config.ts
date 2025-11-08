/*
 * Example Usage:
 *
 *   import { Config } from './config';
 *
 *   const path: string = './config.yml';
 *
 *   let config: Config | undefined; 
 *   try {
 *     config = new Config(path);
 *   } catch (error) {
 *     console.error(`Failed to load config file: ${error}`);
 *     process.exit(1);
 *   }
 *
 *   console.log(config.get('key1.key2'));
 *
 */

// Builtin modules
import fs from 'fs';
// External modules
import yaml from 'js-yaml';
// Internal modules

/*
 * Classes
 */

export class Config {
  private data: any;

  constructor(path: string) {
    try {
      const fileContents = fs.readFileSync(path, 'utf8');
      this.data = yaml.load(fileContents);
    } catch (error) {
      throw new Error(`Failed to load config file: ${error}`);
    }
  }

  get(key: string): any {
    const keys = key.split('.');
    let result = this.data;
    for (const k of keys) {
      if (result[k] === undefined) {
        return undefined;
      }
      result = result[k];
    }
    return result;
  }
}