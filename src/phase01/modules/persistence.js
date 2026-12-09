T.persistence = (() => {
 const key='tombola-architecture-v1',format='TOMBOLA_BACKUP';
 function encode(state){if(!T.model.valid(state))throw Error('Stato non valido');return JSON.stringify({format,version:2,state},null,2)}
 function decode(raw){try{const data=JSON.parse(raw);if(!T.model.keys(data,['format','version','state'])||data.format!==format)throw Error();if(data.version===1)return {ok:true,state:T.model.migrateV1(data.state),migrated:true};if(data.version!==2||!T.model.valid(data.state))throw Error();return {ok:true,state:data.state}}catch(_){return {ok:false,invalid:true,error:'Backup non valido, con cartelle non migrabili o versione non supportata.'}}}
 function save(storage,state){try{const data=encode(state);storage.setItem(key,data);if(storage.getItem(key)!==data)throw Error();return {ok:true}}catch(_){return {ok:false,error:'Salvataggio locale non disponibile. Usa un backup JSON.'}}}
 function load(storage){try{const data=storage.getItem(key);return data===null?{ok:true,state:null}:decode(data)}catch(_){return {ok:false,error:'Lettura del salvataggio locale non disponibile.'}}}
 return {encode,decode,save,load};
})();
