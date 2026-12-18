/** Build human-readable, ordered guidance from the router's verified route parts.
 * Never invent gate numbers, platform numbers, walking minutes or accessibility claims.
 */
export function buildRouteGuidance(route,{language='hi'}={}){
 if(!route?.ok||!Array.isArray(route.parts)||!route.parts.length)return [];
 const hi=language==='hi',steps=[];let number=1;
 const add=(type,title,detail,meta={})=>steps.push({number:number++,type,title,detail,...meta});
 const first=route.parts.find(p=>p.type==='leg')?.leg;
 if(!first)return [];
 add('start',hi?'यहाँ से यात्रा शुरू करें':'Start journey',hi?`इस स्टेशन से शुरू करें: ${first.from}`:`Start at ${first.from}.`,{station:first.from});
 for(let i=0;i<route.parts.length;i++){
  const part=route.parts[i];
  if(part.type==='leg'){
   const leg=part.leg;
   add('board',hi?`${leg.lineName} मेट्रो पकड़ें`:`Board ${leg.lineName}`,hi?`${leg.from} से ${leg.direction||leg.to} की ओर जाने वाली ट्रेन लें।`:`From ${leg.from}, board towards ${leg.direction||leg.to}.`,{station:leg.from,lineId:leg.lineId,direction:leg.direction||leg.to,operator:leg.operator});
   add('ride',hi?`${leg.to} स्टेशन पर उतरें`:'Ride to your alighting station',hi?`${leg.stations.slice(1).join(' → ')}`:`${leg.stations.slice(1).join(' → ')}`,{station:leg.to,lineId:leg.lineId});
  }else{
   const t=part.transfer;
   if(t.type==='branch-change'){
    add('branch-change',hi?`${t.station} पर शाखा बदलें`:`Change branch at ${t.station}`,hi?`${t.fromLineName||t.fromLineId} से उतरकर ${t.toLineName||t.toLineId} शाखा के संकेत देखें।`:`Change from ${t.fromLineName||t.fromLineId} to ${t.toLineName||t.toLineId} at this station. Follow the branch signs.`,{station:t.station,fromLineId:t.fromLineId,toLineId:t.toLineId});
   }else if(t.type==='walkway'){
    add('walk-transfer',hi?'पैदल चलकर अगली मेट्रो तक जाएँ':'Use the walking connection to the next line',hi?`${t.fromStation} से ${t.toStation} स्टेशन तक पैदल जाएँ। स्टेशन के संकेत देखें।`:`Walk from ${t.fromStation} to ${t.toStation}. ${t.walkDescriptionEn||t.walkDescription||'Follow station interchange signs.'}`,{fromStation:t.fromStation,toStation:t.toStation,fromLineId:t.fromLineId,toLineId:t.toLineId});
   }else{
    add('interchange',hi?`${t.station} पर मेट्रो बदलें`:`Change line at ${t.station}`,hi?`${t.fromLineName||t.fromLineId} से उतरें। फिर ${t.toLineName||t.toLineId} लाइन के संकेत देखें।`:`Alight from ${t.fromLineName||t.fromLineId} and follow signs for ${t.toLineName||t.toLineId}.`,{station:t.station,fromLineId:t.fromLineId,toLineId:t.toLineId});
   }
  }
 }
 const last=[...route.parts].reverse().find(p=>p.type==='leg')?.leg;
 if(last)add('arrival',hi?'आप पहुँच गए':'Arrive at destination',hi?`आपका उतरने वाला स्टेशन ${last.to} है।`:`Your destination is ${last.to}.`,{station:last.to});
 return steps;
}

/** Return station targets grounded in a generated guidance step. */
export function getGuidanceStepMapTargets(step){
 if(!step||typeof step!=='object')return [];
 const values=step.type==='walk-transfer'?[step.fromStation,step.toStation]:[step.station];
 return [...new Set(values.filter(v=>typeof v==='string'&&v.trim()).map(v=>v.trim()))];
}

/** Clamp a requested active step index to the available guidance range. */
export function clampGuidanceStepIndex(index,steps){
 if(!Array.isArray(steps)||!steps.length)return 0;
 const n=Number.isInteger(index)?index:0;
 return Math.max(0,Math.min(n,steps.length-1));
}
