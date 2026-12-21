/* Sample Lab: CLAN MOR + POST + POSTMORTEM running in the browser (WebAssembly).
   Nothing leaves the computer: the transcript is tagged inside this worker.
   Built from CLAN's own C++ source (Brian MacWhinney, GPL v2) with the TalkBank
   English MOR grammar. Message in:  {id, cha, only?: 'gra'}   Message out: {id, ok, cha, log, ms}
   IPSyn:  {id, op: 'ipsyn', cha, spk}  ->  {id, ok, cex, ms}  (CLAN's ipsyn with lib/ipsyn/eng.cut; MEGRASP first if there is no %gra) */
importScripts('clan-mor.js', 'clan-post.js', 'clan-postmortem.js', 'clan-megrasp.js', 'grammar-eng.js');

let grammarFiles = null; // [[path, Uint8Array]]

async function loadGrammar() {
  if (grammarFiles) return grammarFiles;
  const bin = Uint8Array.from(atob(self.CLAN_ENG_GRAMMAR), c => c.charCodeAt(0));
  const raw = new Uint8Array(await new Response(
    new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const dv = new DataView(raw.buffer); const td = new TextDecoder();
  const files = []; let p = 0;
  while (p < raw.length) {
    const nl = dv.getUint16(p, true); p += 2;
    const name = td.decode(raw.subarray(p, p + nl)); p += nl;
    const len = dv.getUint32(p, true); p += 4;
    files.push(['/lib/' + name, raw.subarray(p, p + len)]); p += len;
  }
  self.CLAN_ENG_GRAMMAR = null;
  return (grammarFiles = files);
}

async function runTool(factory, args, input, withGrammar, log) {
  const M = await factory({ print: () => {}, printErr: s => log.push(s) });
  const FS = M.FS;
  if (withGrammar === 'all') {
    for (const [path, data] of grammarFiles) { FS.mkdirTree(path.slice(0, path.lastIndexOf('/'))); FS.writeFile(path, data); }
  } else if (withGrammar) {
    FS.mkdirTree('/lib');
    for (const [path, data] of grammarFiles) if (withGrammar.includes(path)) FS.writeFile(path, data);
  }
  FS.mkdirTree('/w'); FS.chdir('/w');
  FS.writeFile('/w/s.cha', input);
  try { M.callMain([...args, 's.cha']); } catch (e) { if (!(e && e.name === 'ExitStatus')) throw e; }
  return FS.readFile('/w/s.cha', { encoding: 'utf8' });
}

async function ipsyn(cha, spk, log) {
  if (!self.createIpsyn) importScripts('clan-ipsyn.js', 'ipsyn-rules.js');
  let text = cha.endsWith('\n') ? cha : cha + '\n';
  if (!/^%gra:/m.test(text)) { await loadGrammar(); text = await runTool(createMegrasp, ['+M/lib/'], text, ['/lib/megrasp.mod'], log); }
  const M = await createIpsyn({ print: () => {}, printErr: s => log.push(s) });
  const FS = M.FS;
  FS.mkdirTree('/lib/ipsyn'); FS.writeFile('/lib/ipsyn/eng.cut', self.IPSYN_ENG_CUT);
  FS.mkdirTree('/w'); FS.chdir('/w'); FS.writeFile('/w/s.cha', text);
  try { M.callMain(['+t*' + spk, '+leng.cut', '+L/lib/', 's.cha']); } catch (e) { if (!(e && e.name === 'ExitStatus')) throw e; }
  return FS.readFile('/w/s.ipsyn.cex', { encoding: 'utf8' });
}

self.onmessage = async (ev) => {
  const { id, cha, only, op, spk } = ev.data; const log = []; const t0 = performance.now();
  if (op === 'ipsyn') {
    try { self.postMessage({ id, ok: true, cex: await ipsyn(cha, spk, log), log, ms: Math.round(performance.now() - t0) }); }
    catch (e) { self.postMessage({ id, ok: false, error: String(e && e.message || e), log }); }
    return;
  }
  try {
    await loadGrammar();
    let text = cha.endsWith('\n') ? cha : cha + '\n';
    if (only !== 'gra') {
      text = await runTool(createMor, ['+L/lib/'], text, 'all', log);
      text = await runTool(createPost, ['+d/lib/post.db'], text, ['/lib/post.db'], log);
      text = await runTool(createPostmortem, ['+L/lib/'], text, ['/lib/postmortem.cut'], log);
      if (!/^%mor:/m.test(text)) throw new Error('MOR produced no %mor lines. ' + log.slice(-4).join(' '));
    }
    // MEGRASP: CLAN's dependency parser writes %gra from %mor (it replaces any %gra already there)
    text = await runTool(createMegrasp, ['+M/lib/'], text, ['/lib/megrasp.mod'], log);
    self.postMessage({ id, ok: true, cha: text, log, ms: Math.round(performance.now() - t0) });
  } catch (e) {
    self.postMessage({ id, ok: false, error: String(e && e.message || e), log });
  }
};
