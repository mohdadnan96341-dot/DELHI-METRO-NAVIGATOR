function compareCost(a,b,preference='fewest-transfers'){if(preference==='fewest-stops')return a.hops-b.hops||a.transfers-b.transfers||a.walkTransfers-b.walkTransfers;if(preference==='fewest-walk-transfers')return a.walkTransfers-b.walkTransfers||a.transfers-b.transfers||a.hops-b.hops;return a.transfers-b.transfers||a.hops-b.hops||a.walkTransfers-b.walkTransfers;}
function stateKey(station,lineId){return `${station}\u0000${lineId}`;}
class MinHeap{
 constructor(compare){this.items=[];this.compare=compare;}
 push(value){const a=this.items;a.push(value);let i=a.length-1;while(i>0){const p=(i-1)>>1;if(this.compare(a[p],value)<=0)break;a[i]=a[p];i=p;}a[i]=value;}
 pop(){const a=this.items;if(!a.length)return undefined;const root=a[0],last=a.pop();if(a.length){let i=0;while(true){let child=i*2+1;if(child>=a.length)break;if(child+1<a.length&&this.compare(a[child+1],a[child])<0)child++;if(this.compare(last,a[child])<=0)break;a[i]=a[child];i=child;}a[i]=last;}return root;}
 get length(){return this.items.length;}
}
export function findRoute(graph,from,to,{preference='fewest-transfers'}={}){
 if(!['fewest-transfers','fewest-stops','fewest-walk-transfers'].includes(preference))preference='fewest-transfers';
 if(!graph.has(from)||!graph.has(to))return {ok:false,reason:'station-not-found'};
 if(from===to)return {ok:true,stations:[from],legs:[],transfers:[],parts:[],interchanges:0,walkTransfers:0,stationCount:1,railHops:0,preference};
 const linesAt=graph.stationLines||new Map([...graph].map(([s,edges])=>[s,[...new Set(edges.map(e=>e.lineId))]]));
 const dist=new Map(),previous=new Map(),queue=new MinHeap((a,b)=>compareCost(a.cost,b.cost,preference));
 for(const lineId of (linesAt.get(from)||[])){const key=stateKey(from,lineId),cost={transfers:0,hops:0,walkTransfers:0};dist.set(key,cost);previous.set(key,null);queue.push({station:from,lineId,key,cost});}
 let best=null;
 while(queue.length){
  const current=queue.pop();if(compareCost(current.cost,dist.get(current.key),preference)!==0)continue;
  if(current.station===to){best=current;break;}
  for(const nextLine of (linesAt.get(current.station)||[]))if(nextLine!==current.lineId){
   const a=(graph.lineMeta||new Map()).get(current.lineId)?.networkId||current.lineId,b=(graph.lineMeta||new Map()).get(nextLine)?.networkId||nextLine;
   const key=stateKey(current.station,nextLine),cost={transfers:current.cost.transfers+(a===b?0:1),hops:current.cost.hops,walkTransfers:current.cost.walkTransfers};
   if(!dist.has(key)||compareCost(cost,dist.get(key),preference)<0){dist.set(key,cost);previous.set(key,{key:current.key,kind:'interchange',station:current.station,fromLineId:current.lineId,toLineId:nextLine});queue.push({station:current.station,lineId:nextLine,key,cost});}
  }
  for(const edge of (graph.get(current.station)||[]))if(edge.lineId===current.lineId){
   const key=stateKey(edge.station,current.lineId),cost={transfers:current.cost.transfers,hops:current.cost.hops+1,walkTransfers:current.cost.walkTransfers};
   if(!dist.has(key)||compareCost(cost,dist.get(key),preference)<0){dist.set(key,cost);previous.set(key,{key:current.key,kind:'travel',station:edge.station,fromStation:current.station,lineId:current.lineId,edge});queue.push({station:edge.station,lineId:current.lineId,key,cost});}
  }
  for(const link of (graph.transferLinks||[]))if(link.fromStation===current.station&&link.fromLineId===current.lineId){
   const key=stateKey(link.toStation,link.toLineId),cost={transfers:current.cost.transfers+1,hops:current.cost.hops,walkTransfers:current.cost.walkTransfers+1};
   if(!dist.has(key)||compareCost(cost,dist.get(key),preference)<0){dist.set(key,cost);previous.set(key,{key:current.key,kind:'walk-transfer',station:link.toStation,fromStation:link.fromStation,fromLineId:link.fromLineId,toLineId:link.toLineId,link});queue.push({station:link.toStation,lineId:link.toLineId,key,cost});}
  }
 }
 if(!best)return {ok:false,reason:'no-route'};
 const transitions=[];let cursor=best.key;while(cursor){const prev=previous.get(cursor);if(!prev)break;transitions.push(prev);cursor=prev.key;}transitions.reverse();
 const firstLine=transitions[0]?.fromLineId||transitions[0]?.lineId||best.lineId;
 let currentLineId=firstLine,legStations=[from],legDirection=null,path=[from],legs=[],routeTransfers=[],parts=[];
 const finishLeg=()=>{if(legStations.length<2)return;const meta=graph.lineMeta.get(currentLineId)||{};const leg={lineId:currentLineId,networkId:meta.networkId||currentLineId,lineName:meta.name||currentLineId,operator:meta.operator||'DMRC',operatorName:meta.operatorName||'Delhi Metro Rail Corporation',lineColor:meta.color||'#777',from:legStations[0],to:legStations.at(-1),direction:legDirection,stations:[...legStations],stationCount:legStations.length-1,corridorLengthKm:meta.corridorLengthKm||null,fareRules:meta.fareRules||null};legs.push(leg);parts.push({type:'leg',leg});};
 for(const t of transitions){
  if(t.kind==='travel'){legStations.push(t.station);path.push(t.station);if(!legDirection)legDirection=t.edge.directionTerminal;}
  else if(t.kind==='interchange'){
   finishLeg();const fromMeta=graph.lineMeta.get(t.fromLineId)||{},toMeta=graph.lineMeta.get(t.toLineId)||{};
   const transfer={type:'same-station',station:t.station,fromLineId:t.fromLineId,toLineId:t.toLineId,fromLineName:fromMeta.name,toLineName:toMeta.name,walkDescription:null};routeTransfers.push(transfer);parts.push({type:'transfer',transfer});
   currentLineId=t.toLineId;legStations=[t.station];legDirection=null;
  }else if(t.kind==='walk-transfer'){
   finishLeg();const fromMeta=graph.lineMeta.get(t.fromLineId)||{},toMeta=graph.lineMeta.get(t.toLineId)||{};
   const transfer={type:'walkway',fromStation:t.link.fromStation,toStation:t.link.toStation,fromLineId:t.fromLineId,toLineId:t.toLineId,fromLineName:fromMeta.name,toLineName:toMeta.name,walkDescription:t.link.walkDescription,walkDescriptionEn:t.link.walkDescriptionEn};routeTransfers.push(transfer);parts.push({type:'transfer',transfer});
   currentLineId=t.toLineId;legStations=[t.station];legDirection=null;path.push(t.station);
  }
 }
 finishLeg();
 return {ok:true,stations:path,legs,transfers:routeTransfers,parts,interchanges:best.cost.transfers,walkTransfers:best.cost.walkTransfers,stationCount:best.cost.hops+1,railHops:best.cost.hops,preference};
}

