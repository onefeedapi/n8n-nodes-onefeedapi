const {test}=require('node:test'), assert=require('node:assert/strict');
const {Workflow}=require('n8n-workflow');
for(const source of ['wechat','rednote','douyin']){
 const flow=require('./examples/apify/'+source+'.json');
 const [,edit,code]=flow.nodes;
 const rows=JSON.parse(edit.parameters.jsonOutput).rows;
 const exec=items=>new Function('$input',code.parameters.jsCode)({all:()=>items.map(json=>({json}))})[0].json;
 test(source+' workflow has no remote operations',()=>{
   assert.equal(flow.active,false);
   const graph=new Workflow({...flow,id:'test',nodeTypes:{getByNameAndVersion:()=>undefined}});
   assert.equal(Object.keys(graph.nodes).length,4);
   for(const n of flow.nodes)assert.match(n.type,/^n8n-nodes-base\.(manualTrigger|set|code|stickyNote)$/);
   assert.doesNotMatch(code.parameters.jsCode,/fetch\(|require\(|httpRequest|process\./);
   assert.equal(flow.connections[edit.name].main[0][0].node,code.name);
 });
 test(source+' quote only or empty',()=>{
   for(const data of [[],[rows[0]],[null,{mode:'preview'}]])assert.equal(exec([{rows:data}]).count,0);
 });
 test(source+' dataset and individual items agree',()=>{
  const result=exec([{rows}]);
  assert.deepEqual(exec(rows),result);
  if(source==='wechat')assert.equal(result.articles.length,2);
  if(source==='douyin')assert.deepEqual(result.ranked.map(r=>[r.rank,r.heat]),[[1,3400],[3,0]]);
  if(source==='rednote')assert.deepEqual(result,{comments:3,price:1,availability:1,matched:2});
 });
}
