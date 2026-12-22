const sample=[['evt-01','T-42','processing',10000,1],['evt-02','T-42','completed',10000,3]];
function analyze(data,step){
 const events=data.slice(),last=data.at(-1),[id,tx,status,cents,t]=last;
 if(step>=1)events.push(last);
 if(step>=3)events.push([id+'-late',tx,'processing',cents,t-1]);
 if(step>=4)events.push([id+'-retry',tx,status,cents,t+1]);
 const seen=new Set(),done=new Set(),clock=new Map();
 let amount=0;
 const rows=events.map(([key,ref,type,value,time])=>{
  let result='Processing';
  if(step>=2&&seen.has(key))result='Duplicate ID';
  else if(step>=2&&time<(clock.get(ref)??-1))result='Stale update';
  else if(step>=2&&done.has(ref))result='Already settled';
  else{
   if(type==='completed'){amount+=value;done.add(ref);result='Counted'}
   clock.set(ref,time);
  }
  seen.add(key);return [key,ref,type,result];
 });
 return ['$'+(amount/100).toFixed(2),step<2?'Naive sum of every completion. Replays can inflate the total.':'Checked by event ID, event order and transfer. Settled transfers stay complete.',rows];
}
function valid(d){return !!(d&&JSON.stringify(d).length<50000&&Array.isArray(d)&&d.length&&d.every(r=>Array.isArray(r)&&r.length===5&&typeof r[0]==='string'&&typeof r[1]==='string'&&['processing','completed'].includes(r[2])&&Number.isSafeInteger(r[3])&&r[3]>=0&&r[3]<1e9&&Number.isSafeInteger(r[4])&&r[4]>=1)&&d.at(-1)[2]==='completed')}
if(typeof module!=="undefined")module.exports={sample,analyze,valid};
