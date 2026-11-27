import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repository = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// Refuse incomplete photography before exporting an otherwise plausible entry.
const plannedShots: { name: string; query: string }[] = JSON.parse(readFileSync(join(repository, 'shots.json'), 'utf8'));
const actualShots = readdirSync(join(repository, 'screenshots')).filter(name => !name.startsWith('.')).sort();
if (plannedShots.length < 3 || plannedShots.length > 4 ||
    JSON.stringify(plannedShots.map(shot => shot.name).sort()) !== JSON.stringify(actualShots)) {
  throw new Error('shots.json must name exactly the three or four screenshots being exported');
}
mkdirSync(destination, { recursive: true });
for (const directory of ['game', 'screenshots']) {
  cpSync(join(repository, directory), join(destination, directory), { recursive: true });
}
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(destination, 'dossier.json'), dossier);
console.log(`Entry exported to ${destination}`);
