const test=require('node:test'),assert=require('node:assert/strict');
const {Workflow}=require('n8n-workflow');
for(const key of ['rednote','wechat','douyin','douyin-faq']){
 test(key+' tutorial uses only built-in offline steps',()=>{
  const flow=require('./examples/tutorials/'+key+'.json');
  const graph=new Workflow({...flow,id:'tutorial',nodeTypes:{getByNameAndVersion:()=>undefined}});
  assert.equal(Object.keys(graph.nodes).length,flow.nodes.length);
  const [start,set,split,code]=flow.nodes;
  for(const node of flow.nodes)assert.match(node.type,/^n8n-nodes-base\.(manualTrigger|set|splitOut|code|stickyNote)$/);
  for(const [i,n] of [start,set,split].entries())assert.equal(flow.connections[n.name].main[0][0].node,flow.nodes[i+1].name);
  const rows=JSON.parse(set.parameters.jsonOutput)[split.parameters.fieldToSplitOut];
  assert.doesNotMatch(code.parameters.jsCode,/fetch\(|require\(|process\.|httpRequest/);
  const run=items=>new Function('$input',code.parameters.jsCode)({all:()=>items.map(json=>({json}))})[0].json;
  const out=run(rows);
  if(key==='rednote')assert.deepEqual(out,{comments:3,matched:2,price:1,availability:1});
  else if(key==='douyin-faq')assert.deepEqual(out,{comments:4,shipping:1,sizing:1,returns:1,other:1});
  else assert.equal(out.count,2);
  assert.deepEqual(run(rows.concat(rows)),out);
 });
}
