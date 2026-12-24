// Copy static assets into dist/ so dist/ is a complete loadable extension.
// Run automatically as part of the pnpm build (after tsc). Never edit dist/ by hand.
import { cpSync, mkdirSync } from 'node:fs';

cpSync('public', 'dist', { recursive: true });
mkdirSync('dist/popup', { recursive: true });
cpSync('src/popup/popup.css', 'dist/popup/popup.css');
console.log('copied static assets: public/ -> dist/, src/popup/popup.css -> dist/popup/popup.css');
