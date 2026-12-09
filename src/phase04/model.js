/* Schema 5: copie storiche indipendenti dal set di cartelle corrente. */
T.model=(()=>{
 const old=T.modelV4,keys=old.keys,draws=old.draws,copy=x=>JSON.parse(JSON.stringify(x));
 function initial(){return {...old.initial(),schemaVersion:5,availability:[],matchMeta:null};}
 function snapshot(s){return {cards:copy(s.cards),series:copy(s.series),requestedTotal:s.requestedTotal,prizes:copy(s.prizes)};}
 function valid(s){try{
  if(!keys(s,['schemaVersion','event','series','cards','requestedTotal','game','gameOrigin','prizes','settings','history','session','details','archives','availability','matchMeta'])||s.schemaVersion!==5||!Array.isArray(s.availability)||!Array.isArray(s.archives))return false;
  if(!s.availability.every(a=>keys(a,['id','mode','count'])&&typeof a.id==='string'&&['unico','limitato','illimitato'].includes(a.mode)&&(a.mode==='limitato'?Number.isSafeInteger(a.count)&&a.count>0:a.count===null))||new Set(s.availability.map(a=>a.id)).size!==s.availability.length||s.availability.some(a=>!s.prizes.some(p=>p.id===a.id)))return false;
  const {availability,matchMeta,...v4}=s;v4.schemaVersion=4;v4.archives=[];if(!old.valid(v4))return false;
  if(s.session===null ? matchMeta!==null : !validMeta(matchMeta,s.game,s.session))return false;
  for(const a of s.archives){if(!keys(a,['game','session','snapshot','meta'])||!keys(a.snapshot,['cards','series','requestedTotal','prizes']))return false;const snap={...v4,...a.snapshot,details:[],game:a.game,gameOrigin:'non-determinata',session:a.session,archives:[]};if(!old.valid(snap)||!a.session.ended||!validMeta(a.meta,a.game,a.session))return false;}
  return true;
 }catch(_){return false}}
 function validMeta(m,g,q){
  if(!keys(m,['availability','events','tie','unassigned'])||!Array.isArray(m.availability)||!Array.isArray(m.events)||!(m.unassigned===null||typeof m.unassigned==='string'))return false;
  if(m.availability.length!==q.prizes.length||!m.availability.every((a,i)=>keys(a,['id','mode','count'])&&a.id===q.prizes[i].id&&['unico','limitato','illimitato'].includes(a.mode)&&(a.mode==='limitato'?Number.isSafeInteger(a.count)&&a.count>0:a.count===null)))return false;
  if(!m.events.every(e=>keys(e,['prizeId','drawIndex','validated','assigned','method','capacity'])&&q.prizes.some(p=>p.id===e.prizeId)&&Number.isInteger(e.drawIndex)&&e.drawIndex>0&&e.drawIndex<=g.draws.length&&Array.isArray(e.validated)&&new Set(e.validated).size===e.validated.length&&e.validated.every(id=>g.wins.some(w=>w.confirmed&&w.prizeId===e.prizeId&&w.cardId===id&&w.drawIndex===e.drawIndex))&&Array.isArray(e.assigned)&&new Set(e.assigned).size===e.assigned.length&&e.assigned.every(id=>e.validated.includes(id))&&['diretta','digitale','manuale','storica'].includes(e.method)&&(e.capacity===null||Number.isSafeInteger(e.capacity)&&e.capacity>0)&&(e.capacity===null||e.assigned.length<=e.capacity)))return false;
  if(m.tie!==null){const t=m.tie;if(!keys(t,['prizeId','drawIndex','eligible','slots','method','result'])||!q.pending||q.ended||q.prizes[q.stage]?.id!==t.prizeId||t.drawIndex!==g.draws.length||!Array.isArray(t.eligible)||new Set(t.eligible).size!==t.eligible.length||!t.eligible.every(id=>g.wins.some(w=>w.confirmed&&w.prizeId===t.prizeId&&w.cardId===id&&w.drawIndex===t.drawIndex))||!Number.isSafeInteger(t.slots)||t.slots<1||t.eligible.length<=t.slots||![null,'digitale','manuale'].includes(t.method)||(t.result===null)!==(t.method===null))return false;if(t.result!==null&&(!Array.isArray(t.result)||t.result.length!==t.slots||new Set(t.result).size!==t.result.length||!t.result.every(id=>t.eligible.includes(id))))return false;}
  return true;
 }
 function fromV4(s){if(!old.valid(s))throw Error('Backup precedente non valido.');const availability=s.prizes.map(p=>({id:p.id,mode:'illimitato',count:null}));const meta=(game,session)=>({availability:session.prizes.map(p=>({id:p.id,mode:'illimitato',count:null})),events:session.prizes.slice(0,session.stage).map(p=>{const wins=game.wins.filter(w=>w.confirmed&&w.prizeId===p.id);return {prizeId:p.id,drawIndex:wins[0].drawIndex,validated:wins.map(w=>w.cardId),assigned:wins.map(w=>w.cardId),method:'storica',capacity:null}}),tie:null,unassigned:null});const snap=snapshot(s);let n={...copy(s),schemaVersion:5,availability,matchMeta:s.session?meta(s.game,s.session):null,archives:s.archives.map(a=>({...a,snapshot:copy(snap),meta:meta(a.game,a.session)}))};if(!valid(n))throw Error('Migrazione non valida.');return n;}
 function migrateV1(s){return fromV4(old.migrateV1(s))}function migrateV2(s){return fromV4(old.migrateV2(s))}function migrateV3(s){return fromV4(old.migrateV3(s))}function migrateV4(s){return fromV4(s)}
 function clearBlockedGame(s){if(!valid(s)||s.session!==null||!s.game)throw Error('Nessuna partita precedente da azzerare.');return {...s,game:null,gameOrigin:null};}
 function clearCards(s){if(!valid(s))throw Error('Stato non valido.');if(s.game!==null)throw Error('Archivia prima la partita corrente.');let n=copy(s);n.cards=[];n.series=[];n.requestedTotal=0;if(!valid(n))throw Error('Impossibile conservare lo storico.');return n;}
 return {initial,valid,keys,draws,migrateV1,migrateV2,migrateV3,migrateV4,clearBlockedGame,clearCards,snapshot};
})();
