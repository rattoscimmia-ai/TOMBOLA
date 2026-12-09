T.print = (()=>{
 const perSheet=3;
 function show(cards,ids){
  const set=new Set(ids),chosen=cards.filter(c=>set.has(c.id)&&c.status!=='riserva');
  if(!chosen.length)throw Error('Seleziona almeno una cartella emessa.');
  const area=document.getElementById('printarea');area.replaceChildren();const logo=document.querySelector('header .logo').src;
  for(let start=0;start<chosen.length;start+=perSheet){
   const page=document.createElement('div');page.className='sheet';
   for(const card of chosen.slice(start,start+perSheet)){
    const article=document.createElement('article');article.className='ticket';
    const header=document.createElement('div');header.className='ticket-header';
    const img=document.createElement('img');img.src=logo;img.alt='Bioggio Pharma Manufacture';
    const title=document.createElement('h2');title.textContent='TOMBOLA';
    const id=document.createElement('p');id.textContent='Cartella '+card.id;
    header.append(img,title,id);
    const grid=document.createElement('div');grid.className='ticket-grid';
    for(const row of card.grid)for(const n of row){const cell=document.createElement('span');cell.className=n===null?'empty':'filled';cell.textContent=n===null?'':String(n);grid.append(cell)}
    article.append(header,grid);page.append(article);
   }
   area.append(page);
  }
  window.print();
 }
 return {show,perSheet};
})();
