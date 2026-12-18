/** Build a deterministic, data-only map highlight model from a successful router result. */
export function buildRouteMapHighlight(route){
 if(!route?.ok)return null;
 const lineStations=new Map(),transferStations=new Set();
 for(const part of route.parts||[]){
  if(part.type==='transfer'){
   const transfer=part.transfer||{};
   for(const name of [transfer.station,transfer.fromStation,transfer.toStation])if(typeof name==='string'&&name)transferStations.add(name);
   continue;
  }
  const leg=part.leg;if(!leg||typeof leg.lineId!=='string')continue;
  if(!lineStations.has(leg.lineId))lineStations.set(leg.lineId,new Set());
  for(const name of leg.stations||[])if(typeof name==='string'&&name)lineStations.get(leg.lineId).add(name);
 }
 return {lineStations,transferStations,origin:route.stations?.[0]||route.legs?.[0]?.from||null,destination:route.stations?.at(-1)||route.legs?.at(-1)?.to||null};
}

/** Return only station names grounded in a route transfer record. */
export function getTransferMapTargets(transfer){
 if(!transfer||typeof transfer!=='object')return [];
 const candidates=transfer.type==='walkway'?[transfer.fromStation,transfer.toStation]:[transfer.station];
 return [...new Set(candidates.filter(name=>typeof name==='string'&&name.trim()).map(name=>name.trim()))];
}
