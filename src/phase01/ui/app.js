T.app = (() => {
 const $=id=>document.getElementById(id);
 const sections={preparazione:['Preparazione','Genera e consulta le cartelle. La stampa sarà disponibile nella fase successiva.'],premi:['Premi','La configurazione dei premi sarà disponibile in una fase successiva.'],partita:['Partita','Il motore di gioco sarà disponibile in una fase successiva.'],tabellone:['Tabellone','Apri la finestra pubblica e spostala manualmente sul secondo schermo.'],storico:['Storico','Lo storico delle partite sarà disponibile in una fase successiva.'],impostazioni:['Impostazioni','Le impostazioni saranno disponibili in una fase successiva.']};
 function start(){
  if(location.hash==='#tabellone'){
   $('organizer').hidden=true;$('public-board').hidden=false;
   T.boardLink.boardSide(window, state=>{const box=$('board-content');box.replaceChildren();const label=document.createElement('p');label.textContent=state.paused?'In pausa':'Tabellone pubblico';box.append(label);const last=document.createElement('p');last.className='last';last.textContent=state.draws.length?String(state.draws[state.draws.length-1]):'—';box.append(last);const count=document.createElement('p');count.textContent=state.draws.length+' / 90 estratti · Vincite confermate: '+state.confirmedCount;box.append(count);const grid=document.createElement('div');grid.className='grid';for(let n=1;n<=90;n++){let cell=document.createElement('span');cell.className='number'+(state.draws.includes(n)?' drawn':'')+(state.draws[state.draws.length-1]===n?' latest':'');cell.textContent=String(n);grid.append(cell)}box.append(grid)},msg=>{$('board-status').textContent=msg});
   $('fullscreen').onclick=()=>{if(document.fullscreenElement){document.exitFullscreen().catch(()=>{$('board-status').textContent='Impossibile uscire dallo schermo intero.'});}else if(document.documentElement.requestFullscreen){document.documentElement.requestFullscreen().catch(()=>{$('board-status').textContent='Schermo intero non disponibile.'});}else $('board-status').textContent='Schermo intero non disponibile.'};return;
  }
  let storage=null,loaded={ok:false,error:'Salvataggio locale non disponibile. Usa un backup JSON.'};
  try{storage=window.localStorage;loaded=T.persistence.load(storage);}catch(_){}
  const store=T.store.create(loaded.ok && loaded.state ? loaded.state : T.model.initial());
  let recoveryNeeded=!!loaded.invalid;
  $('storage-status').textContent=loaded.ok ? 'Salvataggio locale disponibile solo per questo profilo; la persistenza non è garantita.' : loaded.error;
  const link=T.boardLink.consoleSide(window,store,msg=>{$('notice').textContent=msg});
  const preparation=T.preparation.create(store,msg=>{$('notice').textContent=msg},()=>!recoveryNeeded);
  store.subscribe(()=>{const result=T.persistence.save(storage,store.get());$('storage-status').textContent=result.ok?'Salvataggio locale riuscito; esporta un backup per il recupero portabile.':result.error;});
  function show(name){const item=sections[name];if(!item)return;$('section-title').textContent=item[0];$('section-description').textContent=item[1];document.querySelectorAll('[data-section]').forEach(b=>{if(b.dataset.section===name)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});let old=$('open-board');if(old)old.remove();let prep=$('preparation-ui');if(prep)prep.remove();if(name==='preparazione'){prep=document.createElement('div');prep.id='preparation-ui';$('content').append(prep);preparation.render(prep)}if(name==='tabellone'){let b=document.createElement('button');b.id='open-board';b.textContent='Apri tabellone pubblico';b.onclick=()=>link.open();$('content').append(b)}}
  document.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>show(b.dataset.section));show('preparazione');
  $('export').onclick=()=>{try{const url=URL.createObjectURL(new Blob([T.persistence.encode(store.get())],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='TOMBOLA_backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}catch(_){$('notice').textContent='Impossibile esportare il backup.'}};
  $('import').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;try{if(file.size>5000000)throw Error();const result=T.persistence.decode(await file.text());if(!result.ok){$('notice').textContent=result.error;return}if(!confirm('Sostituire lo stato corrente con il backup selezionato?'))return;if(!store.replace(result.state))throw Error();recoveryNeeded=false;const prep=$('preparation-ui');if(prep)preparation.render(prep);$('notice').textContent='Backup importato.'}catch(_){$('notice').textContent='Backup non valido o impossibile da leggere: stato invariato.'}};
 }
 return {start};
})();
