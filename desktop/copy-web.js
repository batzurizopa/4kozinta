// Webeko fitxategiak desktop/web karpetara kopiatzen ditu (sw.js gabe: ez da behar)
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..'), dst = path.join(__dirname, 'web');
const skip = new Set(['desktop', '.git', '.github', 'sw.js', 'node_modules', 'SECURITY.md', 'README.md']);
fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(dst, { recursive: true });
(function cp(a, b) {
  for (const n of fs.readdirSync(a)) {
    if (skip.has(n) || n.startsWith('.')) continue;
    const s = path.join(a, n), d = path.join(b, n);
    if (fs.statSync(s).isDirectory()) { fs.mkdirSync(d, { recursive: true }); cp(s, d); } else fs.copyFileSync(s, d);
  }
})(src, dst);
console.log('web ->', dst);
