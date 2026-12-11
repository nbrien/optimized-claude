import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';
import { pathToFileURL } from 'node:url';

export function summarize(lines,max=60){
  if(!Number.isInteger(max)||max<1||max>200)throw new Error("max lines must be an integer from 1 to 200");
  const matches=[],head=[];let total=0,matched=0;
  const pattern=/\b(?:error|errors|fatal|failed|failure|failures|exception|traceback|timeout|panic)\b|^\s*FAIL\b/i;
  // A passing RSpec summary belongs in the fallback sample, not the diagnostic match budget.
  const passingRSpec=/^\s*\d+ examples?,\s*0 failures?(?:,\s*\d+ pending)?\s*$/i;
  for(const raw of lines){
    total++;
    const item={line:total,text:String(raw).slice(0,400)};
    if(head.length<Math.min(10,max))head.push(item);
    if(pattern.test(raw)&&!passingRSpec.test(raw)){matched++;if(matches.length<max)matches.push(item);}
  }
  return {total,matched,shown:matched?matches:head,omitted:matched?matched-matches.length:Math.max(0,total-head.length),mode:matched?"matches":"sample"};
}

export async function main(args) {
  if (args.length < 1 || args.length > 2) throw new Error('Usage: node tools/summarize-log.mjs FILE [MAX_LINES]');
  const max = args.length === 2 ? Number(args[1]) : 60;
  if (!Number.isInteger(max) || max < 1 || max > 200) throw new Error('MAX_LINES must be an integer from 1 to 200');
  // Process one line at a time; retain only bounded excerpts.
  const input = createReadStream(args[0], { encoding: 'utf8' });
  const reader = createInterface({ input, crlfDelay: Infinity });
  const matches = [], sample = [];
  let total = 0, matched = 0;
  for await (const line of reader) {
    total++;
    const result = summarize([line], 1);
    const item = { line: total, text: line.slice(0, 400).replace(/[\x00-\x1f\x7f-\x9f]/g, ' ') };
    if (sample.length < Math.min(10, max)) sample.push(item);
    if (result.matched) { matched++; if (matches.length < max) matches.push(item); }
  }
  const shown = matched ? matches : sample;
  console.log('Lines: ' + total + '; matching lines: ' + matched + '; showing: ' + shown.length);
  for (const item of shown) console.log(item.line + ': ' + item.text);
  console.log('Omitted ' + ((matched || total) - shown.length) + (matched ? ' matching lines.' : ' lines.'));
  console.log('Not a test result. Inspect the original exit status and raw log. Output is not secret-redacted.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