// Return distinct, deterministic route choices without inventing travel times or distances.
export function findRouteOptions(graph,from,to){
 const candidates=[
  {id:'fewest-transfers',label:'Fewest interchanges',labelHi:'कम इंटरचेंज',route:findRoute(graph,from,to,{preference:'fewest-transfers'})},
  {id:'fewest-stops',label:'Fewest stations',labelHi:'कम स्टेशन',route:findRoute(graph,from,to,{preference:'fewest-stops'})},
  {id:'fewest-walk-transfers',label:'Least walking transfers',labelHi:'कम पैदल इंटरचेंज',route:findRoute(graph,from,to,{preference:'fewest-walk-transfers'})}
 ];
 const seen=new Set();
 return candidates.filter(option=>{
  if(!option.route.ok)return false;
  const signature=option.route.parts.map(part=>part.type==='leg'?`${part.leg.lineId}:${part.leg.stations.join('>')}`:`transfer:${part.transfer.station||part.transfer.fromStation+'>'+part.transfer.toStation}`).join('|');
  if(seen.has(signature))return false;seen.add(signature);return true;
 });
}

// Compose independently optimized legs through an explicitly selected waypoint.
// A waypoint is a required visit, not an inferred interchange or station shortcut.
export function findRouteVia(graph,from,via,to,{preference='fewest-transfers'}={}){
 if(!via||via===from||via===to)return findRoute(graph,from,to,{preference});
 return findRouteThrough(graph,[from,via,to],{preference});
}

