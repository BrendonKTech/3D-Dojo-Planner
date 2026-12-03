const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = process.env.DOJO_ROOT || process.cwd();
const JS = process.env.DOJO_JS || 'js';

const FILES = {
  'lz-string': 'vendor/lz-string/lz-string.js',
};

function load(...names) {
  for (const name of names) {
    const rel = FILES[name] || `${JS}/${name}.js`;
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    vm.runInThisContext(code, { filename: rel });
  }
  return new Proxy({}, { get: (_, key) => vm.runInThisContext(String(key)) });
}

module.exports = { load };
