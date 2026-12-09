T.persistence = (() => {
  const key = 'tombola-architecture-v1', format = 'TOMBOLA_BACKUP';
  function encode(state) { if (!T.model.valid(state)) throw new Error('Stato non valido'); return JSON.stringify({format,version:1,state},null,2); }
  function decode(raw) {
    try { const data = JSON.parse(raw); if (!T.model.keys(data,['format','version','state']) || data.format !== format || data.version !== 1 || !T.model.valid(data.state)) return {ok:false,error:'Backup non valido o versione non supportata.'}; return {ok:true,state:data.state}; }
    catch (_) { return {ok:false,error:'Backup non valido o versione non supportata.'}; }
  }
  function save(storage,state) { try { const data=encode(state); storage.setItem(key,data); if (storage.getItem(key)!==data) throw Error(); return {ok:true}; } catch (_) { return {ok:false,error:'Salvataggio locale non disponibile. Usa un backup JSON.'}; } }
  function load(storage) { try { const data=storage.getItem(key); return data === null ? {ok:true,state:null} : decode(data); } catch (_) { return {ok:false,error:'Lettura del salvataggio locale non disponibile.'}; } }
  // Migrations will be explicit version-to-version transformations, never implicit guesses.
  return {encode,decode,save,load};
})();
