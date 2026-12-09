/* La console è autorevole. Il tabellone può essere riconnesso con una nuova finestra. */
T.boardLink = (() => {
 function consoleSide(win,store,onStatus) {
  let child=null, last=0, revision=0, connected=false;
  function send(){if(child && !child.closed){try{child.postMessage(T.protocol.snapshot(store.get(),revision),'*')}catch(_){connected=false;onStatus('Collegamento al tabellone non disponibile. Riaprilo dalla console.')}}}
  function receive(e){if (!child || e.source!==child || !T.protocol.valid(e.data) || e.data.type!=='hello') return; last=Date.now(); connected=true; onStatus('Tabellone collegato.'); send();}
  win.addEventListener('message',receive);
  store.subscribe(()=>{revision++;send();});
  win.setInterval(()=>{if(child && (child.closed || (connected && Date.now()-last>6000))){connected=false;onStatus('Tabellone chiuso o scollegato. Riaprilo dalla console.');}},1000);
  return {open(){ if(child && !child.closed && connected){child.focus();send();return;} child=win.open(win.location.href.split('#')[0]+'#tabellone','_blank','popup,width=1200,height=800');connected=false;if(!child){onStatus('Apertura bloccata. La console resta disponibile.');return;}onStatus('In attesa del collegamento…');win.setTimeout(()=>{if(!connected)onStatus('Tabellone non collegato. Verifica la finestra.');},5000); }};
 }
 function boardSide(win,render,onStatus) {
  const parent=win.opener; let seen=-1,last=0;
  function hello(){if(parent && !parent.closed)parent.postMessage(T.protocol.hello(),'*');else onStatus('Console non disponibile. Riapri il tabellone dalla console.');}
  win.addEventListener('message',e=>{const m=e.data;if(!parent || e.source!==parent || !T.protocol.valid(m) || m.type!=='snapshot' || m.revision<seen)return;last=Date.now();onStatus('Collegato alla console.');if(m.revision===seen)return;seen=m.revision;render(m.publicState);});
  hello();win.setInterval(()=>{hello();if(last && Date.now()-last>6000)onStatus('Collegamento interrotto. Riapri il tabellone dalla console.');},2000);
 }
 return {consoleSide,boardSide};
})();
