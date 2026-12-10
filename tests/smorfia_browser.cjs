const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const app = pathToFileURL(path.join(__dirname, '../dist/TOMBOLA.html')).href;
const evidence = process.env.TOMBOLA_SMORFIA_SCREENSHOTS;
const simulateLocalFile = process.env.TOMBOLA_SMORFIA_ABOUT_BLANK === '1';
const html = fs.readFileSync(path.join(__dirname, '../dist/TOMBOLA.html'), 'utf8');

async function loadSimulatedConsole(page, saved = null) {
  await page.evaluate(saved => {
    let raw = saved;
    Object.defineProperty(window, 'localStorage', {value:{
      getItem:() => raw,
      setItem:(key, value) => {raw = value},
    }});
  }, saved);
  await page.setContent(html);
  await page.locator('#organizer').waitFor();
}
const button = (page, name) => page.getByRole('button', {name, exact:true});
const section = (page, name) => page.locator(`[data-section="${name}"]`).click();
const confirm = page => button(page.getByRole('dialog'), 'Conferma').click();
const smorfia = page => page.getByRole('checkbox', {name:'Mostra la Smorfia napoletana'});
const translation = page => page.getByRole('checkbox', {name:'Mostra la traduzione italiana'});

async function newSession(browser, width = 1366, height = 768) {
  const size = {width, height};
  const context = await browser.newContext({
    viewport:size, screen:size, reducedMotion:'reduce', offline:true, acceptDownloads:true,
  });
  const errors = [];
  const remote = [];
  context.on('page', page => page.on('pageerror', error => errors.push(error.message)));
  context.on('request', request => {
    if (!/^(file:|data:|blob:)/.test(request.url())) remote.push(request.url());
  });
  const consolePage = await context.newPage();
  await consolePage.goto(simulateLocalFile ? 'about:blank' : app);
  if (simulateLocalFile) await loadSimulatedConsole(consolePage);
  return {
    consolePage,
    async reloadConsole() {
      const saved = simulateLocalFile
        ? await consolePage.evaluate(() => localStorage.getItem('tombola-architecture-v1'))
        : null;
      await consolePage.reload();
      if (simulateLocalFile) await loadSimulatedConsole(consolePage, saved);
    },
    async close() {
      await context.close();
      assert.deepEqual(errors, []);
      assert.deepEqual(remote, []);
    },
  };
}

async function openBoard(page, size = {width:1366, height:768}) {
  await section(page, 'tabellone');
  const popup = page.waitForEvent('popup');
  await button(page, 'Apri tabellone pubblico').click();
  const board = await popup;
  await board.setViewportSize(size);
  if (simulateLocalFile) await board.setContent(html);
  await board.locator('.board-layout').waitFor();
  return board;
}

async function expectDraw(board, number, name, italian, count) {
  await board.waitForFunction(({number, name, italian, count}) => {
    const read = selector => document.querySelector(selector)?.textContent ?? null;
    return read('.board-left .last') === (number === null ? '—' : String(number))
      && read('.smorfia-name') === name
      && read('.smorfia-translation') === (italian === null ? null : `(${italian})`)
      && read('.board-left > p:not(.last)') === `${count} / 90 estratti`;
  }, {number, name, italian, count});
}

async function importBackup(page, file) {
  await page.locator('#import').setInputFiles(file);
  await confirm(page);
  await page.waitForFunction(() => document.querySelector('#notice')?.textContent.includes('Backup importato'));
}

async function recordDraw(page, number) {
  await page.getByLabel('Numero estratto', {exact:true}).fill(String(number));
  await button(page, 'Registra numero').click();
}

