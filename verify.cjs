const fs=require('fs'),vm=require('vm'),assert=require('assert');
const nodes=new Map();
function node(){return {dataset:{},innerHTML:'',textContent:'',value:'',attributes:{},listeners:{},setAttribute(k,v){this.attributes[k]=v},addEventListener(k,f){this.listeners[k]=f},classList:{add(){},remove(){},toggle(){return true}}};}
for(const id of ['language','nav','product-grid','why-grid','steps','stories','claim-steps','faq-list','menu','toast','year'])nodes.set('#'+id,node());
const selects=[node(),node()];
const translated=node();translated.dataset={hi:'Hindi content',en:'English content'};
const forms=[node(),node()];forms[0].dataset.form='quote';forms[1].dataset.form='contact';forms.forEach(f=>f.reportValidity=()=>true);
let destination='';
const context={console,encodeURIComponent,setTimeout:()=>1,clearTimeout(){},Date,localStorage:{getItem:()=>null,setItem(){}},document:{documentElement:{},querySelector:s=>nodes.get(s),querySelectorAll:s=>s==='[data-hi]'?[translated]:s==='select[name="insurance"]'?selects:s==='form[data-form]'?forms:[],addEventListener(){}},window:{location:{assign:url=>destination=url}},FormData:class{constructor(form){this.values={name:'Test Customer',mobile:'9876543210',insurance:'Car',city:'Sehore',message:'Need help'}}get(k){return this.values[k]||null}}};
vm.createContext(context);vm.runInContext(fs.readFileSync('app.js','utf8'),context);
assert.equal((nodes.get('#product-grid').innerHTML.match(/class="product-card"/g)||[]).length,6);
assert.equal((nodes.get('#faq-list').innerHTML.match(/<details>/g)||[]).length,8);
assert.equal(context.document.documentElement.lang,'hi');
nodes.get('#language').listeners.click();assert.equal(context.document.documentElement.lang,'en');assert.equal(translated.innerHTML,'English content');
forms[0].listeners.submit({preventDefault(){},submitter:{}});assert(destination.startsWith('https://wa.me/917024345612?text='));assert(decodeURIComponent(destination).includes('Test Customer'));
forms[1].listeners.submit({preventDefault(){},submitter:{value:'email'}});assert(destination.startsWith('mailto:support@beemapartnersehore.in?subject='));
const html=fs.readFileSync('index.html','utf8');const schema=html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);JSON.parse(schema[1]);
const ids=new Set([...html.matchAll(/id="([^"]+)"/g)].map(m=>m[1]));for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.has(m[1]),'Missing anchor '+m[1]);
for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)){const p=m[1];if(!/^(https?:|tel:|mailto:)/.test(p))assert(fs.existsSync(p),'Missing file '+p);}
console.log('PASS: six products, eight FAQs, default language, English toggle, WhatsApp form draft, email form draft, JSON-LD, local links and anchors.');
