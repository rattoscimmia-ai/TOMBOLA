T.protocol = (() => {
  const channel='TOMBOLA_BOARD', version=1;
  function project(state) {
    if (!T.model.valid(state)) throw Error('Stato non valido');
    const game=state.game;
    return {draws:game ? [...game.draws] : [],paused:game ? game.paused : false,confirmedCount:game ? game.wins.filter(w=>w.confirmed).length : 0};
  }
  const publicValid = p => T.model.keys(p,['draws','paused','confirmedCount']) && T.model.draws(p.draws) && typeof p.paused === 'boolean' && Number.isSafeInteger(p.confirmedCount) && p.confirmedCount>=0;
  function hello(){return {channel,version,type:'hello'};}
  function snapshot(state,revision){return {channel,version,type:'snapshot',revision,publicState:project(state)};}
  function valid(m) {
    if (!m || m.channel!==channel || m.version!==version) return false;
    if (m.type==='hello') return T.model.keys(m,['channel','version','type']);
    return m.type==='snapshot' && T.model.keys(m,['channel','version','type','revision','publicState']) && Number.isSafeInteger(m.revision) && m.revision>=0 && publicValid(m.publicState);
  }
  return {project,hello,snapshot,valid};
})();
