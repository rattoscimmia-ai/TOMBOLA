/* Stato privato v2: cartelle e serie sono validate matematicamente. */
T.model = (() => {
 const keys=T.legacyModel.keys, draws=T.legacyModel.draws;
 function initial(){return {schemaVersion:2,event:{name:''},series:[],cards:[],requestedTotal:0,game:null,prizes:[],settings:{sound:false,voice:false},history:[]};}
 function valid(s){
  if(!keys(s,['schemaVersion','event','series','cards','requestedTotal','game','prizes','settings','history'])||s.schemaVersion!==2||!T.cards.validSet(s.series,s.cards,s.requestedTotal))return false;
  // Riusa il validatore strutturale v1 per campi comuni senza modificarne i dati.
  const legacy={schemaVersion:1,event:s.event,series:s.series,cards:s.cards.map(c=>({id:c.id,seriesId:c.seriesId,active:c.status==='attiva',grid:c.grid})),game:s.game,prizes:s.prizes,settings:s.settings,history:s.history};
  return T.legacyModel.valid(legacy);
 }
 function migrateV1(s){if(!T.legacyModel.valid(s)||s.cards.length||s.series.length)throw Error('Backup Fase 01 con cartelle non migrabile automaticamente.');const next={...s,schemaVersion:2,requestedTotal:0};if(!valid(next))throw Error('Backup Fase 01 non valido.');return next;}
 return {initial,valid,keys,draws,migrateV1};
})();
