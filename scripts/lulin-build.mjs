// Static LuLin portfolio, built from the selected web releases only.
// Run from repository root with Node.js 20+. No dependencies or network required.
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import { inflateRawSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const output = 'web-dist';
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output);
for (const source of ['index.html', 'css', 'js', 'assets', 'games']) {
  fs.cpSync(source, join(output, source), {recursive:true});
}

// Index rows store raw deflate offset, lengths, checksum and all public paths.
// The same image can thus be shared by two titles without changing game URLs.
// Read just one ZIP at a time and check each decoded asset before emitting it.
let count = 0;
for (const index of fs.readdirSync('media').filter(n => n.endsWith('.json')).sort()) {
  const packs = JSON.parse(fs.readFileSync(join('media', index), 'utf8'));
  for (const [name, entries] of Object.entries(packs)) {
    assert.match(name, /^[a-z0-9-]+\.zip$/);
    const zip = fs.readFileSync(join('media', name));
    for (const [start, compressedSize, size, digest, paths] of entries) {
      assert(start >= 0 && compressedSize > 0 && start + compressedSize <= zip.length);
      assert(size >= 0 && size <= 100 * 1024 * 1024);
      const bytes = inflateRawSync(zip.subarray(start, start + compressedSize),
                                   {maxOutputLength: Math.max(1, size)});
      assert.equal(bytes.length, size);
      assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, name);
      for (const path of paths) {
        assert.match(path, /^games\/[a-z0-9-]+\/.+/);
        assert(!path.includes('\\') && !path.split('/').some(s => !s || s === '.' || s === '..'));
        const dest = join(output, path);
        fs.mkdirSync(dirname(dest), {recursive:true});
        fs.writeFileSync(dest, bytes, {flag:'wx'});
        ++count;
      }
    }
  }
}
console.log('Restored', count, 'verified game assets.');
