const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const parse=p=>JSON.parse(read(p));
const files=[];
(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else files.push(path.relative(root,p).replace(/\\/g,'/'));}})(root);
assert(files.includes('index.html'),'index.html missing');
assert(files.includes('ARME_LEVEL10_ACCEPTANCE.html'),'Level 10 gate missing');
for(const f of ['ARME_UNIVERSAL_ADVANCED_FILTER_V7.json','ARME_SOCIAL_PROMPT_COMMAND_V7.json','ARME_ENGINEERING_MODULES_V8.json','ARME_LEVEL10_ACCEPTANCE_STANDARD.json','ARME_V9_FILE_MANIFEST.json'])parse(f);
const img=files.filter(f=>f.startsWith('product-images/'));
assert(img.length>=100,`Expected at least 100 original product images; found ${img.length}`);
const html=read('index.html');
for(const id of ['engineeringHub','publishingHub','governanceHub'])assert(html.includes(id),`Missing module: ${id}`);
assert(html.includes('ARME_LEVEL10_ACCEPTANCE.html'),'Acceptance gate link missing');
// V10 product identity synchronization: every creative workflow must follow the active filtered product.
for(const marker of [
 'Single source of truth: keep every creative module bound to a product inside the current result set.',
 'ACTIVE PRODUCT:',
 'Product changed during generation. Poster export blocked.',
 'Product changed during video preparation. Recording blocked.',
 'Product changed during recording. Video discarded to prevent a mixed-product output.'
])assert(html.includes(marker),`Missing V10 product identity safeguard: ${marker}`);
assert(/function render\(\)[\s\S]*?const visible=all\.filter\(matches\)/.test(html),'Filtered selection synchronization missing');
assert(/skuSearch.*oninput.*render\(\)/.test(html),'SKU filter changes must refresh the full selected-product context');
const standard=parse('ARME_LEVEL10_ACCEPTANCE_STANDARD.json');
assert(standard.release_policy.level_10_claim_allowed===false,'Level 10 must remain locked until evidenced');
assert(standard.integration_gates.length>=8,'Expected integration gates');
console.log(`PASS: ${files.length} files inspected`);
console.log(`PASS: ${img.length} product image files retained`);
console.log('PASS: required modules, JSON configuration and Level 10 release lock');
