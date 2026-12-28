const assert = require('node:assert/strict');
const fs = require('node:fs');
const [pkg] = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
assert.equal(pkg.filename, 'n8n-nodes-onefeedapi-' + require('./package.json').version + '.tgz');
const files = pkg.files.map(f => f.path);
assert.deepEqual(files.filter(f => /(^|\/)readme/i.test(f)), ['README.md']);
for (const file of files.filter(f => /\.(md|js)$/i.test(f))) {
  assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /\p{Script=Han}/u, file);
}
