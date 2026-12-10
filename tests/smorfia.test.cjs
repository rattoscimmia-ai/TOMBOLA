const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

const root = join(__dirname, '..');
const context = vm.createContext({T:{}});
for (const file of [
  'phase02/model-v1.js', 'phase02/cards.js', 'phase03/model-v3.js',
  'phase04/model-v4.js', 'phase04/model.js', 'phase01/modules/persistence.js',
  'phase01/modules/protocol.js', 'phase03/smorfia.js',
]) {
  vm.runInContext(readFileSync(join(root, 'src', file), 'utf8'), context);
}
const T = context.T;
const preferences = ({showSmorfia, showSmorfiaTranslation}) => ({showSmorfia, showSmorfiaTranslation});
const defaults = {showSmorfia:true, showSmorfiaTranslation:true};
const backup = (version, state) => JSON.stringify({format:'TOMBOLA_BACKUP', version, state});

test('Dizionario ufficiale: 90 numeri e corrispondenza integrale dei testi', () => {
  assert.deepEqual(Object.keys(T.smorfia).map(Number), Array.from({length:90}, (_, i) => i + 1));
  const entries = Object.values(T.smorfia);
  assert.equal(new Set(entries.map(([name]) => name)).size, 90);
  assert.deepEqual(Object.entries(T.smorfia).filter(([, [, translation]]) => translation === null)
    .map(([number]) => Number(number)), [1, 13, 25]);
  assert.equal(JSON.stringify(T.smorfia[17]), JSON.stringify(['’A disgrazia', 'la disgrazia']));
  // SHA-256 delle associazioni JSON ricavate dalla tabella fornita dal proprietario.
  assert.equal(createHash('sha256').update(JSON.stringify(T.smorfia)).digest('hex'),
    '706705d663617f30232e669f330802258a48a3860a8012181a7c00f87ae4add9');
});

test('Le quattro combinazioni sopravvivono a backup, salvataggio locale e proiezione pubblica', () => {
  assert.deepEqual(preferences(T.model.initial().presentation), defaults);
  const storage = {data:null, getItem() {return this.data}, setItem(key, data) {this.data=data}};
  for (const showSmorfia of [true, false]) {
    for (const showSmorfiaTranslation of [true, false]) {
      const expected = {showSmorfia, showSmorfiaTranslation};
      const state = T.model.initial();
      Object.assign(state.presentation, expected);
      assert.equal(T.persistence.save(storage, state).ok, true);
      const restored = T.persistence.load(storage);
      assert.equal(restored.ok, true);
      assert.deepEqual(preferences(restored.state.presentation), expected);
      const message = T.protocol.snapshot(restored.state, 0);
      assert.equal(T.protocol.valid(message), true);
      assert.deepEqual(preferences(message.publicState.presentation), expected);
      assert.equal(Object.hasOwn(message.publicState.presentation, 'seconds'), false);
      message.publicState.presentation.showSmorfia = 'true';
      assert.equal(T.protocol.valid(message), false);
    }
  }
});

test('Backup precedenti: valori predefiniti solo per i campi mancanti', () => {
  const {gameOrigin, ...v2} = T.modelV3.initial();
  v2.schemaVersion = 2;
  for (const state of [T.legacyModel.initial(), v2, T.modelV3.initial(), T.modelV4.initial()]) {
    const decoded = T.persistence.decode(backup(state.schemaVersion, state));
    assert.equal(decoded.ok, true);
    assert.equal(decoded.migrated, true);
    assert.deepEqual(preferences(decoded.state.presentation), defaults);
  }
  const raw = readFileSync(join(__dirname, 'fixtures', 'backup-candidata-0933196.json'), 'utf8');
  const previous = JSON.parse(raw);
  assert.equal(previous.version, 5);
  const restored = T.persistence.decode(raw);
  assert.equal(restored.ok, true);
  assert.deepEqual(preferences(restored.state.presentation), defaults);
  assert.equal(JSON.stringify(restored.state.game), JSON.stringify(previous.state.game));

  for (const key of Object.keys(defaults)) {
    const state = T.model.initial();
    Object.assign(state.presentation, {showSmorfia:false, showSmorfiaTranslation:false});
    delete state.presentation[key];
    const result = T.persistence.decode(backup(5, state));
    assert.equal(result.ok, true);
    assert.deepEqual(preferences(result.state.presentation),
      {showSmorfia:false, showSmorfiaTranslation:false, [key]:true});
    state.presentation[key] = null;
    assert.equal(T.persistence.decode(backup(5, state)).ok, false);
  }
});
