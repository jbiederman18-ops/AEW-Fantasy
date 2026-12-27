// ── TRIAL COPY ONLY: made-up scores, no database. Appended inside the app's own script by build.py. ──
{
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return toISODate(d); };
  state.schedule = [-34,-31,-27,-24,-21,-17,-14,-10,-7,-3,0,4,7,11,14].map((n, i) => ({ date: day(n), type: i === 4 || i === 9 ? 'ppv' : i % 2 ? 'collision' : 'dynamite' }));
  const keys = ['win','win','loss','loss','promoLive','promoBack','respect','main','runin','brawl','stunt','defAew','squashJobber','faceheel','aewTitle'];
  const luck = { maria: .54, ryan: .44, josh: .5, erik: .4 };
  for (const t of TEAMS) { state.scores[t] = {};
    for (const sh of state.schedule.filter(x => x.date <= todayISO())) {
      const rec = {}; const live = sh.date === todayISO();
      for (const l of LETTERS) { rec[l] = {}; if (rnd() < luck[t] * (live ? .55 : 1)) for (let i = 0, n = 1 + Math.floor(rnd() * 2.6); i < n; i++) { const k = keys[Math.floor(Math.pow(rnd(), 1.25) * keys.length)]; rec[l][k] = 1; } }
      state.scores[t][showId(sh)] = rec; } }
  state.swaps = { tokens: { maria: 0, ryan: 1, josh: 1, erik: 0 }, history: [] };
  archiveSeasons = [];
  ryaiConfig = Object.assign({}, ryaiConfig, { enabled: true });
  initFromBackend = async () => { normalizeRosters(); renderAll(); setSyncStatus('Live', 'ok'); };
  resync = async () => {}; checkBackend = async () => {}; runBackupNow = async () => {}; postBackup = async () => {};
  deliverScoreDelta = async () => {}; dbSet = async () => {};
  const LOOKS = ['now','satdesk','satdesk-segments','satdesk-board'];
  const setLook = k => { if (!LOOKS.includes(k)) return; const l = document.getElementById('look'); if (k === 'now') l.removeAttribute('href'); else l.href = k + '.css'; };
  setLook(location.hash.slice(1));
  addEventListener('message', e => { if (e.source !== parent) return; const d = e.data || {}; if (d.look) setLook(d.look);
    if (d.tab && d.tab !== currentTabName && document.getElementById('tab-' + d.tab)) { quiet = true; switchTab(d.tab); quiet = false; } });
  let quiet = false, seen = false; const orig = switchTab;
  switchTab = function (n) { if (!quiet && parent !== window) parent.postMessage({ tab: n }, '*'); const r = orig(n); if (n === 'score' && !seen) { seen = true; const l = LETTERS.find(x => Object.keys(rowCounts('maria', x)).length) || 'a'; openLogSheet('maria', l); document.activeElement.blur(); } return r; };
}
