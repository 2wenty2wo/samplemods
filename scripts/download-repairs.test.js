import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { readEntries } from './catalog.js';
import { render } from './catalog-health.js';
import { main } from './download-repairs.js';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'download-repair-'));
const git = (...args) => execFileSync('git', args, {cwd:root, encoding:'utf8'}).trim();
const file = 'data/knob-fx/demo/knob-fx.yaml';
const repo = 'Maker/Suite';
const key = 'downloads/echo-*-mpc.zip';
const next = 'downloads/Echo-*-mpc.zip';
const text = `name: Demo
repo: ${repo}
downloads:
  - label: Echo
    path: "${key}" # keep
  - label: Guide
    url: https://example.org
`;
const old = {held:true, url:'https://raw.githubusercontent.com/Maker/Suite/'+'a'.repeat(40)+'/downloads/echo-1.0.0-mpc.zip',version:'1.0.0'};
const baseline = {name:'Echo', architectures:['ARM64']};
const meta = {full_name:repo, database_id:42, archived:false, packages:{[key]:old},inspections:{demo:{[key]:{baseline}}}};
const github = {[repo]:meta};
const state = {downloads:{[old.url]:2}};
const env = {GITHUB_TOKEN:'fixture',GITHUB_REPOSITORY:'org/catalog'};
const writes = [];
let report, history = [], calls = 0, changed = false;
const api = async (url,token,method,data) => {
	assert.equal(token,'fixture');
	if (method) { writes.push([url,data]); return {sha:'draft'}; }
	if (url.includes('/issues?')) return [{user:{login:'samplemods-bot[bot]'},title:'Catalog Health Report',state:'open',body:report}];
	if (url.includes('/pulls?')) return history;
	if (url.endsWith('/heads/main')) {
		if (changed) report = report.replaceAll('[ ]','[x]');
		return {object:{sha:git('rev-parse','HEAD')}};
	}
	throw Object.assign(Error('absent'),{status:404});
};
const match = async input => {
	calls++;
	assert.deepEqual(input.baseline,baseline);
	return {row:{...input.row,path:next},url:old.url.replace('echo-','Echo-'),version:'1.0.0'};
};
const write = (name,value) => fs.writeFileSync(path.join(root,name),value);
const save = () => {
	write('data/github.json',JSON.stringify(github));write('data/health.json',JSON.stringify(state));
	git('add','data');git('commit','--allow-empty','-qm','fixture');
	report = render(readEntries(path.join(root,'data')),github,state,()=> 'README');
};
const run = (sync=true,lookup=match) => main(root,sync,env,api,lookup);
try {
	git('init','-qb','main');git('config','user.name','Test');git('config','user.email','test@example.org');
	fs.mkdirSync(path.dirname(path.join(root,file)),{recursive:true});write(file,text);save();
	await assert.rejects(main(root,true,{}),/credentials/);
	assert.deepEqual(await run(false), []); // No earlier successful inspection.
	const recordGood = () => {
		const saved = structuredClone(meta);
		for (const [selector, pkg] of Object.entries(meta.packages)) {
			pkg.held = false;
			meta.inspections.demo[selector] = {controls:baseline, fingerprint:pkg.url};
		}
		save();
		Object.assign(meta, saved);
		meta.packages[key] = old;
		old.held = true;
		save();
	};
	recordGood();
	meta.database_id = 43;save();save();
	assert.deepEqual(await run(false), []); // Same slug, different repository.
	meta.database_id = 42;recordGood();
	assert.equal((await run(false)).length,1);assert.equal(writes.length,0);
	assert.equal(await run(),1);
	assert.deepEqual(writes.map(([url])=>url.split('/').at(-1)),['trees','commits','refs','pulls']);
	assert.deepEqual(writes[0][1].tree,[{path:file,mode:'100644',type:'blob',content:text.replace(key,next)}]);
	const pr = writes.at(-1)[1];assert.equal(pr.draft,true);assert.equal(pr.base,'main');assert.match(pr.head,/^auto\/download-/);
	writes.length=0;history=[{state:'closed'}];calls=0;assert.equal(await run(),0);assert.equal(calls,0);history=[];
	changed=true;assert.equal(await run(),0);changed=false;assert.equal(writes.length,0);
	calls=0;assert.equal(await run(),0);assert.equal(calls,0);
	save();report=report.replace('[ ]','[x]');assert.equal(await run(),0);assert.equal(calls,0);
	save();assert.equal(await run(true,async()=>null),0);
	assert.equal(await run(true,async()=>{throw Error('offline');}),0);
	write(file,text.replace('  - label: Guide',`  - label: Other\n    path: ${next}\n  - label: Guide`));save();assert.equal(await run(),0);
	write(file,text.replace('path:', '"path":'));save();assert.equal(await run(),0);
	write(file,text);delete state.downloads[old.url];save();assert.equal(await run(),1);
	old.held=false;save();assert.deepEqual(await run(false),[]);
	state.downloads[old.url]=2;meta.inspections.demo[key]={controls:baseline};save();assert.equal((await run(false)).length,1);
	meta.archived=true;save();assert.deepEqual(await run(false),[]);
	meta.archived=false;
	write(file,text.replace('path: "'+key+'"','path: '+key));save();assert.equal((await run(false)).length,1);
	const data = `name: Demo\nrepo: ${repo}\ndownloads:\n`;
	const rows = ['A','B','C','D'].map(label => {
		const prefix = label+'-v';
		const k = prefix+':*-mpc.zip';
		meta.packages[k] = {...old,held:true};
		meta.inspections.demo[k] = {baseline};
		return `  - label: ${label}\n    release_prefix: ${prefix}\n    asset_pattern: "*-mpc.zip"\n`;
	});
	write(file,data+rows.join(''));recordGood();
	const seen = [];
	const miss = async ({row})=>{seen.push(row.label);return null;};
	for(const turn of [0,1]) await main(root,false,env,api,miss,turn);
	assert.deepEqual(seen,['A','B','C','D']);
	const release = await main(root,false,env,api,async ({row})=>({row:{...row,release_prefix:'A-v.'},url:'https://example.org/zip'}),0);
	assert.equal(release.length,1);
	const akai = ['A','B'].map((label, i) => {
		const pattern = `${label}-*-akai-vst2.zip`;
		const selector = `${label}-v:${pattern}`;
		meta.packages[selector] = {...old, held:true, url:`https://github.com/${repo}/releases/download/${label}-v1.0.0/${label}-1.0.0-akai-vst2.zip`};
		meta.inspections.demo[selector] = {baseline};
		return rows[i].replace('*-mpc.zip', pattern);
	});
	write(file,data+akai.join('')+rows[2]);recordGood();
	assert.match(report, /Download 1: /);
	assert.match(report, /Download 2: /);
	seen.length = 0;
	await main(root,false,env,api,miss,0);
	assert.deepEqual(seen, ['C'], 'manual Akai alerts must not consume the MPC repair budget');
	const bundle = [baseline, {...baseline,name:'Delay'}];
	write(file,text);old.held=false;
	meta.inspections.demo[key]={controls:bundle,fingerprint:old.url};save();
	old.held=true;meta.inspections.demo[key]={baseline:bundle};save();
	const moved = async input => ({row:{...input.row,path:next},url:old.url.replace('echo-','Echo-')});
	assert.equal((await run(false,moved)).length,1);
	meta.inspections.demo[key]={baseline:[baseline]};save();
	assert.deepEqual(await run(false,moved),[]);
	fs.rmSync(path.join(root,'data/knob-fx'),{recursive:true});
	const app='data/apps/demo/app.yaml';
	fs.mkdirSync(path.dirname(path.join(root,app)),{recursive:true});
	delete meta.inspections;write(app,text);
	old.fingerprint='b'.repeat(40);old.held=false;save();old.held=true;save();
	const generic = await run(false,input => input.section === 'apps' && moved(input));
	assert.match(generic[0].body,/identical ZIP/);
	write(app,`version: '1.0.0'\n${text}`);save();assert.deepEqual(await run(false,moved),[]);
	write(app,text);save();
	old.fingerprint='c'.repeat(40);save();assert.deepEqual(await run(false,moved),[]);
	const scoped=`name: Demo\nrepo: ${repo}\nrelease_prefix: "demo-v" # preserve\n`;
	write(app,scoped);meta.releases=[{tag:'demo-v1.2.3'}];save();writes.length=0;
	assert.deepEqual(await run(false,moved),[]);
	meta.releases=[{tag:'Demo-v1.2.3'}];save();
	const candidate=async()=>({prefix:'Demo-v',url:'https://github.com/Maker/Suite/releases/tag/Demo-v1.2.3'});
	const repair = (fn=candidate)=>main(root,true,env,api,moved,0,fn);
	assert.equal(await repair(async()=>null),0);
	assert.equal(await repair(),1);
	assert.equal(writes[0][1].tree[0].content,scoped.replace('demo-v','Demo-v'));
	report=report.replaceAll('[ ]','[x]');assert.equal(await repair(),0);
	write(app,scoped.replace('release_prefix:', '"release_prefix":'));save();assert.equal(await repair(),0);
	write(app,scoped);
	fs.mkdirSync(path.join(root,'data/apps/other'));
	write('data/apps/other/app.yaml', scoped.replace('demo-v','Demo-'));save();assert.equal(await repair(),0);
	write('data/apps/other/app.yaml', `name: Other
repo: ${repo}
downloads:
  - label: Other
    release_prefix: Demo-v2
    asset_pattern: "*-mpc.zip"
`);
	save();
	assert.equal(await repair(), 0, 'a sibling download already uses a narrower release prefix');
	const offline = 'globalThis.fetch = async () => { throw Error("offline"); };';
	const dry = execFileSync(process.execPath, ['--import', `data:text/javascript,${encodeURIComponent(offline)}`,
		'scripts/download-repairs.js', '--dry-run'], { encoding: 'utf8', env: { ...process.env, GITHUB_TOKEN: '' } });
	assert.equal(dry.trim(), '[]');
	assert.throws(() => execFileSync(process.execPath,['scripts/download-repairs.js','--sync'],
		{encoding:'utf8',stdio:'pipe',env:{...process.env,GITHUB_TOKEN:''}}), /Missing GitHub credentials/);

} finally { fs.rmSync(root,{recursive:true,force:true}); }
