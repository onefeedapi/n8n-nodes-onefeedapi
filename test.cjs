const {test}=require('node:test');
const assert=require('node:assert/strict');
const {OneFeedApi}=require('./dist/nodes/OneFeedApi/OneFeedApi.node.js');
const execute=new OneFeedApi().execute;
const good={operation:'fetchPage',capability:'douyin.trends.list',params:'{}',limit:'0.02',requestId:'request-00000001',approved:true};
const response={result:{content:[{type:'text',text:'sample'}]}};
function run(p,helpers={},items=[{}]){
 return execute.call({getNode:()=>({name:'sample'}),getInputData:()=>items,getNodeParameter:k=>p[k],helpers});
}
test('public lookup without credentials',async()=>{
 let seen;
 const output=await run({...good,operation:'describe'},{httpRequest:async o=>{seen=o;return response}});
 assert.equal(seen.body.params.name,'describe');assert.deepEqual(output[0][0].json,response.result);
});
test('single authorized call',async()=>{
 let count=0;
 await run(good,{httpRequestWithAuthentication:async(k,o)=>{
  count++;assert.equal(k,'oneFeedApi');assert.equal(o.url,'https://onefeedapi.com/mcp');
  assert.equal(o.disableFollowRedirect,true);assert.deepEqual(o.body.params.arguments,{capability:good.capability,max_price:good.limit,idempotency_key:good.requestId,params:{}});return response;
 }});assert.equal(count,1);
});
for(const [key,value] of Object.entries({approved:false,limit:'0',requestId:'bad',params:'{"token":"bad"}',operation:'unknown',capability:'admin.test'})){
 test('reject '+key,async()=>{let count=0;await assert.rejects(run({...good,[key]:value},{httpRequestWithAuthentication:async()=>{count++;return response}}));assert.equal(count,0)});
}
test('reject batch',async()=>await assert.rejects(run(good,{},[{},{}]),/one item/));
test('reject upstream error',async()=>await assert.rejects(run(good,{httpRequestWithAuthentication:async()=>({result:{isError:true,content:[{}]}})}),/No valid/));
test('timeout without retry',async()=>{let n=0;await assert.rejects(run(good,{httpRequestWithAuthentication:async()=>{n++;throw Error('private')}}),/Check usage/);assert.equal(n,1)});
