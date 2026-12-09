/* Stato privato v3: provenienza esplicita delle partite delle versioni precedenti. */
T.modelV3 = (() => {
 const keys=T.legacyModel.keys, draws=T.legacyModel.draws;
 function initial(){return {schemaVersion:3,event:{name:''},series:[],cards:[],requestedTotal:0,game:null,gameOrigin:null,prizes:[],settings:{sound:false,voice:false},history:[]};}
 function validV2(s){
  if(!keys(s,['schemaVersion','event','series','cards','requestedTotal','game','prizes','settings','history'])||s.schemaVersion!==2||!T.cards.validSet(s.series,s.cards,s.requestedTotal))return false;
  const legacy={schemaVersion:1,event:s.event,series:s.series,cards:s.cards.map(c=>({id:c.id,seriesId:c.seriesId,active:c.status==='attiva',grid:c.grid})),game:s.game,prizes:s.prizes,settings:s.settings,history:s.history};
  return T.legacyModel.valid(legacy);
 }
 function valid(s){if(!keys(s,['schemaVersion','event','series','cards','requestedTotal','game','gameOrigin','prizes','settings','history'])||s.schemaVersion!==3)return false;if(s.game===null ? s.gameOrigin!==null : !['fase01-demo','non-determinata'].includes(s.gameOrigin))return false;const {gameOrigin,...base}=s;return validV2({...base,schemaVersion:2});}
 function migrateV1(s){if(!T.legacyModel.valid(s)||s.cards.length||s.series.length)throw Error('Backup Fase 01 con cartelle non migrabile automaticamente.');const next={...s,schemaVersion:3,requestedTotal:0,gameOrigin:s.game===null?null:'fase01-demo'};if(!valid(next))throw Error('Backup Fase 01 non valido.');return next;}
 function migrateV2(s){if(!validV2(s))throw Error('Backup Fase 02 non valido.');const next={...s,schemaVersion:3,gameOrigin:s.game===null?null:'non-determinata'};if(!valid(next))throw Error('Backup Fase 02 non valido.');return next;}
 function clearBlockedGame(s){if(!valid(s)||s.game===null||!['fase01-demo','non-determinata'].includes(s.gameOrigin))throw Error('Nessuna partita da azzerare.');return {...s,game:null,gameOrigin:null};}
 return {initial,valid,keys,draws,migrateV1,migrateV2,clearBlockedGame};
})();
