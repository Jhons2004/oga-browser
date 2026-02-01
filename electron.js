#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

const mainPath = path.join(__dirname, 'electron/main.js');
const args = [mainPath, ...process.argv.slice(2)];

const proc = spawn(process.execPath.replace(/node\.exe$/, 'electron.exe'), args, {
  stdio: 'inherit',
  cwd: __dirname
});

proc.on('exit', (code) => {
  process.exit(code);
});
