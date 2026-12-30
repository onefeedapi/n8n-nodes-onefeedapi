const test=require('node:test'),a=require('node:assert/strict'),{Workflow}=require('n8n-workflow')
for(const k of ['wechat','rednote','douyin']){
const f=require('./'+k+'.json'),by=t=>f.nodes.filter(n=>n.type.endsWith('.'+t)),sample=JSON.parse(by('set')[0].parameters.jsonOutput)
const fn=by('code').map(n=>new Function('$input','$',n.parameters.jsCode))
const mock=rows=>({all:()=>rows.map(json=>({json})),first:()=>({json:rows[0]})})
const run=x=>fn[2](mock([x]))[0].json
const ok=new Function('$json','return '+by('if')[0].parameters.conditions.conditions[0].leftValue.slice(3,-2))
const t=(s,g)=>test(k+' '+s,g)
t('graph',()=>{
 const graph=new Workflow({...f,id:'offline',nodeTypes:{getByNameAndVersion:()=>undefined}})
 a.equal(Object.keys(graph.nodes).length,f.nodes.length)
 const walk=n=>[n,...(f.connections[n]?.main[0]||[]).flatMap(x=>walk(x.node))]
 for(const e of ['manualTrigger','scheduleTrigger']){
 const flow=walk(by(e)[0].name);a.equal(flow.at(-1),by('slack')[0].name)
 a.ok(flow.includes(by('if')[0].name));a.equal(flow.includes(by('httpRequest')[0].name),e==='scheduleTrigger')
 }
 a.equal(f.active,false);a.ok(!f.nodes.some(n=>n.credentials));a.ok(by('slack')[0].executeOnce)
})
t('offline preview',()=>{const r=run(sample);a.equal(ok(r),false);console.log(r.summary)
 if(k==='wechat'){a.equal(r.output.length,2);a.equal(r.output[0].likes,0);a.equal(r.output[1].reads,'');a.match(r.summary,/300 \(1\/2/)}
 if(k==='rednote'){a.equal(r.output.length,2);a.equal(r.output[0].priority,'high');a.ok(!JSON.stringify(r).includes('How much'))}
 if(k==='douyin'){a.equal(r.output.length,3);a.equal(r.output[0].heat,0);a.equal(r.output[0].climb,8);a.equal(r.output[1].signal,'new top 10')}
})
t('two saved exports, write once then replay',()=>{
 const data=fn[1](mock(sample.history),name=>name==='Validate dataset IDs'?mock([{captured_utc:sample.date}]):mock([{body:sample.rows},{body:sample.rows}]))[0].json
 const r=run(data);a.ok(ok(r))
 for(const row of r.output)a.deepEqual(Object.keys(row),by('googleSheets')[2].parameters.columns.schema.map(x=>x.id))
 a.equal(ok(run({...data,history:[...sample.history,...r.output]})),false)
})
t('empty and preview skip',()=>a.equal(ok(run({...sample,live:true,rows:[null,{},sample.rows[0]]})),false))
t('invalid source and overflow blocked',()=>{
 a.throws(()=>fn[0](mock([{dataset_id:'../../x'}])))
 if(k==='douyin'){
 const current={dataset_id:'A',captured_utc:new Date().toISOString().slice(0,10)}
 a.equal(fn[0](mock([current])).length,1)
 a.throws(()=>fn[0](mock([current,current])))
 a.throws(()=>fn[0](mock([{...current,captured_utc:'2000-01-01'}])))
 } else a.equal(fn[0](mock([{dataset_id:'A'},{dataset_id:'A'}])).length,1)
 a.throws(()=>fn[1](mock([]),()=>mock([{body:Array(1001)}])))
})
t('edge case',()=>{
 if(k==='wechat')a.equal(run({...sample,rows:[{title:'=coffee',url:'https://mp.weixin.qq.com/s/a?x'},{title:'coffee',url:'https://mp.weixin.qq.com/s/a?y'}]}).output[0].title,"'=coffee")
 if(k==='rednote')a.equal(run({...sample,rows:[{comment_id:1,content:'退货 发货'}]}).output[0].category,'shipping, returns')
 if(k==='douyin')a.equal(run({...sample,rows:[{rank:33,name:'City walks'}]}).output[0].climb,-22)
})
}
