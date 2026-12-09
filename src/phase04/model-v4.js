/* Schema 4: estende i dati collaudati senza perdere i backup delle fasi precedenti. */
T.modelV4 = (()=>{
 const old=T.modelV3, keys=old.keys, draws=old.draws;
 const clone=x=>JSON.parse(JSON.stringify(x));
 function initial(){return {...old.initial(),schemaVersion:4,session:null,details:[],archives:[]};}
 const detail=d=>keys(d,['id','description','image'])&&typeof d.id==='string'&&typeof d.description==='string'&&d.description.length<=1000&&(d.image===null||(typeof d.image==='string'&&d.image.length<=1500000&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]*={0,2}$/.test(d.image)));
 function valid(s){try{
  if(!keys(s,['schemaVersion','event','series','cards','requestedTotal','game','gameOrigin','prizes','settings','history','session','details','archives'])||s.schemaVersion!==4||!Array.isArray(s.details)||!s.details.every(detail)||new Set(s.details.map(x=>x.id)).size!==s.details.length||!Array.isArray(s.archives))return false;
  let {session,details,archives,...base}=s;base.schemaVersion=3;if(!old.valid(base))return false;
  if(details.some(d=>!s.prizes.some(p=>p.id===d.id)))return false;
  const validSession=q=>keys(q,['mode','cardIds','prizes','stage','pending','ended'])&&['fisica','digitale'].includes(q.mode)&&Array.isArray(q.cardIds)&&new Set(q.cardIds).size===q.cardIds.length&&q.cardIds.every(id=>typeof id==='string'&&s.cards.some(c=>c.id===id))&&Array.isArray(q.prizes)&&q.prizes.every(p=>keys(p,['id','category','name','description','image'])&&typeof p.id==='string'&&['ambo','terno','quaterna','cinquina','tombola','tombolino'].includes(p.category)&&typeof p.name==='string'&&detail({id:p.id,description:p.description,image:p.image}))&&Number.isInteger(q.stage)&&q.stage>=0&&q.stage<=q.prizes.length&&typeof q.pending==='boolean'&&typeof q.ended==='boolean';
  const categories=['ambo','terno','quaterna','cinquina','tombola','tombolino'];
  function validMatch(g,q){if(!g||!validSession(q)||q.cardIds.length===0||q.prizes.length===0||new Set(q.prizes.map(p=>p.id)).size!==q.prizes.length||new Set(q.prizes.map(p=>p.category)).size!==q.prizes.length)return false;let order=q.prizes.map(p=>categories.indexOf(p.category));if(order.some((v,i)=>i>0&&order[i-1]>=v)||q.prizes.some(p=>p.category==='tombolino')&&!q.prizes.some(p=>p.category==='tombola'))return false;if(q.pending&&(q.ended||!g.draws.length||q.stage>=q.prizes.length))return false;if(!Array.isArray(g.wins)||g.wins.some(w=>!w.confirmed||w.drawIndex<1||w.drawIndex>g.draws.length||!q.cardIds.includes(w.cardId)||!q.prizes.some(p=>p.id===w.prizeId)))return false;if(q.prizes.slice(0,q.stage).some(p=>!g.wins.some(w=>w.confirmed&&w.prizeId===p.id)))return false;if(g.wins.some(w=>q.prizes.findIndex(p=>p.id===w.prizeId)>q.stage))return false;let signatures=g.wins.map(w=>w.cardId+'|'+w.prizeId);if(new Set(signatures).size!==signatures.length)return false;if(T.game){for(const w of g.wins){let stage=q.prizes.findIndex(p=>p.id===w.prizeId);let probe={...s,game:{...g,draws:g.draws.slice(0,w.drawIndex),wins:g.wins.filter(x=>x.drawIndex<w.drawIndex)},session:{...q,stage}};if(!T.game.candidates(probe).some(c=>c.cardId===w.cardId))return false}if(q.pending&&!T.game.candidates({...s,game:g,session:q}).length)return false}return true}
  if(session!==null&&(!s.game||!validMatch(s.game,session)||s.cards.filter(c=>c.status==='attiva').map(c=>c.id).join('|')!==session.cardIds.join('|')))return false;
  if(!archives.every(a=>keys(a,['game','session'])&&a.session&&a.session.ended&&validMatch(a.game,a.session)&&old.valid({...base,game:a.game,gameOrigin:'non-determinata',history:[]})))return false;
  return true;
 }catch(_){return false}}
 function fromV3(s){if(!old.valid(s))throw Error('Backup precedente non valido.');let n={...clone(s),schemaVersion:4,session:null,details:[],archives:[]};if(!valid(n))throw Error('Migrazione non valida.');return n;}
 function migrateV1(s){return fromV3(old.migrateV1(s));}function migrateV2(s){return fromV3(old.migrateV2(s));}function migrateV3(s){return fromV3(s);}
 function clearBlockedGame(s){if(!valid(s)||s.session!==null||!s.game)throw Error('Nessuna partita precedente da azzerare.');return {...s,game:null,gameOrigin:null};}
 return {initial,valid,keys,draws,migrateV1,migrateV2,migrateV3,clearBlockedGame};
})();
