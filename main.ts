import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(output, 'entry.txt'), "I'm late because my badge photo looked more employable than I did, and security asked it to vouch for me.", 'utf8');
