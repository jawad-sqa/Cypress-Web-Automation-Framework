// Clears generated artifacts before a fresh run (invoked by the `clear` npm script).
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const clear = async (relativePath) => {
  const target = path.join(projectRoot, relativePath);
  try {
    await fs.rm(target, { recursive: true, force: true });
    await fs.mkdir(target, { recursive: true });
    console.log(`${target} ==> cleared`);
  } catch (err) {
    console.log(err);
  }
};

await clear('cypress/screenshots');
await clear('cypress/videos');
await clear('cypress/reports');
