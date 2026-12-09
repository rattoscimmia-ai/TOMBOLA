T.store = (() => {
  function create(initial) {
    if (!T.model.valid(initial)) throw new Error('Stato iniziale non valido');
    let state = JSON.parse(JSON.stringify(initial)); const listeners = new Set();
    return {get:() => JSON.parse(JSON.stringify(state)), replace(next) { if (!T.model.valid(next)) return false; try { if (T.persistence && T.persistence.byteLength(T.persistence.encode(next)) > T.persistence.maxBytes) return false; } catch (_) { return false; } state = JSON.parse(JSON.stringify(next)); listeners.forEach(fn => fn()); return true; }, subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }};
  }
  return {create};
})();
