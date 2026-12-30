// Run in a disposable release checkout after tests, before npm pack.
const fs = require('node:fs');
const pkg = require('./package.json');
const repo = pkg.repository.url.split('/').pop().replace(/\.git$/, '');
const text = fs.readFileSync('README.md','utf8')
  .replace(/\]\((https:\/\/onefeedapi\.com\/[^)\s]*)\)/g, (_,url) =>
    '](' + url.replace('utm_source=github','utm_source=npm') + ')')
  .replace(/\]\((?![a-z]+:|#)([^)\s]+)\)/gi, (_,file) =>
    '](https://github.com/onefeedapi/' + repo + (file.endsWith('/') ? '/tree/main/' : '/blob/main/') + file + ')');
if (!text.includes('utm_source=npm') || text.includes('utm_source=github')) throw Error('Unexpected campaign');
fs.writeFileSync('README.md',text);
