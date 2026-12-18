import network from '../data/network.ncr.json' with { type: 'json' };
import aliases from '../data/station-aliases.json' with { type: 'json' };
export const lines=network.lines;
export const datasetStatus=network.datasetStatus;
export const datasetVersion=network.datasetVersion;
export const dataSources=network.sources;
export const officialNetworkSnapshot=network.officialNetworkSnapshot;
export const farePolicies=network.farePolicies;
export const knownGaps=network.knownGaps;
export const stationAliases=aliases;
const romanAliases={ 'rajiv chowk':'Rajiv Chowk','rajivchowk':'Rajiv Chowk','rajiv chok':'Rajiv Chowk','kashmere gate':'Kashmere Gate','kashmiri gate':'Kashmere Gate','chandni chowk':'Chandni Chowk','chawri bazar':'Chawri Bazar','new delhi':'New Delhi','newdelhi':'New Delhi','central secretariat':'Central Secretariat','hauz khas':'Hauz Khas','hauz khaz':'Hauz Khas','botanical garden':'Botanical Garden','yamuna bank':'Yamuna Bank','anand vihar':'Anand Vihar ISBT','anand vihar isbt':'Anand Vihar ISBT','laxmi nagar':'Laxmi Nagar','vaishali':'Vaishali','noida sector 18':'Noida Sector 18','dwarka sector 21':'Dwarka Sector 21','dwarka mor':'Dwarka Mor','janakpuri west':'Janakpuri West','janakpuri east':'Janakpuri East','tilak nagar':'Tilak Nagar','kirti nagar':'Kirti Nagar','mandi house':'Mandi House','akshardham':'Akshardham','mayur vihar phase 1':'Mayur Vihar Phase 1','green park':'Green Park','qutab minar':'Qutab Minar','guru dronacharya':'Guru Dronacharya','sikanderpur':'Sikanderpur','millennium city centre gurugram':'Millennium City Centre Gurugram','shaheed sthal':'Shaheed Sthal (New Bus Adda)','dilshad garden':'Dilshad Garden','shahdara':'Shahdara','tis hazari':'Tis Hazari','majlis park':'Majlis Park','maujpur babarpur':'Maujpur Babarpur','yamuna vihar':'Yamuna Vihar','bhajanpura':'Bhajanpura','khajuri khas':'Khajuri Khas','burari':'Burari','rohini east':'Rohini East','rohini west':'Rohini West','pitampura':'Pitampura','inderlok':'Inderlok','karkarduma':'Karkarduma','lajpat nagar':'Lajpat Nagar','nehru place':'Nehru Place','sarita vihar':'Sarita Vihar','badarpur border':'Badarpur Border' };
export const transfers=network.transfers||[];
export const stations=[...new Set(lines.flatMap(line=>line.stations))].sort((a,b)=>a.localeCompare(b));
export function resolveStation(value){
 const q=String(value||'').trim(); if(stations.includes(q))return q;
 if(aliases[q])return aliases[q];
 if(romanAliases[normalizeStationQuery(q)])return romanAliases[normalizeStationQuery(q)];
 const norm=s=>String(s).normalize('NFKC').toLocaleLowerCase('en').replace(/[\s._-]+/g,' ').trim();
 const found=stations.find(s=>norm(s)===norm(q)); if(found)return found;
 const aliasEntry=Object.entries(aliases).find(([a])=>norm(a)===norm(q)); return aliasEntry?.[1]||null;
}
export function buildGraph(lineList=lines){
 const graph=new Map(); graph.stationLines=new Map(); graph.lineMeta=new Map(); graph.transferLinks=[];
 for(const line of lineList){
  const networkId=line.networkId || (line.id.startsWith('blue')?'blue':line.id.startsWith('green')?'green':line.id.startsWith('magenta')?'magenta':line.id.startsWith('pink')?'pink':line.id);
  graph.lineMeta.set(line.id,{name:line.name,nameHi:line.nameHi,operator:line.operator||'DMRC',operatorName:line.operatorName||'Delhi Metro Rail Corporation',color:line.color,networkId,stations:line.stations,from:line.stations[0],to:line.stations.at(-1),corridorLengthKm:line.corridorLengthKm||null,fareRules:line.fareRules||(line.operator==='HMRTC'?farePolicies?.HMRTC:(line.operator==='DMRC'||!line.operator?farePolicies?.DMRC:null))||null});
  for(let i=0;i<line.stations.length;i++){
   const station=line.stations[i]; if(!graph.has(station))graph.set(station,[]);
   if(!graph.stationLines.has(station))graph.stationLines.set(station,[]);
   if(!graph.stationLines.get(station).includes(line.id))graph.stationLines.get(station).push(line.id);
   for(const j of [i-1,i+1])if(j>=0&&j<line.stations.length)graph.get(station).push({station:line.stations[j],lineId:line.id,lineName:line.name,lineColor:line.color,fromIndex:i,toIndex:j,directionTerminal:j>i?line.stations.at(-1):line.stations[0],kind:'rail'});
  }
 }
 if(lineList===lines){
  for(const t of transfers){
   graph.transferLinks.push({...t});
   graph.transferLinks.push({...t,id:t.id+'-reverse',fromStation:t.toStation,toStation:t.fromStation,fromLineId:t.toLineId,toLineId:t.fromLineId,walkDescription:t.walkDescription,walkDescriptionEn:t.walkDescriptionEn});
  }
 }
 return graph;
}
export function findInterchanges(lineList=lines){
 const map=new Map(); for(const line of lineList)for(const station of line.stations){if(!map.has(station))map.set(station,[]);map.get(station).push(line.id);}
 const result=[...map.entries()].filter(([,ids])=>new Set(ids.map(id=>{const l=lineList.find(x=>x.id===id);return l.networkId|| (id.startsWith('blue')?'blue':id.startsWith('green')?'green':id.startsWith('magenta')?'magenta':id.startsWith('pink')?'pink':id);})).size>1).map(([station,ids])=>({station,lineIds:[...new Set(ids)]}));
 for(const t of transfers)result.push({station:`${t.fromStation} ↔ ${t.toStation}`,lineIds:[t.fromLineId,t.toLineId],type:'walkway',id:t.id});
 return result.sort((a,b)=>a.station.localeCompare(b.station));
}

