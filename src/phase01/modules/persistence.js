T.persistence = (() => {
 const key='tombola-architecture-v1',format='TOMBOLA_BACKUP', maxBytes=5000000;
 function byteLength(text){let n=0;for(let i=0;i<text.length;i++){let c=text.charCodeAt(i);if(c<128)n++;else if(c<2048)n+=2;else if(c>=0xd800&&c<=0xdbff&&i+1<text.length&&text.charCodeAt(i+1)>=0xdc00&&text.charCodeAt(i+1)<=0xdfff){n+=4;i++}else n+=3}return n;}
 function encode(state){if(!T.model.valid(state))throw Error('Stato non valido');return JSON.stringify({format,version:3,state},null,2)}
 function decode(raw){try{if(typeof raw!=='string'||byteLength(raw)>maxBytes)throw Error();const data=JSON.parse(raw);if(!T.model.keys(data,['format','version','state'])||data.format!==format)throw Error();let state,migrated=false;if(data.version===1){state=T.model.migrateV1(data.state);migrated=true}else if(data.version===2){state=T.model.migrateV2(data.state);migrated=true}else if(data.version===3&&T.model.valid(data.state))state=data.state;else throw Error();if(byteLength(encode(state))>maxBytes)throw Error();return {ok:true,state,migrated}}catch(_){return {ok:false,invalid:true,error:'Backup non valido, troppo grande, con cartelle non migrabili o versione non supportata.'}}}
 function save(storage,state){try{const data=encode(state);if(byteLength(data)>maxBytes)throw Error();storage.setItem(key,data);if(storage.getItem(key)!==data)throw Error();return {ok:true}}catch(_){return {ok:false,error:'Salvataggio locale non disponibile. Usa un backup JSON.'}}}
 function load(storage){try{const data=storage.getItem(key);if(data===null)return {ok:true,state:null};const result=decode(data);if(!result.ok)result.raw=data;return result}catch(_){return {ok:false,error:'Lettura del salvataggio locale non disponibile.'}}}
 return {encode,decode,save,load,byteLength,maxBytes};
})();