async function competitionFixture(page) {
  const fixture = await page.evaluate(() => {
    let seed = 11;
    const rng = max => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed % max;
    };
    const setup = T.cards.emit(T.model.initial(), 12, rng);
    setup.prizes = [{id:'ambo', category:'ambo', name:'Premio dimostrativo', enabled:true}];
    const start = T.game.start(setup, 'fisica');
    for (let number = 1; number <= 90; number++) {
      const cards = [start.cards.slice(0, 6), start.cards.slice(6)]
        .map(series => series.find(card => card.grid.flat().includes(number)));
      const other = cards.map(card => card.grid.find(row => row.includes(number))
        .find(value => value !== null && value !== number));
      const state = JSON.parse(T.persistence.encode(start)).state;
      state.game.draws = [...new Set(other), number];
      const candidates = T.game.candidates(state);
      if (cards.every(card => candidates.some(candidate => candidate.cardId === card.id))) {
        state.session.pending = true;
        const [name, italian] = T.smorfia[number];
        return {backup:T.persistence.encode(state), ids:cards.map(card => card.id), number,
          name, italian, count:state.game.draws.length};
      }
    }
    throw Error('Spareggio dimostrativo non trovato');
  });
  return {...fixture, backup:{name:'spareggio.json', mimeType:'application/json', buffer:Buffer.from(fixture.backup)}};
}

async function testGame(browser) {
  const session = await newSession(browser);
  const page = session.consolePage;
  let board = await openBoard(page);
  await expectDraw(board, null, null, null, 0);
  await section(page, 'impostazioni');
  assert.equal(await smorfia(page).isChecked(), true);
  assert.equal(await translation(page).isChecked(), true);

  const legacy = path.join(__dirname, 'fixtures/backup-candidata-0933196.json');
  await importBackup(page, legacy);
  await expectDraw(board, 42, '’O ccafè', 'il caffè', 1);

  await section(page, 'partita');
  await recordDraw(page, 17);
  await expectDraw(board, 17, '’A disgrazia', 'la disgrazia', 2);
  await button(page, 'Pausa').click();
  await board.getByText('IN PAUSA', {exact:true}).waitFor();
  await expectDraw(board, 17, '’A disgrazia', 'la disgrazia', 2);
  await button(page, 'Riprendi').click();
  await board.getByText('Ultimo estratto', {exact:true}).waitFor();

  await section(page, 'impostazioni');
  await smorfia(page).uncheck();
  assert.equal(await translation(page).isDisabled(), true);
  assert.equal(await translation(page).isChecked(), true);
  assert.equal(await translation(page).evaluate(input => +getComputedStyle(input.parentElement).opacity), 0.55);
  await button(page, 'Salva visualizzazione').click();
  await expectDraw(board, 17, null, null, 2);
  await smorfia(page).check();
  await translation(page).uncheck();
  await button(page, 'Salva visualizzazione').click();
  await expectDraw(board, 17, '’A disgrazia', null, 2);
  await smorfia(page).uncheck();
  await button(page, 'Salva visualizzazione').click();
  await expectDraw(board, 17, null, null, 2);
  assert.equal(await translation(page).isChecked(), false);

  const exportEvent = page.waitForEvent('download');
  await button(page, 'Esporta backup JSON').click();
  const exported = await exportEvent;
  const exportedPath = await exported.path();
  const {state} = JSON.parse(fs.readFileSync(exportedPath, 'utf8'));
  assert.equal(state.presentation.showSmorfia, false);
  assert.equal(state.presentation.showSmorfiaTranslation, false);

  await board.reload();
  if (simulateLocalFile) await board.setContent(html);
  await expectDraw(board, 17, null, null, 2);
  await board.close();
  board = await openBoard(page);
  await expectDraw(board, 17, null, null, 2);
  await board.close();
  await session.reloadConsole();
  board = await openBoard(page);
  await expectDraw(board, 17, null, null, 2);
  await section(page, 'impostazioni');
  assert.equal(await smorfia(page).isChecked(), false);
  assert.equal(await translation(page).isChecked(), false);
  assert.equal(await translation(page).isDisabled(), true);
  await smorfia(page).check();
  assert.equal(await translation(page).isChecked(), false);
  await translation(page).check();
  await button(page, 'Salva visualizzazione').click();
  await expectDraw(board, 17, '’A disgrazia', 'la disgrazia', 2);
  await importBackup(page, {name:'esportato.json', mimeType:'application/json', buffer:fs.readFileSync(exportedPath)});
  await expectDraw(board, 17, null, null, 2);
  await importBackup(page, legacy);
  await expectDraw(board, 42, '’O ccafè', 'il caffè', 1);

  await section(page, 'partita');
  for (const [number, name] of [[1, 'L’Italia'], [13, 'Sant’Antonio'], [25, 'Natale']]) {
    await recordDraw(page, number);
    await expectDraw(board, number, name, null, 2);
    await button(page, 'Annulla ultima estrazione').click();
    await confirm(page);
    await expectDraw(board, 42, '’O ccafè', 'il caffè', 1);
  }
  await button(page, 'Annulla ultima estrazione').click();
  await confirm(page);
  await expectDraw(board, null, null, null, 0);

  const fixture = await competitionFixture(page);
  await importBackup(page, fixture.backup);
  await expectDraw(board, fixture.number, fixture.name, fixture.italian, fixture.count);
  for (const id of fixture.ids) {
    await page.getByLabel('ID cartella dichiarata').fill(id);
    await button(page, 'Conferma vincita').click();
  }
  await button(page, 'Chiudi verifica').click();
  await board.locator('.tie-overlay').waitFor();
  await button(page, 'Spareggio digitale').click();
  await confirm(page);
  await button(page, 'Finalizza assegnazione').click();
  await confirm(page);
  await board.locator('.celebration-overlay[data-category="ambo"]').waitFor();
  await button(page, 'Termina celebrazione').click();
  await board.locator('.celebration-overlay').waitFor({state:'detached'});
  await board.getByText('PARTITA CONCLUSA', {exact:true}).waitFor();
  await expectDraw(board, fixture.number, fixture.name, fixture.italian, fixture.count);

  await button(page, 'Conserva nello storico e prepara nuova partita').click();
  await confirm(page);
  await expectDraw(board, null, null, null, 0);
  await page.getByLabel('Modalità estrazione').selectOption('digitale');
  await button(page, 'Avvia partita').click();
  await expectDraw(board, null, null, null, 0);
  await button(page, 'Estrai numero').click();
  await board.waitForFunction(() => document.querySelector('.number.latest'));
  const number = Number(await board.locator('.number.latest').textContent());
  const [name, italian] = await page.evaluate(number => T.smorfia[number], number);
  await expectDraw(board, number, name, italian, 1);
  await session.close();
  console.log('PASS partita fisica e digitale, quattro impostazioni, undo, pausa, riapertura e refresh, backup, spareggio, celebrazione, conclusione e nuova partita');
}

