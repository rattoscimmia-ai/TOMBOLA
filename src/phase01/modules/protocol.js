T.protocol = (() => {
 const channel='TOMBOLA_BOARD',version=2;
 function project(state){if(!T.model.valid(state))throw Error('Stato non valido');const game=state.game,session=state.session,p=session?T.game.current(state):null;return {draws:game?[...game.draws]:[],paused:game?game.paused:false,confirmedCount:game?game.wins.filter(w=>w.confirmed).length:0,prize:p?{category:p.category,name:p.name,description:p.description,image:p.image}:null,wins:game&&session?game.wins.filter(w=>w.confirmed).map(w=>{const prize=session.prizes.find(x=>x.id===w.prizeId);return prize?{category:prize.category,name:prize.name,image:prize.image}:null}).filter(Boolean):[]};}
 const safeText=s=>typeof s==='string'&&s.length<=1000;
 const safeImage=s=>s===null||(typeof s==='string'&&s.length<=1500000&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]*={0,2}$/.test(s));
 const pubValid=p=>T.model.keys(p,['draws','paused','confirmedCount','prize','wins'])&&T.model.draws(p.draws)&&typeof p.paused==='boolean'&&Number.isSafeInteger(p.confirmedCount)&&p.confirmedCount>=0&&(p.prize===null||(T.model.keys(p.prize,['category','name','description','image'])&&safeText(p.prize.category)&&safeText(p.prize.name)&&safeText(p.prize.description)&&safeImage(p.prize.image)))&&Array.isArray(p.wins)&&p.wins.length<=100000&&p.wins.every(w=>T.model.keys(w,['category','name','image'])&&safeText(w.category)&&safeText(w.name)&&safeImage(w.image));
 function hello(){return {channel,version,type:'hello'}}
 function snapshot(state,revision){return {channel,version,type:'snapshot',revision,publicState:project(state)}}
 function valid(m){if(!m||m.channel!==channel||m.version!==version)return false;if(m.type==='hello')return T.model.keys(m,['channel','version','type']);return m.type==='snapshot'&&T.model.keys(m,['channel','version','type','revision','publicState'])&&Number.isSafeInteger(m.revision)&&m.revision>=0&&pubValid(m.publicState)}
 return {project,hello,snapshot,valid};
})();