export function stationDirectory(lineList=lines){
 const map=new Map();
 for(const line of lineList){for(const station of line.stations){if(!map.has(station))map.set(station,{name:station,lines:[],operators:[]});const item=map.get(station);if(!item.lines.includes(line.name))item.lines.push(line.name);const operator=line.operator||'DMRC';if(!item.operators.includes(operator))item.operators.push(operator);}}
 return [...map.values()].map(item=>{const ids=[...new Set(lineList.filter(line=>line.stations.includes(item.name)).map(line=>line.networkId||(line.id.startsWith('blue')?'blue':line.id.startsWith('green')?'green':line.id.startsWith('magenta')?'magenta':line.id.startsWith('pink')?'pink':line.id)))];return {...item,interchange:ids.length>1,networkCount:ids.length};}).sort((a,b)=>a.name.localeCompare(b.name));
}

function normalizeStationQuery(value){
 return String(value||'').normalize('NFKC').toLocaleLowerCase('en').replace(/[\u200B-\u200D\uFEFF]/g,'').replace(/[._'’`-]+/g,' ').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
}
function editDistanceWithin(a,b,max){
 if(Math.abs(a.length-b.length)>max)return max+1;
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const cur=[i];let rowMin=i;for(let j=1;j<=b.length;j++){cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));rowMin=Math.min(rowMin,cur[j]);}if(rowMin>max)return max+1;prev=cur;}
 return prev[b.length];
}
function stationSearchScore(query,item){
 const q=normalizeStationQuery(query);if(!q)return -1;
 const candidates=[item.name,...Object.entries(aliases).filter(([,target])=>target===item.name).map(([alias])=>alias),...Object.entries(romanAliases).filter(([,target])=>target===item.name).map(([alias])=>alias)];
 let best=-1;
 for(const candidate of candidates){const n=normalizeStationQuery(candidate);if(!n)continue;
  if(n===q)best=Math.max(best,1000);
  else if(n.startsWith(q))best=Math.max(best,850-Math.max(0,n.length-q.length)*0.1);
  else if(q.length>=3&&n.includes(q))best=Math.max(best,700-Math.max(0,n.indexOf(q))*0.1);
  else {const compact=n.replace(/ /g,''),qc=q.replace(/ /g,'');if(compact.startsWith(qc))best=Math.max(best,820);else if(q.length>=3&&compact.includes(qc))best=Math.max(best,680);
   // Build 80: support multi-word searches even when users type station words
   // in a different order (for example, "chowk rajiv"). Every query token
   // must match a distinct candidate token; this avoids loose false positives.
   const queryTokens=q.split(' ').filter(Boolean),candidateTokens=n.split(' ').filter(Boolean);
   if(queryTokens.length>1){const used=new Set();let total=0,matched=true;for(const qt of queryTokens){let pick=-1,pickScore=-1;for(let i=0;i<candidateTokens.length;i++){if(used.has(i))continue;const ct=candidateTokens[i];let score=ct===qt?100:ct.startsWith(qt)?85:ct.includes(qt)?70:-1;if(score<0&&qt.length>=5){const d=editDistanceWithin(qt,ct,1);if(d<=1)score=55;}if(score>pickScore){pick=i;pickScore=score;}}if(pick<0||pickScore<0){matched=false;break;}used.add(pick);total+=pickScore;}if(matched)best=Math.max(best,610+total/queryTokens.length);}
   const max=q.length>=8?2:(q.length>=5?1:0);if(max){const whole=editDistanceWithin(q,n,max);if(whole<=max)best=Math.max(best,520-whole*100-Math.abs(n.length-q.length));for(const token of candidateTokens){const d=editDistanceWithin(q,token,max);if(d<=max)best=Math.max(best,500-d*100-Math.abs(token.length-q.length));}}
  }
 }
 return best;
}
export function filterStationDirectory({query='',operator='',line=''}={},items=stationDirectory()){
 return items.filter(item=>(!query||stationSearchScore(query,item)>=0)&&(!operator||item.operators.includes(operator))&&(!line||item.lines.includes(line)));
}
export function searchStationDirectory(query='',items=stationDirectory()){
 if(!normalizeStationQuery(query))return [];
 return items.map(item=>({item,score:stationSearchScore(query,item)})).filter(x=>x.score>=0)
  .sort((a,b)=>b.score-a.score||a.item.name.localeCompare(b.item.name)).map(x=>x.item);
}
