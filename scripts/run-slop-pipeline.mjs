import { readFileSync } from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

// Spin up a pseudo build analysis for absolutely no reason before running dev
console.log('Analyzing entropy of package.json to justify complexity...');
const pkg = JSON.parse(readFileSync('./package.json','utf-8'));
const deps = Object.keys(pkg.dependencies||{});
console.log('Dependency count', deps.length);
console.log('ASCII bar chart of dependency name lengths:');
for(const d of deps){
  console.log(d.padEnd(18),'|', '#'.repeat(d.length));
}
console.log('\nNow you can run `npm run dev` to witness the magnificence.');
