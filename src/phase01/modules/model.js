/* Stato privato versionato: la validazione non implementa le regole di gioco. */
T.model = (() => {
  const keys = (o, k) => o !== null && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).sort().join('|') === [...k].sort().join('|');
  const str = v => typeof v === 'string' && v.length <= 500;
  const id = v => str(v) && v.length > 0;
  const num = n => Number.isInteger(n) && n >= 1 && n <= 90;
  const unique = a => new Set(a).size === a.length;
  const arr = (a, f) => Array.isArray(a) && a.length <= 100000 && a.every(f);
  const draws = a => arr(a, num) && a.length <= 90 && unique(a);
  const prize = p => keys(p,['id','category','name','enabled']) && id(p.id) && str(p.category) && str(p.name) && typeof p.enabled === 'boolean';
  const win = w => keys(w,['cardId','prizeId','drawIndex','confirmed']) && id(w.cardId) && id(w.prizeId) && Number.isInteger(w.drawIndex) && w.drawIndex >= 0 && w.drawIndex <= 90 && typeof w.confirmed === 'boolean';
  const game = g => keys(g,['id','draws','paused','wins']) && id(g.id) && draws(g.draws) && typeof g.paused === 'boolean' && arr(g.wins, win);
  const series = s => keys(s,['id','cardIds']) && id(s.id) && arr(s.cardIds,id) && unique(s.cardIds);
  const card = c => keys(c,['id','seriesId','active','grid']) && id(c.id) && id(c.seriesId) && typeof c.active === 'boolean' && Array.isArray(c.grid) && c.grid.length === 3 && c.grid.every(r => Array.isArray(r) && r.length === 9 && r.every(n => n === null || num(n)));
  function initial() { return {schemaVersion:1,event:{name:''},series:[],cards:[],game:null,prizes:[],settings:{sound:false,voice:false},history:[]}; }
  function valid(s) {
    if (!keys(s,['schemaVersion','event','series','cards','game','prizes','settings','history']) || s.schemaVersion !== 1 || !keys(s.event,['name']) || !str(s.event.name) || !arr(s.series,series) || !arr(s.cards,card) || !(s.game === null || game(s.game)) || !arr(s.prizes,prize) || !keys(s.settings,['sound','voice']) || typeof s.settings.sound !== 'boolean' || typeof s.settings.voice !== 'boolean' || !arr(s.history,game)) return false;
    if (![s.series,s.cards,s.prizes,s.history].every(a => unique(a.map(x => x.id)))) return false;
    const cardMap = new Map(s.cards.map(c => [c.id,c]));
    const seriesMap = new Map(s.series.map(x => [x.id,new Set(x.cardIds)]));
    if (s.series.some(x => x.cardIds.some(cid => !cardMap.has(cid) || cardMap.get(cid).seriesId !== x.id)) || s.cards.some(c => !seriesMap.has(c.seriesId) || !seriesMap.get(c.seriesId).has(c.id))) return false;
    const prizeIds = new Set(s.prizes.map(p => p.id));
    return [s.game,...s.history].filter(Boolean).every(g => g.wins.every(w => cardMap.has(w.cardId) && prizeIds.has(w.prizeId) && w.drawIndex <= g.draws.length));
  }
  return {initial,valid,keys,draws};
})();
