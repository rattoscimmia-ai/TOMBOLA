/* Generazione e validazione autonome. rng(n) restituisce un intero in [0,n). */
T.cards = (() => {
 const bounds=[[1,9],[10,19],[20,29],[30,39],[40,49],[50,59],[60,69],[70,79],[80,90]];
 const id=n=>String(n).padStart(3,'0');
 function shuffle(a,rng){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rng(i+1);if(!Number.isInteger(j)||j<0||j>i)throw Error('Fonte casuale non valida.');[a[i],a[j]]=[a[j],a[i]]}return a;}
 function secureRng(n){if(!globalThis.crypto || !globalThis.crypto.getRandomValues)throw Error('Fonte casuale sicura non disponibile nel browser.');const limit=Math.floor(4294967296/n)*n;let a=new Uint32Array(1);for(let tries=0;tries<128;tries++){try{globalThis.crypto.getRandomValues(a)}catch(_){throw Error('Fonte casuale sicura non disponibile nel browser.')}if(a[0]<limit)return a[0]%n}throw Error('Fonte casuale non disponibile.');}
 function validCard(grid){
  if(!Array.isArray(grid)||grid.length!==3||grid.some(r=>!Array.isArray(r)||r.length!==9))return false;
  const seen=new Set();for(let r=0;r<3;r++){let count=0;for(let c=0;c<9;c++){const n=grid[r][c];if(n===null)continue;if(!Number.isInteger(n)||n<bounds[c][0]||n>bounds[c][1]||seen.has(n))return false;seen.add(n);count++}if(count!==5)return false}
  for(let c=0;c<9;c++){let prev=0,count=0;for(let r=0;r<3;r++){const n=grid[r][c];if(n!==null){if(n<=prev)return false;prev=n;count++}}if(count<1||count>3)return false}return seen.size===15;
 }
 function signature(grid){return grid.flat().filter(n=>n!==null).sort((a,b)=>a-b).join(',');}
 function validSeries(grids){if(!Array.isArray(grids)||grids.length!==6||!grids.every(validCard))return false;const all=grids.flat(2).filter(n=>n!==null);return all.length===90&&new Set(all).size===90&&all.every(n=>n>=1&&n<=90);}
 function uniqueCards(cards){if(!Array.isArray(cards))return false;const seen=new Set();for(const c of cards){if(!c||!validCard(c.grid))return false;const sig=signature(c.grid);if(seen.has(sig))return false;seen.add(sig)}return true;}
 function validSet(series,cards,requested){
  if(!Array.isArray(series)||!Array.isArray(cards)||!Number.isSafeInteger(requested)||requested<0||cards.length!==series.length*6||requested>cards.length||series.length!==Math.ceil(requested/6))return false;
  const sigs=new Set();for(let i=0;i<series.length;i++){
   const s=series[i], ids=Array.from({length:6},(_,j)=>id(i*6+j+1));
   if(!s||Object.keys(s).sort().join(',')!=='cardIds,id'||s.id!=='S'+id(i+1)||!Array.isArray(s.cardIds)||s.cardIds.length!==6||s.cardIds.some((v,j)=>v!==ids[j]))return false;
   const group=[];for(let j=0;j<6;j++){const idx=i*6+j,c=cards[idx];if(!c||Object.keys(c).sort().join(',')!=='grid,id,seriesId,status'||c.id!==ids[j]||c.seriesId!==s.id||!['riserva','attiva','disattivata'].includes(c.status)||(idx<requested?c.status==='riserva':c.status!=='riserva')||!validCard(c.grid))return false;let sig=signature(c.grid);if(sigs.has(sig))return false;sigs.add(sig);group.push(c.grid)}if(!validSeries(group))return false;
  }return true;
 }
 // Max flow distributes 36 extra positions: each column's quota, each card needs 6.
 function counts(rng){
  const size=17, source=15,sink=16,g=Array.from({length:size},()=>[]);
  function edge(a,b,cap){const x={to:b,cap,rev:g[b].length,initial:cap},y={to:a,cap:0,rev:g[a].length,initial:0};g[a].push(x);g[b].push(y)}
  for(const c of shuffle([0,1,2,3,4,5,6,7,8],rng))edge(source,c,bounds[c][1]-bounds[c][0]+1-6);
  const links=Array.from({length:9},()=>Array(6));for(let c=0;c<9;c++)for(const k of shuffle([0,1,2,3,4,5],rng)){links[c][k]=g[c].length;edge(c,9+k,2)}
  for(let k=0;k<6;k++)edge(9+k,sink,6);
  let total=0;while(total<36){let q=[source],prev=Array(size).fill(null);prev[source]=[-1,-1];for(let h=0;h<q.length&&!prev[sink];h++){let u=q[h];for(let i=0;i<g[u].length;i++){let e=g[u][i];if(e.cap>0&&!prev[e.to]){prev[e.to]=[u,i];q.push(e.to)}}}if(!prev[sink])throw Error('Impossibile distribuire i numeri nella serie.');let add=Infinity;for(let v=sink;v!==source;){let [u,i]=prev[v];add=Math.min(add,g[u][i].cap);v=u}for(let v=sink;v!==source;){let [u,i]=prev[v],e=g[u][i];e.cap-=add;g[v][e.rev].cap+=add;v=u}total+=add}
  return Array.from({length:6},(_,k)=>Array.from({length:9},(_,c)=>1+2-g[c][links[c][k]].cap));
 }
 function rowMasks(count,rng){
  const remaining=[5,5,5], masks=Array(9);let steps=0;
  function solve(col){if(++steps>100000)throw Error('Limite di ricerca della griglia raggiunto.');if(col===9)return remaining.every(x=>x===0);const options=count[col]===1?[1,2,4]:count[col]===2?[3,5,6]:[7];for(const m of shuffle(options,rng)){let good=true;for(let r=0;r<3;r++)if((m>>r&1)&&remaining[r]===0)good=false;if(!good)continue;for(let r=0;r<3;r++)if(m>>r&1)remaining[r]--;if(solve(col+1)){masks[col]=m;return true}for(let r=0;r<3;r++)if(m>>r&1)remaining[r]++}return false}
  if(!solve(0))throw Error('Impossibile disporre le righe.');return masks;
 }
 function generateSeries(rng){
  const cnt=counts(rng), masks=cnt.map(c=>rowMasks(c,rng)),grids=Array.from({length:6},()=>Array.from({length:3},()=>Array(9).fill(null)));
  for(let col=0;col<9;col++){let nums=shuffle(Array.from({length:bounds[col][1]-bounds[col][0]+1},(_,i)=>bounds[col][0]+i),rng),at=0;for(let k=0;k<6;k++){let part=nums.slice(at,at+cnt[k][col]).sort((a,b)=>a-b);at+=part.length;for(let row=0;row<3;row++)if(masks[k][col]>>row&1)grids[k][row][col]=part.shift()}}
  if(!validSeries(grids))throw Error('Validazione interna della serie fallita.');return grids;
 }
 function emit(state,quantity,rng=secureRng){
  if(!Number.isSafeInteger(quantity)||quantity<1)throw Error('Inserisci una quantità intera positiva valida.');if(quantity>1000)throw Error('Per proteggere il browser, emetti al massimo 1.000 cartelle per operazione. Ripeti con altre operazioni.');if(!T.model.valid(state))throw Error('Stato non valido.');if(state.game!==null)throw Error('Modifiche bloccate: è presente una partita.');if(!Number.isSafeInteger(state.requestedTotal+quantity))throw Error('Quantità totale non rappresentabile.');
  const reserve=state.cards.length-state.requestedTotal, newSeries=Math.ceil(Math.max(0,quantity-reserve)/6);const currentBytes=T.persistence.byteLength(T.persistence.encode(state));const estimate=currentBytes+newSeries*(6*700+350);if(estimate>T.persistence.maxBytes)throw Error('Operazione sospesa: il backup potrebbe superare il limite di importazione. Esporta il backup e conserva lo stato attuale.');
  const next=JSON.parse(JSON.stringify(state)),existing=new Set(next.cards.map(c=>signature(c.grid)));let needed=quantity;
  for(const c of next.cards)if(needed && c.status==='riserva'){c.status='attiva';needed--}
  while(needed>0){let grids=null;for(let attempt=0;attempt<32;attempt++){const candidate=generateSeries(rng), signatures=candidate.map(signature);if(new Set(signatures).size===6&&signatures.every(s=>!existing.has(s))){grids=candidate;break}}if(!grids)throw Error('Impossibile creare una serie univoca dopo 32 tentativi.');const sid='S'+id(next.series.length+1),cardIds=[];for(const grid of grids){const cid=id(next.cards.length+1);cardIds.push(cid);existing.add(signature(grid));next.cards.push({id:cid,seriesId:sid,status:needed>0?'attiva':'riserva',grid});if(needed>0)needed--}next.series.push({id:sid,cardIds})}
  next.requestedTotal+=quantity;if(!T.model.valid(next))throw Error('Validazione del set fallita: nessuna modifica applicata.');if(T.persistence.byteLength(T.persistence.encode(next))>T.persistence.maxBytes)throw Error('Il backup supererebbe il limite di importazione: nessuna modifica applicata.');return next;
 }
 function setStatus(state,cardId,status){if(!T.model.valid(state))throw Error('Stato non valido.');if(state.game!==null)throw Error('Modifiche bloccate: è presente una partita.');if(!['attiva','disattivata'].includes(status))throw Error('Stato non valido.');const next=JSON.parse(JSON.stringify(state)),c=next.cards.find(x=>x.id===cardId);if(!c||c.status==='riserva')throw Error('Cartella emessa non trovata.');c.status=status;if(!T.model.valid(next))throw Error('Stato non valido.');return next;}
 return {validCard,validSeries,validSet,uniqueCards,signature,generateSeries,emit,setStatus,secureRng,id};
})();
