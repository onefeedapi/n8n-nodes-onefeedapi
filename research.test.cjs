const {test}=require('node:test'), assert=require('node:assert/strict');
const {Workflow}=require('n8n-workflow');
const fs=require('node:fs');
const dir='./examples/research/';
const paths=fs.readdirSync(dir).filter(f=>f.endsWith('.json'));
assert.equal(paths.length,8);
for(const file of paths)test(file+' offline and simulated responses',()=>{
 const flow=JSON.parse(fs.readFileSync(dir+file));
 const graph=new Workflow({...flow,id:'fixture',nodeTypes:{getByNameAndVersion:()=>undefined}});
 assert.equal(flow.active,false);
 const state={};
 const get=name=>flow.nodes.find(n=>n.name===name);
 function run(name,rows=[],mode='manual'){
 const fn=new Function('$input','$execution','$getWorkflowStaticData',get(name).parameters.jsCode);
 return fn({all:()=>rows,first:()=>rows[0]},{mode},()=>state);
 }
 assert.equal(run('Inputs and approval')[0].json.live,false);
 assert.equal(new Set(flow.nodes.map(n=>n.id)).size,flow.nodes.length);
 for(const [from,c] of Object.entries(flow.connections)){
 assert(graph.getNode(from));
 for(const link of c.main.flat())assert(graph.getNode(link.node));
 }
 for(const n of flow.nodes){
 assert(!n.credentials);
 if(n.type.endsWith('scheduleTrigger')||n.name.startsWith('Optional'))assert(n.disabled);
 if(n.name.startsWith('Fetch ')){
 assert(n.parameters.url.startsWith('https://onefeedapi.com/v1/'));
 assert.equal(n.retryOnFail,false);
 assert.equal(n.parameters.genericAuthType,'httpHeaderAuth');
 const h=Object.fromEntries(n.parameters.headerParameters.parameters.map(p=>[p.name,p.value]));
 assert(+h['X-Max-Price']>0);
 assert.match(h['Idempotency-Key'],/execution.id/);
 }
 }
 const demo=run('Offline fixture');
 const simulated=demo.flatMap(({json:{platform,data}})=>{
 assert.throws(()=>run('Label '+platform,[{json:{code:'error'}}]));
 return run('Label '+platform,[{json:{code:'ok',data}}]);
 });
 const r=run('Prepare report',demo);
 assert.deepEqual(run('Prepare report',simulated),r);
 assert(r.length);
 switch(file.split('.')[0]){
 case 'rednote-sheet':assert.equal(r.length,2);assert.equal(r[0].json.id,"'01");break;
 case 'creator-saves':assert.equal(r[0].json.savesPer100Likes,40);assert.equal(r[1].json.savesPer100Likes,null);break;
 case 'douyin-ranking':assert.equal(r[0].json.commentsPer1000Views,15);break;
 case 'brand-monitor':assert.equal(r.length,4);break;
 case 'channels-brief':assert.throws(()=>run('Prepare report',[{json:{data:{item:{job:'secret'}}}}]),/Processing/);break;
 case 'daily-douyin':
 assert.equal(run('Prepare report',demo,'trigger').length,0);
 demo[0].json.data.items.push({id:'new'});
 assert.equal(run('Prepare report',demo,'trigger').length,1);
 assert.equal(run('Prepare report',demo,'trigger').length,0);break;
 default:assert.equal(r[0].json.evidence.length,2);
 }
});