const visualCases = [
  [6, 'Chella che guarda ’nterra', 'organo sessuale femminile'],
  [17, '’A disgrazia', 'la disgrazia'],
  [25, 'Natale', null],
  [30, '’E palle d’o tenente', 'le palle del tenente - riferito all’organo sessuale maschile'],
  [43, '’A femmena ’ncopp’o balcone', 'la donna al balcone'],
  [67, '’O totano int’a chitarra', 'il totano nella chitarra'],
  [71, 'L’ommo ’e merda', 'l’uomo senza princìpi'],
  [85, 'Ll’aneme ’o priatorio', 'le anime del purgatorio'],
  [90, '’A paura', 'la paura'],
];

async function verifyLayout(board, size, fullscreen, expectedGeometry) {
  const layout = await board.evaluate(() => {
    const rect = node => {
      const {left, right, top, bottom, width, height} = node.getBoundingClientRect();
      return {left, right, top, bottom, width, height};
    };
    const select = selector => document.querySelector(selector);
    const left = select('.board-left');
    const lines = [...left.children].slice(0, -1).map(node => {
      const style = getComputedStyle(node);
      const range = document.createRange();
      range.selectNodeContents(node);
      return {bounds:rect(node), text:[...range.getClientRects()].map(r => ({left:r.left, right:r.right})),
        font:parseFloat(style.fontSize), textAlign:style.textAlign, fontStyle:style.fontStyle};
    });
    return {
      viewport:[innerWidth, innerHeight], document:[document.documentElement.scrollWidth, document.documentElement.scrollHeight],
      fullscreen:!!document.fullscreenElement, grid:rect(select('.board-layout .grid')),
      left:rect(left), prize:rect(select('.public-prize')), lines,
    };
  });
  const viewport = [size.width, size.height];
  assert.deepEqual(layout.viewport, viewport);
  assert.deepEqual(layout.document, viewport);
  assert.equal(layout.fullscreen, fullscreen);
  assert.ok(layout.grid.right <= size.width && layout.grid.bottom <= size.height);
  assert.ok(layout.left.right < layout.grid.left);
  assert.ok(layout.prize.bottom < layout.left.bottom);
  for (const [index, line] of layout.lines.entries()) {
    assert.equal(line.textAlign, 'center');
    assert.ok(line.bounds.top >= layout.left.top);
    assert.ok(line.bounds.bottom <= (layout.lines[index + 1]?.bounds.top ?? layout.prize.top));
    assert.ok(line.text.every(text => text.left >= layout.left.left && text.right <= layout.left.right));
  }
  const [, number, name, translation] = layout.lines;
  assert.ok(number.font > name.font * 4);
  if (layout.lines.length === 5) {
    assert.equal(translation.fontStyle, 'italic');
    assert.ok(translation.font < name.font);
  }
  const geometry = [layout.grid, layout.prize, layout.lines[1].bounds.top];
  if (expectedGeometry) assert.deepEqual(geometry, expectedGeometry);
  return geometry;
}