// Required waypoints are composed with an explicit line-state handoff. A segment
// boundary is not automatically a free transfer: if the incoming and outgoing
// line differ, guidance must show the change at that exact waypoint.
export function findRouteThrough(graph, stops, { preference = 'fewest-transfers' } = {}) {
 if (!Array.isArray(stops) || stops.length < 2 || stops.length > 5) return { ok:false, reason:'invalid-stop-count' };
 const normalized = stops.map(value => typeof value === 'string' ? value.trim() : '');
 if (normalized.some(value => !value || !graph.has(value))) return { ok:false, reason:'station-not-found' };
 if (new Set(normalized).size !== normalized.length) return { ok:false, reason:'duplicate-stops' };
 const segments=[];
 for (let i=0;i<normalized.length-1;i++) {
  const route=findRoute(graph, normalized[i], normalized[i+1], { preference });
  if (!route.ok) return { ...route, stage:i, from:normalized[i], to:normalized[i+1] };
  segments.push(route);
 }
 const legs=[],transfers=[],parts=[],stations=[normalized[0]];
 let interchanges=0,walkTransfers=0,railHops=0;
 const metaFor=id=>graph.lineMeta?.get(id)||{};
 const lineAtStart=route=>route.parts.find(part=>part.type==='leg')?.leg.lineId||null;
 const lineExpectedAtStart=route=>{
  const firstTransfer=route.parts.find(part=>part.type==='transfer')?.transfer;
  return firstTransfer?.fromLineId||lineAtStart(route);
 };
 for(let i=0;i<segments.length;i++){
  const route=segments[i];
  if(i>0){
   const previous=segments[i-1];
   const incoming=previous.legs.at(-1)?.lineId||null;
   const expected=lineExpectedAtStart(route);
   if(incoming&&expected&&incoming!==expected){
    const a=metaFor(incoming),b=metaFor(expected);
    const sameNetwork=(a.networkId||incoming)===(b.networkId||expected);
    const transfer={type:sameNetwork?'branch-change':'same-station',station:normalized[i],fromLineId:incoming,toLineId:expected,fromLineName:a.name||incoming,toLineName:b.name||expected,walkDescription:null};
    transfers.push(transfer);parts.push({type:'transfer',transfer});
    if(!sameNetwork)interchanges++;
   }
  }
  legs.push(...route.legs);transfers.push(...route.transfers);parts.push(...route.parts);
  stations.push(...route.stations.slice(1));
  interchanges+=route.interchanges;walkTransfers+=route.walkTransfers;railHops+=route.railHops;
 }
 // Validate the composed rail path at every boundary before returning it.
 for(let i=1;i<parts.length;i++){
  const prev=parts[i-1],next=parts[i];
  if(prev.type==='leg'&&next.type==='leg'&&prev.leg.to!==next.leg.from)
   return {ok:false,reason:'discontinuous-route',at:prev.leg.to};
  if(prev.type==='leg'&&next.type==='transfer'&&prev.leg.to!==next.transfer.station&&prev.leg.to!==next.transfer.fromStation)
   return {ok:false,reason:'discontinuous-transfer',at:prev.leg.to};
 }
 return {ok:true,stations,legs,transfers,parts,interchanges,walkTransfers,railHops,stationCount:railHops+1,preference,waypoints:normalized.slice(1,-1),stops:normalized,segments};
}

export function calculateFare(route,{dayType='weekday'}={}){
 if(!route?.ok||!route.legs?.length)return {status:'unavailable',reason:'no-route'};
 const components=[],missing=[];
 for(const leg of route.legs){
  if(leg.networkId==='orange'){missing.push('Airport Express');continue;}
  if(leg.networkId==='aqua'){
   const rules=leg.fareRules;const band=rules?.bands?.find(b=>leg.stationCount>=b.min&&leg.stationCount<=b.max);
   if(band){components.push({operator:'NMRC',networkId:'aqua',fare:dayType==='holiday'?band.holiday:band.weekday,basis:'official-station-count-band'});continue;}
   missing.push(leg.operator);continue;
  }
  if(leg.networkId==='rapid'){
   components.push({operator:'HMRTC',networkId:'rapid',fare:20,basis:'official-flat-single-journey-fare'});continue;
  }
  if(leg.operator==='DMRC'){
   const rules=leg.fareRules;
   if(Number.isFinite(leg.distanceKm)&&leg.distanceKm>=0&&rules?.[dayType]){
    const band=rules[dayType].find(b=>leg.distanceKm>=b.minKm&&(b.maxKm===null||leg.distanceKm<=b.maxKm));
    if(band){components.push({operator:'DMRC',networkId:leg.networkId,fare:band.fare,basis:'official-distance-band',distanceKm:leg.distanceKm});continue;}
   }
   missing.push('DMRC');continue;
  }
  missing.push(leg.operator||'Unknown operator');
 }
 const total=components.reduce((sum,c)=>sum+c.fare,0);
 const operators=[...new Set(route.legs.map(leg=>leg.operator))];
 const separateTickets=operators.length>1||route.legs.some(leg=>leg.networkId==='orange');
 if(!missing.length&&!separateTickets)return {status:'available',currency:'INR',total,components,dayType,sourceUrls:[...new Set(components.map(c=>c.networkId==='aqua'?'https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Fare-Table':'https://delhimetrorail.com/fare'))]};
 if(components.length)return {status:'partial',currency:'INR',knownOperatorFare:total,components,missingOperators:[...new Set(missing)],separateTickets,reason:separateTickets?'Different metro operators may require separate tickets; component fares are not one integrated ticket total.':'Some operator fare components cannot be calculated without verified route distance or a complete fare rule.',sourceUrls:['https://delhimetrorail.com/fare','https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Fare-Table']};
 return {status:'unavailable',separateTickets,missingOperators:[...new Set(missing)],reason:missing.includes('Airport Express')?'Airport Express has a separate fare table; its fare is not estimated or combined with other lines.': 'Verified route distance is required for the DMRC distance-based fare; no distance estimate is substituted.',sourceUrls:['https://delhimetrorail.com/fare']};
}
