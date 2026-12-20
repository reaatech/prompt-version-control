#!/usr/bin/env node
import { createRequire } from 'node:module';
import { Cli } from 'clipanion';
import { InitCommand } from './commands/init.js';
import { PromptCreateCommand, PromptGetCommand, PromptListCommand } from './commands/prompt.js';
import { TagSetCommand } from './commands/tag.js';
import { VersionCreateCommand } from './commands/version.js';

const require = createRequire(import.meta.url);
const { version } = require('../package.json') as { version: string };
const cli = new Cli({
  binaryLabel: 'Prompt Version Control CLI',
  binaryName: 'pvc',
  binaryVersion: version,
});

cli.register(InitCommand);
cli.register(PromptListCommand);
cli.register(PromptCreateCommand);
cli.register(PromptGetCommand);
cli.register(VersionCreateCommand);
cli.register(TagSetCommand);

cli.runExit(process.argv.slice(2));
