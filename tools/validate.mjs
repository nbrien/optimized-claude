import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root,p),'utf8');
const json = p => JSON.parse(read(p));
const marketplace = json('.claude-plugin/marketplace.json');
const pluginPath = 'plugins/optimized-claude';
const plugin = json(pluginPath+'/.claude-plugin/plugin.json');
assert.equal(marketplace.name,'optimized-claude');
assert.equal(marketplace.plugins.length,1);
assert.equal(marketplace.plugins[0].name,plugin.name);
assert.equal(marketplace.plugins[0].source,'./'+pluginPath);
assert.match(plugin.version,/^\d+\.\d+\.\d+$/);
assert.equal(plugin.license,'MIT');
const names = readdirSync(join(root,pluginPath,'skills'),{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name);
assert.equal(names.length,10);
function frontmatter(file) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(read(file));
  assert.ok(m,'Missing frontmatter: '+file);
  return Object.fromEntries(m[1].split(/\r?\n/).map(line=>{const i=line.indexOf(':');assert.ok(i>0);return [line.slice(0,i),line.slice(i+1).trim()];}));
}
for(const name of names){
  const f=frontmatter(pluginPath+'/skills/'+name+'/SKILL.md');
  assert.equal(f.name,name);assert.ok(f.description);assert.equal(f['disable-model-invocation'],'true');
}
const agentNames=readdirSync(join(root,pluginPath,'agents')).filter(x=>x.endsWith('.md'));
assert.equal(agentNames.length,5);
for(const file of agentNames){
  const f=frontmatter(pluginPath+'/agents/'+file);assert.equal(f.name,file.slice(0,-3));assert.ok(f.description);
  const expected=f.name==='implementation-worker'?'Read, Glob, Grep, Edit, Write, Bash':'Read, Glob, Grep';
  assert.equal(f.tools,expected);assert.ok(['haiku','sonnet'].includes(f.model));
}
const settings=json('examples/project-settings.json');
assert.equal(settings.extraKnownMarketplaces[marketplace.name].source.repo,'nbrien/optimized-claude');
assert.equal(settings.enabledPlugins[plugin.name+'@'+marketplace.name],true);
for(const path of ['hooks/hooks.json','.mcp.json','.lsp.json'])assert.ok(!existsSync(join(root,pluginPath,path)),'Unexpected automatic component: '+path);
console.log('Static structure checks passed: marketplace, manifest, 10 skills, 5 agents, settings and safe defaults.');
console.log('This is not Claude Code runtime validation.');

const codexMarket = json('.agents/plugins/marketplace.json');
const codexPath = 'plugins/optimized-codex';
const codex = json(codexPath+'/plugin.json');
assert.equal(codex.name,'optimized-codex');
assert.equal(codex.version,plugin.version);
assert.equal(codexMarket.name,marketplace.name);
assert.equal(codexMarket.plugins.length,1);
assert.equal(codexMarket.plugins[0].name,codex.name);
assert.deepEqual(codexMarket.plugins[0].source,{source:'local',path:'./'+codexPath});
assert.equal(codexMarket.plugins[0].policy.installation,'AVAILABLE');
assert.equal(codexMarket.plugins[0].policy.authentication,'ON_INSTALL');
const codexNames=readdirSync(join(root,codexPath,'skills'),{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name);
assert.deepEqual(codexNames.sort(),names.sort());
for (const name of codexNames) {
  const p=codexPath+'/skills/'+name;
  const f=frontmatter(p+'/SKILL.md');
  assert.equal(f.name,name); assert.ok(f.description);
  assert.ok(!('disable-model-invocation' in f),'Claude-only frontmatter in Codex skill');
  assert.match(read(p+'/agents/openai.yaml'),/allow_implicit_invocation: false/);
  assert.ok(!read(p+'/SKILL.md').includes('$ARGUMENTS'),'Claude-only argument syntax');
}
for (const p of ['hooks/hooks.json','mcp.json','.mcp.json']) assert.ok(!existsSync(join(root,codexPath,p)));
const optionalAgents=readdirSync(join(root,'examples/codex/agents')).filter(x=>x.endsWith('.toml'));
assert.equal(optionalAgents.length,5);
console.log('Codex static checks passed: marketplace, version, ten matching skills, explicit invocation and five optional agent files.');
