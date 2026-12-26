const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const parse=p=>JSON.parse(read(p));
const files=[];
(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else files.push(path.relative(root,p).replace(/\\/g,'/'));}})(root);
const html=read('index.html');
for(const f of ['README_FINAL_MASTER.txt','ARME_FINAL_MASTER_ACCEPTANCE_MATRIX.md','ARME_LEVEL10_ACCEPTANCE.html','ARME_LEVEL10_ACCEPTANCE_STANDARD.json','ARME_UNIVERSAL_ADVANCED_FILTER_V7.json','ARME_SOCIAL_PROMPT_COMMAND_V7.json','ARME_ENGINEERING_MODULES_V8.json','ARME_V9_FILE_MANIFEST.json'])assert(files.includes(f),`Missing release asset: ${f}`);
for(const id of ['engineeringHub','publishingHub','governanceHub','actualPosterBuilder','actualVideoBuilder','arme3dViewerWrap','pubQueue','analyticsFile','securityChecklist','auditLogView','filtersPanel','catalogue','detail','entryArea','exportArea'])assert(html.includes(`id="${id}"`),`Missing functional module anchor: ${id}`);
for(const marker of ['Single source of truth: keep every creative module bound to a product inside the current result set.','Product changed during generation. Poster export blocked.','Product changed during video preparation. Recording blocked.','Product changed during recording. Video discarded to prevent a mixed-product output.'])assert(html.includes(marker),`Missing product identity guard: ${marker}`);
const images=files.filter(f=>f.startsWith('product-images/'));
assert(images.length>=100,`Expected >=100 product images, found ${images.length}`);
const standard=parse('ARME_LEVEL10_ACCEPTANCE_STANDARD.json');
assert(standard.release_policy.level_10_claim_allowed===false,'Level 10 must remain evidence-gated');
assert(standard.integration_gates.length>=8,'Expected integration gates');

// Regression: reconcile selection before rendering cards, and refresh context after direct product selection.
assert(/function render\(\)[\s\S]*?const visible=all\.filter\(matches\)[\s\S]*?renderCards\(\);[\s\S]*?applyUniversalContext/.test(html),
  'Render must reconcile active product before rendering active-card state');
assert(/function showDetail\(p\)[\s\S]*?applyUniversalContext\(\);[\s\S]*?renderCards\(\);/.test(html),
  'Direct product selection must refresh Universal Filter summary and catalogue highlight');

console.log(`PASS: ${files.length} package files inspected`);
console.log(`PASS: ${images.length} catalogue image files retained`);
console.log('PASS: core modules, product identity guards and acceptance gates');
