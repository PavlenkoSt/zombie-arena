import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

let failed = false;
function row(ok, name) {
  console.log((ok ? 'ok - ' : 'not ok - ') + name);
  if (!ok) failed = true;
}

const file = join(process.cwd(), 'QA-NOTES.md');
const exists = existsSync(file);
row(exists, 'QA-NOTES.md exists at the project root');
const text = exists ? readFileSync(file, 'utf8') : '';
row(text.replace(/\r\n/g, '\n').replace(/\n+$/, '') === 'QA contribution two.', "QA-NOTES.md holds only the line 'QA contribution two.'");

process.exit(failed ? 1 : 0);
