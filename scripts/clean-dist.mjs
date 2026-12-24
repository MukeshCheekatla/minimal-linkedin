// Empty dist/ before each build so stale outputs from renamed/moved
// sources can never linger in the loadable extension folder.
import { rmSync, mkdirSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
console.log('dist cleaned');
