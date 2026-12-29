import {readdir,rm} from 'node:fs/promises';import path from 'node:path';
const dir='dist/scenic';
for(const file of await readdir(dir))if(/^(?:chunk-|esm-|pbf-|vector-tile-).*\.js$/.test(file)||file==='scenic.js'||file==='flight.js')await rm(path.join(dir,file));