async function testLayout(browser, width, height) {
  const size = {width, height};
  const session = await newSession(browser, width, height);
  const page = session.consolePage;
  const raw = await page.evaluate(() => {
    const state = T.cards.emit(T.model.initial(), 6, () => 0);
    state.prizes = [{id:'tombola', category:'tombola', name:'Premio dimostrativo', enabled:true}];
    return T.persistence.encode(T.game.start(state, 'fisica'));
  });
  await importBackup(page, {name:'grafica.json', mimeType:'application/json', buffer:Buffer.from(raw)});
  const board = await openBoard(page, size);
  await section(page, 'partita');
  const fullscreenButton = button(board, 'Schermo intero');
  for (const fullscreen of [false, true]) {
    if (fullscreen) {
      await fullscreenButton.click();
      await board.waitForFunction(() => !!document.fullscreenElement);
      await fullscreenButton.waitFor({state:'hidden'});
    }
    let geometry;
    for (const [index, [number, name, italian]] of visualCases.entries()) {
      await recordDraw(page, number);
      await expectDraw(board, number, name, italian, index + 1);
      geometry = await verifyLayout(board, size, fullscreen, geometry);
      const representative = width === 1366 ? (fullscreen ? 43 : 30) : (fullscreen ? 17 : 25);
      if (evidence && number === representative) {
        const mode = fullscreen ? 'schermo-intero' : 'finestra';
        await board.screenshot({path:path.join(evidence, `${width}x${height}-${mode}-${number}.png`)});
      }
    }
    for (let index = visualCases.length - 1; index >= 0; index--) {
      await button(page, 'Annulla ultima estrazione').click();
      await confirm(page);
      const [number, name, italian] = visualCases[index - 1] ?? [null, null, null];
      await expectDraw(board, number, name, italian, index);
    }
    console.log(`PASS grafica ${width} × ${height}, ${fullscreen ? 'schermo intero' : 'finestra'}: ${visualCases.length} numeri`);
  }
  await board.evaluate(() => document.exitFullscreen());
  await fullscreenButton.waitFor();
  await session.close();
}

(async () => {
  console.log(simulateLocalFile ? 'Modalità about:blank con storage simulato' : 'Modalità file:// con storage del browser');
  if (evidence) fs.mkdirSync(evidence, {recursive:true});
  const browser = await chromium.launch({executablePath:'/usr/bin/chromium', headless:true, args:['--no-sandbox']});
  try {
    await testGame(browser);
    await testLayout(browser, 1366, 768);
    await testLayout(browser, 1920, 1080);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
