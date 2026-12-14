// Run-length encode each of the T uppercase lines: AAABBC -> 3A2B1C.
// Reads /input/<id>.in, writes /output/<id>.out. Size is scored on
// the compressed repository, so this stays one dense expression:
// split off the T line, regex-match each maximal run of one letter,
// and emit run length + letter.
const fs = require('fs');
const f = fs.readdirSync('/input')[0];
const lines = fs.readFileSync('/input/' + f, 'utf8').split('\n').slice(1);
const out = lines
  .filter((x) => x)
  .map((x) => x.replace(/(.)\1*/g, (m, c) => m.length + c))
  .join('\n');
fs.writeFileSync('/output/' + f.replace(/\.in$/, '.out'), out);
