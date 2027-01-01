// Asks for the page of every program that is not closed. 404, 410 and a name that does not exist fail the run.
import { readEntries } from '../kit/list.mjs';

const AGENT = 'Mozilla/5.0 (compatible; flisk-link-check; +https://credits.flisk.si)';
const gone = [];
const unsure = [];
const queue = readEntries().filter((e) => e.status !== 'closed');
async function ask() {
  for (let e = queue.pop(); e; e = queue.pop()) {
    try {
      const res = await fetch(e.site, { headers: { 'user-agent': AGENT }, signal: AbortSignal.timeout(30_000) });
      if (res.status === 404 || res.status === 410) gone.push(`${e.id}: ${res.status} ${e.site}`);
      else if (!res.ok) unsure.push(`${e.id}: ${res.status} ${e.site}`);
      await res.body?.cancel();
    } catch (err) {
      const line = `${e.id}: ${err.cause?.code ?? err.name} ${e.site}`;
      (err.cause?.code === 'ENOTFOUND' ? gone : unsure).push(line);
    }
  }
}
await Promise.all(Array.from({ length: 12 }, ask));
console.log(`Did not say (${unsure.length}):\n${unsure.sort().join('\n')}`);
console.log(`Gone (${gone.length}):\n${gone.sort().join('\n')}`);
if (gone.length) process.exitCode = 1;
