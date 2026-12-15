{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NF = new Intl.NumberFormat('fr-FR', { notation: 'compact', maximumFractionDigits: 1 });
const fmt = n => n == null || isNaN(n) ? '—' : NF.format(n);
const fpct = (x, d = 1) => x == null || !isFinite(x) ? '—' : (x * 100).toLocaleString('fr-FR', { maximumFractionDigits: d }) + ' %';
const DAY = 864e5;
const iso = d => { const z = new Date(d); return `${z.getFullYear()}-${String(z.getMonth() + 1).padStart(2, '0')}-${String(z.getDate()).padStart(2, '0')}`; };
const today = () => iso(Date.now());
const parseD = s => { const [y, m, d] = String(s).slice(0, 10).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const fdate = s => s ? parseD(s).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '';
const uid = () => Math.random().toString(36).slice(2, 9);

const PL = { ig: { n: 'Instagram', b: 'IG', c: '#e1306c' }, tt: { n: 'TikTok', b: 'TT', c: '#111111' }, yt: { n: 'YouTube', b: 'YT', c: '#ff0000' }, li: { n: 'LinkedIn', b: 'in', c: '#0a66c2' } };
const PLS = ['ig', 'tt', 'yt', 'li'];
const STAGES = ['Idée', 'Recherche', 'Écriture', 'À tourner', 'Tourné', 'Montage', 'Publié'];
const PRIO = ['Haute', 'Moyenne', 'Basse'];
const ADLAB = 'https://claude.ai/artifact/Dav8juBRFH8k7xKxuHZzpY';
const badge = pl => `<span class="badge b-${pl}" title="${PL[pl].n}">${PL[pl].b}</span>`;

/* ---------- Compte d'exemple ---------- */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const CAPS = [['Ma routine wash day en 60 secondes', 1.4], ['3 erreurs qui cassent tes boucles', 1.9], ['Avant / après : 4 semaines sans sulfates', 2.3], ['Le spray qui sauve mes boucles le jour 3', 1.1], ["Pourquoi tes boucles frisottent l'hiver", 1.5], ['Unboxing du nouveau masque à la mangue', .7], ['Je teste la méthode du plopping', 1.3], ['Comment dormir sans écraser ses boucles', 1.6], ['Les 5 produits que je rachète toujours', 1], ['Réponse à vos questions sur la porosité', .8], ['Opinion impopulaire : arrête le diffuseur tous les jours', 2.1], ['Coulisses : on prépare vos commandes', .6], ['Ce que 30 € de produits te donnent vraiment', 1.2], ['Routine express avant le travail', .9], ['Le geste qui a changé mes boucles', 1.7]];
function demoAccount() {
  const r = rng(42), now = Date.now();
  const mk = (pl, n, base, days, types) => Array.from({ length: n }, (_, i) => {
    const [cap, boost] = CAPS[Math.floor(r() * CAPS.length)];
    const f = boost * (0.55 + r() * 0.9), views = pl === 'li' ? 0 : Math.round(base * f);
    const lk = pl === 'li' ? Math.round(40 * f) : Math.round(views * (0.035 + r() * 0.05));
    const d = new Date(now - Math.floor(r() * days) * DAY);
    if (pl !== 'yt' && r() < .45) d.setDate(d.getDate() + ((2 - d.getDay() + 7) % 7 || 0) - (d.getDay() > 2 ? 0 : 0));
    return { k: pl + '-' + i, pl, date: iso(Math.min(d, now)), caption: cap, type: types[Math.floor(r() * types.length)], views, likes: lk, comments: Math.round(lk * (0.03 + r() * 0.06)), shares: pl === 'yt' ? 0 : Math.round(lk * (0.05 + r() * 0.15)), saves: pl === 'ig' || pl === 'tt' ? Math.round(lk * (0.04 + r() * 0.2)) : 0, url: '' };
  });
  const tags = ['cheveuxboucles', 'routinecapillaire', 'curlygirl'];
  const creators = ['@boucles.et.co', '@curlyclaire', '@lesboucesdenora', '@afrohair.fr', '@maboucleparfaite', '@kinkylou'];
  const trends = {};
  tags.forEach(t => { trends[t] = Array.from({ length: 14 }, (_, i) => ({ pl: r() < .5 ? 'tt' : 'ig', creator: creators[Math.floor(r() * creators.length)], caption: CAPS[Math.floor(r() * CAPS.length)][0], views: Math.round(20000 + r() * 400000), likes: Math.round(1000 + r() * 30000), date: iso(now - Math.floor(r() * 80) * DAY), url: '' })); });
  return {
    id: 'demo', demo: true, name: 'Compte exemple', niche: 'Soin des cheveux bouclés',
    handles: { ig: 'exemple.boucles', tt: 'exemple.boucles', yt: '@exempleboucles', li: '' }, liType: 'profil',
    goal: 4, followers: { ig: 12400, tt: 8300, yt: 1900, li: 0 },
    posts: { ig: mk('ig', 24, 9000, 90, ['Reel', 'Carrousel', 'Photo']), tt: mk('tt', 30, 14000, 90, ['Vidéo']), yt: mk('yt', 10, 3000, 90, ['Vidéo', 'Short']), li: [] },
    hashtags: tags.map(t => ({ tag: t, pl: 'both', on: true })), trends, asOf: today(), notes: '',
    reads: {}, ideas: [
      { id: uid(), title: 'Wash day en temps réel, sans couper', hook: "Ce que personne ne te montre d'un vrai wash day", pls: ['tt', 'ig'], prio: 'Haute', stage: 'Écriture', tags: ['routine'], research: {}, write: {}, film: {} },
      { id: uid(), title: "Les 3 erreurs de l'hiver", hook: 'Tes boucles frisottent ? Regarde tes mains.', pls: ['ig'], prio: 'Moyenne', stage: 'Idée', tags: ['éducatif'], research: {}, write: {}, film: {} },
      { id: uid(), title: 'Test du plopping pendant 7 jours', hook: "J'ai dormi 7 nuits en plopping", pls: ['tt', 'yt'], prio: 'Haute', stage: 'À tourner', tags: ['test'], research: {}, write: {}, film: { date: iso(Date.now() + 2 * DAY) } }
    ]
  };
}
function blankAccount(name) { return { id: uid(), name: name || 'Nouveau compte', niche: '', handles: { ig: '', tt: '', yt: '', li: '' }, liType: 'profil', goal: 4, followers: { ig: 0, tt: 0, yt: 0, li: 0 }, posts: { ig: [], tt: [], yt: [], li: [] }, hashtags: [], trends: {}, asOf: '', notes: '', reads: {}, ideas: [] }; }

/* ---------- État ---------- */
const KEY = 'pulse1';
let S = null;
try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
if (!S || !S.accounts || !S.accounts.length) S = { cur: 'demo', accounts: [demoAccount()] };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Sauvegarde impossible dans ce navigateur.'); } };
const A = () => S.accounts.find(a => a.id === S.cur) || S.accounts[0];
function toast(t) { const el = document.createElement('div'); el.textContent = t; el.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;font-size:14px;z-index:99;box-shadow:var(--sh)'; document.body.appendChild(el); setTimeout(() => el.remove(), 2600); }

/* ---------- Calculs ---------- */
const inter = p => (p.likes || 0) + (p.comments || 0) + (p.shares || 0) + (p.saves || 0);
const er = (p, a) => { const base = p.views || (a.followers[p.pl] || 0); return base ? inter(p) / base : null; };
const actPls = a => PLS.filter(pl => (a.handles[pl] || '').trim() || (a.posts[pl] || []).length);
const allPosts = (a, pl) => (pl ? (a.posts[pl] || []) : PLS.flatMap(x => a.posts[x] || [])).slice().sort((x, y) => y.date.localeCompare(x.date));
const mean = xs => xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : 0;
function stats(a, pl) {
  const ps = a.posts[pl] || [], since = iso(Date.now() - 30 * DAY);
  const vs = ps.filter(p => p.views), ers = ps.map(p => er(p, a)).filter(x => x != null);
  return { n: ps.length, n30: ps.filter(p => p.date >= since).length, views: mean(vs.map(p => p.views)), likes: mean(ps.map(p => p.likes || 0)), comments: mean(ps.map(p => p.comments || 0)), shares: mean(ps.map(p => p.shares || 0)), saves: mean(ps.map(p => p.saves || 0)), er: ers.length ? mean(ers) : null };
}
const score = (p, a) => { const s = stats(a, p.pl); return p.views && s.views ? p.views / s.views : (s.likes ? (p.likes || 0) / s.likes : 1); };
function weekly(a, weeks = 12) {
  const now = new Date(); now.setHours(0, 0, 0, 0); const mon = new Date(now - ((now.getDay() + 6) % 7) * DAY);
  const starts = Array.from({ length: weeks }, (_, i) => new Date(mon - (weeks - 1 - i) * 7 * DAY));
  const out = {}; PLS.forEach(pl => { out[pl] = starts.map(() => 0); (a.posts[pl] || []).forEach(p => { const d = parseD(p.date); const i = Math.floor((d - starts[0]) / (7 * DAY)); if (i >= 0 && i < weeks) out[pl][i] += p.views || inter(p); }); });
  return { starts, out };
}
function bestDays(a) {
  const sum = Array(7).fill(0), cnt = Array(7).fill(0);
  allPosts(a).forEach(p => { const i = (parseD(p.date).getDay() + 6) % 7; sum[i] += score(p, a); cnt[i]++; });
  return sum.map((s, i) => cnt[i] ? s / cnt[i] : 0).map((v, i) => ({ d: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'][i], v, n: cnt[i] }));
}

/* ---------- IA ---------- */
let sample = null, mcp = null;
const ready = (window.claude && window.claude.use) ? window.claude.use('sample').then(s => (sample = s)).catch(() => null) : Promise.resolve(null);
const mready = (window.claude && window.claude.use) ? window.claude.use('mcp').then(m => (mcp = m)).catch(() => null) : Promise.resolve(null);
async function ai(prompt) {
  const s = sample || await ready; if (!s) throw { code: 'unavailable' };
  const res = await s(prompt, { modelTier: 'default' });
  const m = res.text.match(/```(?:json)?\s*([\s\S]*?)```/); const raw = m ? m[1] : res.text;
  return JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
}
const errText = e => e && e.code === 'unavailable' ? "L'IA n'est pas disponible ici : ouvre la page depuis claude.ai, connectée à ton compte." : e && e.code === 'rate_limited' ? 'Trop de demandes, réessaie dans une minute.' : e && e.code === 'no_mcp' ? "Le connecteur « Apify Social » n'est pas disponible. Ajoute-le sur claude.ai (voir Réglages)." : e && e.msg ? e.msg : "Ça n'a pas marché. Réessaie.";
const FR = "Écris en français correct avec une ponctuation sobre : aucune virgule avant « et », « ou », « ni », « mais », « puis », « donc », « car », « pour » ni avant un autre mot de liaison. Pas de tiret cadratin, pas de point-virgule, pas d'emoji. Parle comme une social media manager expérimentée, concrète, sans jargon creux ni formule toute faite.";
const ADTYPES = 'Panier détaillé, Idée cadeau, Saisonnier, Avant / après, Avis client en visuel, Comparatif, Objection levée, Accroche contre-intuitive, Chiffre choc, UGC face caméra, Coulisses, Liste en carrousel, Autre';
const HOOKCATS = 'Éducatif, Comparaison, Contre-idée reçue, Storytelling, Preuve et résultat, Coulisses, Curiosité';
const postLine = (p, a) => `[${PL[p.pl].n} · ${p.type || ''} · ${p.date}] « ${p.caption.slice(0, 220)} » vues ${p.views || 0}, likes ${p.likes || 0}, commentaires ${p.comments || 0}, partages ${p.shares || 0}, enregistrements ${p.saves || 0}, indice ${Math.round(score(p, a) * 100)} (100 = moyenne du compte)`;

/* ---------- Navigation ---------- */
const IC = {
  overview: '<path d="M3 12h4l3 8 4-16 3 8h4"/>', platforms: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>', posts: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  trends: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>', ideas: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>', research: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', write: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', film: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>', settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
};
const NAV = [['Analytique', [['overview', "Vue d'ensemble"], ['platforms', 'Plateformes'], ['posts', 'Posts']]], ['Veille', [['trends', 'Tendances']]], ['Planificateur', [['ideas', 'Idées'], ['research', 'Recherche'], ['write', 'Écriture'], ['film', 'Tournage']]], ['', [['settings', 'Réglages']]]];
const TITLES = Object.fromEntries(NAV.flatMap(g => g[1]));
$('nav').innerHTML = NAV.map(([g, items]) => (g ? `<small>${g}</small>` : '<small></small>') + items.map(([k, l]) => `<a href="#${k}" data-v="${k}"><svg viewBox="0 0 24 24">${IC[k]}</svg>${l}<span class="ct" id="ct_${k}"></span></a>`).join('')).join('');
function drawAcct() { $('acctSel').innerHTML = S.accounts.map(a => `<option value="${esc(a.id)}"${a.id === S.cur ? ' selected' : ''}>${esc(a.name)}</option>`).join('') + '<option value="__new">＋ Ajouter un compte</option>'; const a = A(); $('acctName').textContent = a.name; $('acctAv').textContent = (a.name.match(/\p{L}/gu) || ['?']).slice(0, 2).join('').toUpperCase(); $('asOf').textContent = a.demo ? 'Compte exemple' : a.asOf ? `Chiffres du ${fdate(a.asOf)}` : 'Pas encore de chiffres'; $('ct_ideas').textContent = a.ideas.filter(x => x.stage !== 'Publié').length || ''; }
$('newIdea').addEventListener('click', () => { closeMenu(); quickAdd('Idée'); });
$('acctSel').addEventListener('change', e => { if (e.target.value === '__new') { const a = blankAccount(); S.accounts.push(a); S.cur = a.id; save(); drawAcct(); location.hash = 'settings'; route(); return; } S.cur = e.target.value; save(); drawAcct(); route(); });
$('menuBtn').addEventListener('click', () => { $('side').classList.add('open'); $('scrim').hidden = false; });
$('scrim').addEventListener('click', closeMenu);
function closeMenu() { $('side').classList.remove('open'); $('scrim').hidden = true; }
const VIEWS = { overview: vOverview, platforms: vPlatforms, posts: vPosts, trends: vTrends, ideas: vIdeas, research: vResearch, write: vWrite, film: vFilm, settings: vSettings };
function route() {
  const v = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'overview';
  for (const a of $('nav').querySelectorAll('a')) a.classList.toggle('on', a.dataset.v === v);
  $('topTitle').textContent = TITLES[v]; closeMenu(); drawAcct(); if ($('dlg').open) $('dlg').close();
  $('main').innerHTML = ''; VIEWS[v](); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
const demoBanner = a => a.demo ? `<div class="banner"><span>Tu regardes un <b>compte d'exemple</b> avec des chiffres inventés. Ajoute ton compte pour voir tes vrais chiffres.</span><button type="button" class="hot sm" data-act="newacct">Ajouter mon compte</button></div>` : '';
document.addEventListener('click', e => { const b = e.target.closest('[data-act="newacct"]'); if (!b) return; const a = blankAccount(); S.accounts.push(a); S.cur = a.id; save(); location.hash = 'settings'; route(); });
const head = (t, sub, right = '') => `<div class="ph"><div><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="row">${right}</div></div>`;
const refreshBtn = '<button type="button" class="pri" data-act="refresh"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg>Actualiser les chiffres</button>';

/* ---------- Graphiques ---------- */
function lineChart(a, sel) {
  const { starts, out } = weekly(a), W = 760, H = 220, L = 44, B = 26, T = 10, R = 10;
  const pls = (sel || actPls(a)).filter(pl => out[pl].some(x => x));
  const max = Math.max(1, ...pls.flatMap(pl => out[pl]));
  const x = i => L + i * (W - L - R) / (starts.length - 1), y = v => T + (H - T - B) * (1 - v / max);
  const grid = [0, .5, 1].map(f => `<line x1="${L}" x2="${W - R}" y1="${y(max * f)}" y2="${y(max * f)}" stroke="var(--line)" stroke-dasharray="${f ? '3 4' : ''}"/><text x="${L - 8}" y="${y(max * f) + 4}" text-anchor="end">${fmt(max * f)}</text>`).join('');
  const lab = starts.map((s, i) => i % 2 === 0 ? `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${s.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</text>` : '').join('');
  const lines = pls.map(pl => { const pts = out[pl].map((v, i) => `${x(i)},${y(v)}`).join(' '); return `<polygon points="${x(0)},${y(0)} ${pts} ${x(starts.length - 1)},${y(0)}" fill="${plColor(pl)}" opacity="${pls.length > 1 ? .05 : .1}"/><polyline fill="none" stroke="${plColor(pl)}" stroke-width="2" stroke-linejoin="round" points="${pts}"/>${out[pl].map((v, i) => i === out[pl].length - 1 ? `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${plColor(pl)}"/>` : '').join('')}`; }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Portée par semaine">${grid}${lab}${lines}</svg><div class="legend">${pls.map(pl => `<span><i class="dot" style="background:${plColor(pl)}"></i>${PL[pl].n}</span>`).join('')}</div>`;
}
function dayBars(a) {
  const d = bestDays(a), max = Math.max(...d.map(x => x.v), 1), best = d.reduce((m, x) => x.v > m.v ? x : m, d[0]);
  return `<div class="bars">${d.map(x => `<div class="bar"><span>${x.d}${x === best ? ' <span class="pill" style="padding:0 6px">meilleur</span>' : ''}</span><span class="tr"><i style="width:${x.v / max * 100}%;${x === best ? '' : 'opacity:.45'}"></i></span><span class="v">${x.n ? Math.round(x.v * 100) : '—'}</span></div>`).join('')}</div><p class="muted" style="font-size:12.5px;margin:12px 0 0">Indice moyen des posts publiés ce jour-là (100 = post moyen du compte).</p>`;
}
function gauge(a) {
  const since = iso(Date.now() - 28 * DAY), n = allPosts(a).filter(p => p.date >= since).length, pw = n / 4, g = a.goal || 4, f = Math.min(pw / g, 1);
  const R = 52, C = Math.PI * R;
  return `<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap"><svg width="140" height="84" viewBox="0 0 140 84" aria-hidden="true"><path d="M18 74a52 52 0 0 1 104 0" fill="none" stroke="var(--sunk)" stroke-width="12" stroke-linecap="round"/><path d="M18 74a52 52 0 0 1 104 0" fill="none" stroke="${f >= 1 ? 'var(--ok)' : f >= .6 ? 'var(--mid)' : 'var(--ko)'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C * f} ${C}"/></svg><div><b style="font-size:24px">${pw.toLocaleString('fr-FR', { maximumFractionDigits: 1 })}</b> <span class="muted">posts par semaine</span><p class="muted" style="margin:4px 0 0;font-size:13px">Objectif : ${g} par semaine, sur les 4 dernières semaines.</p></div></div>`;
}

/* ---------- Vue d'ensemble ---------- */
let ov = { days: 30, off: [] };
const inWin = (p, d, back = 0) => p.date > iso(Date.now() - (d + back) * DAY) && p.date <= iso(Date.now() - back * DAY);
function pst(a, pl, d, back = 0) { const ps = (a.posts[pl] || []).filter(p => inWin(p, d, back)), ers = ps.map(p => er(p, a)).filter(x => x != null); return { n: ps.length, reach: ps.reduce((s, p) => s + (p.views || inter(p)), 0), inter: ps.reduce((s, p) => s + inter(p), 0), er: ers.length ? mean(ers) : null }; }
function deltaHTML(cur, prev) { if (!prev) return cur ? '<span class="delta flat">nouveau</span>' : ''; const d = (cur - prev) / prev, r = Math.round(d * 100); return `<span class="delta ${r > 0 ? 'up' : r < 0 ? 'down' : 'flat'}">${r > 0 ? '↗' : r < 0 ? '↘' : '→'} ${Math.abs(r)} %</span>`; }
function spark(vals, c) { const mx = Math.max(1, ...vals), n = vals.length, pts = vals.map((v, i) => `${(i / (n - 1) * 100).toFixed(1)},${(32 - v / mx * 28).toFixed(1)}`).join(' '); return `<svg class="spark" viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,34 ${pts} 100,34" fill="${c}" opacity=".1"/><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`; }
const plColor = pl => pl === 'tt' ? 'var(--ink)' : PL[pl].c;
function filterBar(pls) { return `<div class="bar-f">${pls.map(pl => `<button type="button" class="chip" data-ovpl="${pl}" aria-pressed="${!ov.off.includes(pl)}"><i class="dot" style="background:${plColor(pl)}"></i>${PL[pl].n}</button>`).join('')}<span style="flex:1"></span><div class="seg">${[7, 30, 90].map(d => `<button type="button" data-ovd="${d}" aria-pressed="${ov.days === d}">${d} jours</button>`).join('')}</div></div>`; }
function vOverview() {
  const a = A(), pls = actPls(a), on = pls.filter(pl => !ov.off.includes(pl)), d = ov.days;
  if (!pls.length) { $('main').innerHTML = head("Vue d'ensemble") + `<div class="card empty"><h2 class="serif" style="font-size:28px;margin-bottom:8px">Aucune plateforme pour ce compte</h2><p>Ajoute au moins un identifiant dans les réglages, puis actualise les chiffres.</p><a class="pri btn" href="#settings">Ouvrir les réglages</a></div>`; return; }
  const tot = back => on.reduce((s, pl) => s + pst(a, pl, d, back).reach, 0), T = tot(0), P = tot(d);
  const top = on.flatMap(pl => (a.posts[pl] || []).filter(p => inWin(p, d))).sort((x, y) => score(y, a) - score(x, a)).slice(0, 5);
  const W = weekly(a);
  $('main').innerHTML = demoBanner(a) + head("Vue d'ensemble", `${esc(a.niche || a.name)}${a.asOf ? ' · chiffres du ' + fdate(a.asOf) : ''}`, refreshBtn) + filterBar(pls) +
    `<div class="grid kpis" style="margin-bottom:14px">${on.map(pl => { const c = pst(a, pl, d), p = pst(a, pl, d, d); return `<div class="card kpi"><div class="pl">${badge(pl)}<span><b style="color:var(--ink);font-weight:600">${PL[pl].n}</b><br>${a.handles[pl] ? esc(a.handles[pl]) : ''}</span></div><div class="big"><b>${fmt(c.reach)}</b>${deltaHTML(c.reach, p.reach)}</div><div class="sub"><span>${pl === 'li' ? 'interactions' : 'vues'} sur ${d} j</span><span>${fmt(a.followers[pl])} abonnés</span><span>${c.n} posts</span><span>${fpct(c.er)} d'eng.</span></div>${spark(W.out[pl], plColor(pl))}</div>`; }).join('')}</div>
    <section class="card" style="margin-bottom:14px"><header><h2>Portée totale</h2><small>12 dernières semaines</small></header><div class="headline"><b>${fmt(T)}</b>${deltaHTML(T, P)}<span class="muted" style="font-size:13px">sur ${d} jours, comparé aux ${d} jours d'avant</span></div><div class="in">${lineChart(a, on)}</div></section>
    <div class="grid g21" style="margin-bottom:14px"><section class="card"><header><h2>Meilleurs posts sur ${d} jours</h2><a href="#posts" class="gho btn sm">Tous les posts →</a></header><div class="in list">${top.map(p => postRow(p, a)).join('') || '<div class="empty">Aucun post sur cette période</div>'}</div></section>
    <div class="grid" style="align-content:start"><section class="card"><header><h2>Meilleur jour pour publier</h2></header><div class="in">${dayBars(a)}</div></section><section class="card"><header><h2>Régularité</h2></header><div class="in">${gauge(a)}</div></section></div></div>
    <div class="grid g21"><section class="card ai" id="weekCard"><header><h2>Quoi publier cette semaine</h2><button type="button" class="pri sm" id="weekBtn">${a.week ? 'Refaire' : 'Préparer ma semaine'}</button></header><div class="in" id="weekBody">${weekHTML(a)}</div></section><section class="card"><header><h2>Notes de la semaine</h2></header><div class="in"><textarea id="notes" rows="5" placeholder="Ce que tu retiens, ce que tu veux tester…">${esc(a.notes)}</textarea></div></section></div>`;
  $('main').querySelectorAll('[data-ovpl]').forEach(b => b.addEventListener('click', () => { const pl = b.dataset.ovpl; ov.off = ov.off.includes(pl) ? ov.off.filter(x => x !== pl) : [...ov.off, pl]; if (ov.off.length === pls.length) ov.off = []; vOverview(); }));
  $('main').querySelectorAll('[data-ovd]').forEach(b => b.addEventListener('click', () => { ov.days = +b.dataset.ovd; vOverview(); }));
  $('notes').addEventListener('input', e => { a.notes = e.target.value; save(); });
  $('weekBtn').addEventListener('click', planWeek);
}
function postRow(p, a, click = true) {
  const d = Math.round((score(p, a) - 1) * 100);
  return `<div class="li"${click ? ` role="button" tabindex="0" data-post="${esc(p.k)}"` : ''}>${badge(p.pl)}<div><div class="cap">${esc(p.caption || '(sans légende)')}</div><div class="meta"><span>${fdate(p.date)}</span>${p.type ? `<span>${esc(p.type)}</span>` : ''}<span>${fmt(p.likes)} likes</span><span>${fmt(p.comments)} comm.</span>${a.reads[p.k] ? '<span style="color:var(--acc)">✦ lu</span>' : ''}</div></div><div class="num">${p.views ? fmt(p.views) : fmt(inter(p))}<small class="${d >= 0 ? 'up' : 'down'}">${d >= 0 ? '+' : ''}${d} % vs moy.</small></div></div>`;
}
document.addEventListener('click', e => { const r = e.target.closest('[data-post]'); if (r) audit(r.dataset.post); });
document.addEventListener('keydown', e => { if (e.key === 'Enter') { const r = e.target.closest && e.target.closest('[data-post]'); if (r) audit(r.dataset.post); } });

function weekHTML(a) {
  const w = a.week; if (!w) return '<p class="muted" style="margin:0">Trois idées à tourner cette semaine, tirées de tes posts qui marchent le mieux.</p>';
  return `<div class="grid g3">${(w.idees || []).map((x, i) => `<div style="background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px"><div class="row" style="margin-bottom:6px">${(x.plateformes || []).map(pl => `<span class="tag" style="margin:0">${esc(pl)}</span>`).join('')}<span class="tag" style="margin:0">${esc(x.format)}</span></div><b style="display:block;margin-bottom:6px">${esc(x.titre)}</b><p style="margin:0 0 6px;font-size:14px">« ${esc(x.accroche)} »</p><p class="muted" style="margin:0 0 10px;font-size:13px">${esc(x.pourquoi)}</p><button type="button" class="sec sm" data-addweek="${i}">Ajouter aux idées</button></div>`).join('')}</div>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-addweek]'); if (!b) return; const a = A(), x = a.week.idees[+b.dataset.addweek]; a.ideas.unshift({ id: uid(), title: x.titre, hook: x.accroche, pls: plCodes(x.plateformes), prio: 'Haute', stage: 'Idée', tags: [x.format].filter(Boolean), research: {}, write: {}, film: {} }); save(); b.textContent = 'Ajoutée'; b.disabled = true; });
const plCodes = arr => (arr || []).map(n => PLS.find(pl => PL[pl].n.toLowerCase() === String(n).toLowerCase())).filter(Boolean);
async function planWeek() {
  const a = A(), btn = $('weekBtn'), top = allPosts(a).sort((x, y) => score(y, a) - score(x, a)), best = top.slice(0, 8), worst = top.slice(-4);
  btn.disabled = true; btn.innerHTML = '<span class="spin"></span> Réflexion…';
  try {
    const r = await ai(`Tu es social media manager et creative strategist pour « ${a.name} » (niche : ${a.niche || 'non précisée'}). Plateformes : ${actPls(a).map(pl => PL[pl].n).join(', ')}.
Posts qui ont le mieux marché :
${best.map(p => postLine(p, a)).join('\n')}
Posts qui ont le moins marché :
${worst.map(p => postLine(p, a)).join('\n')}
Propose 3 idées de contenus à tourner cette semaine qui reprennent ce qui marche sans le copier. Pour chacune : "titre", "plateformes" (noms exacts parmi les plateformes du compte), "format", "accroche" (la première phrase, 15 mots maximum), "pourquoi" (une phrase qui cite le post sur lequel elle s'appuie). ${FR}
Réponds uniquement avec ce JSON : {"idees":[{"titre":"","plateformes":[""],"format":"","accroche":"","pourquoi":""}]}`);
    a.week = r; save(); $('weekBody').innerHTML = weekHTML(a); btn.textContent = 'Refaire';
  } catch (e) { $('weekBody').innerHTML = `<p class="err">${esc(errText(e))}</p>`; btn.textContent = 'Réessayer'; }
  btn.disabled = false;
}

/* ---------- Plateformes ---------- */
let curPl = null;
function vPlatforms() {
  const a = A(), pls = actPls(a); if (!pls.includes(curPl)) curPl = pls[0];
  if (!curPl) { $('main').innerHTML = head('Plateformes') + '<div class="card empty">Ajoute un identifiant dans les réglages.</div>'; return; }
  const s = stats(a, curPl), ps = allPosts(a, curPl).sort((x, y) => score(y, a) - score(x, a)), rd = a.reads['pl:' + curPl];
  $('main').innerHTML = demoBanner(a) + head('Plateformes', 'Le détail de chaque réseau et ce qui y fait la différence.', refreshBtn) + `<div class="bar-f" id="plSeg">${pls.map(pl => `<button type="button" class="chip" data-pl="${pl}" aria-pressed="${pl === curPl}"><i class="dot" style="background:${plColor(pl)}"></i>${PL[pl].n}</button>`).join('')}</div>` +
    `<div class="grid g4" style="margin-bottom:14px">${[['Abonnés', fmt(a.followers[curPl])], ['Posts suivis', s.n], [curPl === 'li' ? 'Réactions moyennes' : 'Vues moyennes', curPl === 'li' ? fmt(s.likes) : fmt(s.views)], ["Taux d'engagement", fpct(s.er)]].map(([l, v]) => `<div class="card kpi"><div class="pl">${l}</div><div class="big"><b>${v}</b></div></div>`).join('')}</div>
    <section class="card ai" style="margin-bottom:14px"><header><h2>Ce qui marche, ce qui ne marche pas</h2><button type="button" class="pri sm" id="plRead">${rd ? 'Refaire' : 'Analyser'}</button></header><div class="in ins" id="plBody">${plReadHTML(rd)}</div></section>
    <div class="grid g2"><section class="card"><header><h2>Meilleurs posts</h2></header><div class="in list">${ps.slice(0, 6).map(p => postRow(p, a)).join('') || '<div class="empty">Aucun post</div>'}</div></section><section class="card"><header><h2>Posts sous la moyenne</h2></header><div class="in list">${ps.slice(-6).reverse().filter(p => score(p, a) < 1).map(p => postRow(p, a)).join('') || '<div class="empty">Aucun</div>'}</div></section></div>`;
  $('plSeg').addEventListener('click', e => { const b = e.target.closest('[data-pl]'); if (b) { curPl = b.dataset.pl; vPlatforms(); } });
  $('plRead').addEventListener('click', readPlatform);
}
function plReadHTML(r) {
  if (!r) return '<p class="muted" style="margin:0">Une lecture de tes posts par une social media manager : ce qui fait la différence sur cette plateforme et quoi tester ensuite.</p>';
  const col = (t, xs, c) => `<div><b style="display:block;margin-bottom:8px;color:${c}">${t}</b><ul>${(xs || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  return `<div class="grid g3">${col('Ce qui marche', r.marche, 'var(--ok)')}${col('Ce qui ne marche pas', r.marche_pas, 'var(--ko)')}${col('À tester ensuite', r.a_tester, 'var(--acc)')}</div>`;
}
async function readPlatform() {
  const a = A(), pl = curPl, btn = $('plRead'), ps = allPosts(a, pl).sort((x, y) => score(y, a) - score(x, a));
  btn.disabled = true; btn.innerHTML = '<span class="spin"></span> Analyse…';
  try {
    const r = await ai(`Tu es social media manager. Analyse les posts ${PL[pl].n} du compte « ${a.name} » (niche : ${a.niche || 'non précisée'}, ${a.followers[pl] || '?'} abonnés).
Meilleurs posts :
${ps.slice(0, 8).map(p => postLine(p, a)).join('\n')}
Moins bons posts :
${ps.slice(-6).map(p => postLine(p, a)).join('\n')}
Donne 3 constats sur ce qui marche, 3 sur ce qui ne marche pas, 3 tests à lancer. Chaque constat nomme le ou les posts sur lesquels il s'appuie (début de la légende entre guillemets) et reste concret : sujet, format, accroche, moment de publication. ${FR}
Réponds uniquement avec ce JSON : {"marche":[""],"marche_pas":[""],"a_tester":[""]}`);
    a.reads['pl:' + pl] = r; save(); $('plBody').innerHTML = plReadHTML(r); btn.textContent = 'Refaire';
  } catch (e) { $('plBody').innerHTML = `<p class="err">${esc(errText(e))}</p>`; btn.textContent = 'Réessayer'; }
  btn.disabled = false;
}

/* ---------- Posts ---------- */
let pq = { q: '', pl: '', sort: 'date', n: 30 };
function vPosts() {
  const a = A();
  $('main').innerHTML = demoBanner(a) + head('Posts', "Chaque post comparé à la moyenne de sa plateforme. Clique sur une ligne pour l'audit.") +
    `<div class="bar-f"><input type="text" id="pqQ" placeholder="Rechercher dans les légendes" style="max-width:300px;border-radius:999px;height:32px;padding:0 14px" value="${esc(pq.q)}"><div class="seg" id="pqPl"><button type="button" data-v="" aria-pressed="${!pq.pl}">Tout</button>${actPls(a).map(pl => `<button type="button" data-v="${pl}" aria-pressed="${pq.pl === pl}">${PL[pl].n}</button>`).join('')}</div><span style="flex:1"></span><select id="pqS" style="width:auto;border-radius:999px;height:32px;padding:0 12px;font-size:13px"><option value="date">Plus récents</option><option value="score">Meilleur indice</option><option value="views">Plus de vues</option><option value="er">Meilleur engagement</option></select></div>
    <section class="card" style="overflow-x:auto"><table class="tbl"><thead><tr><th>Post</th><th class="hm">Date</th><th class="r">Vues</th><th class="r hm">Interactions</th><th class="r hm">Engagement</th><th class="r">Indice</th></tr></thead><tbody id="pqList"></tbody></table></section><div style="text-align:center;margin-top:14px"><button type="button" class="sec" id="pqMore">Afficher plus</button></div>`;
  $('pqS').value = pq.sort;
  const draw = () => {
    let ps = allPosts(a, pq.pl || undefined).filter(p => !pq.q || (p.caption || '').toLowerCase().includes(pq.q.toLowerCase()));
    ps.sort((x, y) => pq.sort === 'date' ? y.date.localeCompare(x.date) : pq.sort === 'views' ? (y.views || 0) - (x.views || 0) : pq.sort === 'er' ? (er(y, a) || 0) - (er(x, a) || 0) : score(y, a) - score(x, a));
    $('pqMore').hidden = ps.length <= pq.n; $('pqMore').textContent = `Afficher plus (${ps.length - pq.n} restants)`;
    $('pqList').innerHTML = ps.slice(0, pq.n).map(p => { const s = score(p, a); return `<tr data-post="${esc(p.k)}" tabindex="0"><td><div style="display:flex;gap:10px;align-items:center">${badge(p.pl)}<div><div class="cap">${esc(p.caption || '(sans légende)')}</div><div class="muted" style="font-size:12px">${esc(p.type || '')}${a.reads[p.k] ? ' · <span style="color:var(--acc)">✦ lu</span>' : ''}</div></div></div></td><td class="hm muted" style="white-space:nowrap">${fdate(p.date)}</td><td class="r">${p.views ? fmt(p.views) : '—'}</td><td class="r hm">${fmt(inter(p))}</td><td class="r hm">${fpct(er(p, a))}</td><td class="r"><span class="idx"><i style="--w:${Math.min(100, s * 50)}%;--c:${s >= 1 ? 'var(--ok)' : 'var(--line2)'}"></i><b style="font-weight:600;min-width:30px">${Math.round(s * 100)}</b></span></td></tr>`; }).join('') || '<tr><td colspan="6" class="empty">Aucun post</td></tr>';
  };
  $('pqQ').addEventListener('input', e => { pq.q = e.target.value; draw(); });
  $('pqPl').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; pq.pl = b.dataset.v; $('pqPl').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  $('pqS').addEventListener('change', e => { pq.sort = e.target.value; draw(); });
  $('pqMore').addEventListener('click', () => { pq.n += 30; draw(); });
  draw();
}

/* ---------- Audit d'un post ---------- */
let curPost = null;
function openDlg(t, body, foot, narrow) { $('dlg').classList.toggle('narrow', !!narrow); $('dT').textContent = t; $('dB').innerHTML = body; $('dF').innerHTML = foot || ''; try { if (!$('dlg').open) $('dlg').showModal(); } catch (e) { $('dlg').setAttribute('open', ''); } }
$('dX').addEventListener('click', () => $('dlg').close());
$('dlg').addEventListener('click', e => { if (e.target === $('dlg')) $('dlg').close(); });
function audit(k) {
  const a = A(), p = allPosts(a).find(x => x.k === k); if (!p) return; curPost = p;
  const s = stats(a, p.pl), rows = [['Vues', p.views, s.views], ['Likes', p.likes, s.likes], ['Commentaires', p.comments, s.comments], ['Partages', p.shares, s.shares], ['Enregistrements', p.saves, s.saves]].filter(r => r[2] > 0);
  const rd = a.reads[p.k];
  openDlg(`${PL[p.pl].n} · ${fdate(p.date)}`, `<div class="split"><div><p class="quote">« ${esc(p.caption || 'sans légende')} »</p><div class="row" style="margin-bottom:18px">${p.type ? `<span class="pill">${esc(p.type)}</span>` : ''}<span class="pill">Engagement ${fpct(er(p, a))} · moyenne ${fpct(s.er)}</span>${p.url && /^https:\/\//.test(p.url) ? `<a class="pill" href="${esc(p.url)}" target="_blank" rel="noopener">Voir le post ↗</a>` : ''}</div>
    <h3 style="font-size:13px;margin:0 0 10px;color:var(--mute);font-weight:500">Comparé au post moyen sur ${PL[p.pl].n}</h3><div class="bars">${rows.map(([l, v, m]) => { const d = m ? Math.round(((v || 0) / m - 1) * 100) : 0; return `<div class="bar"><span>${l}</span><span class="tr"><i style="width:${Math.min(100, (v || 0) / (2 * m) * 100)}%;background:${(v || 0) >= m ? 'var(--ok)' : 'var(--acc)'}"></i><i style="width:2px;left:50%;background:var(--ink)"></i></span><span class="v ${d >= 0 ? 'up' : 'down'}">${fmt(v)} · ${d >= 0 ? '+' : ''}${d} %</span></div>`; }).join('')}</div><p class="muted" style="font-size:12px;margin:8px 0 0">Le trait noir marque la moyenne.</p>
    </div><div class="card ai" style="padding:16px 18px;align-self:start"><h3 style="font-size:13.5px;margin:0 0 8px"><span style="color:var(--acc)">✦</span> Lecture creative strategist</h3><div id="readBody">${readHTML(rd)}</div></div></div>`,
    `<button type="button" class="sec" id="toIdea">Ajouter une idée</button><button type="button" class="sec" id="toAdlab">Copier pour Ad lab</button><a class="sec btn" href="${ADLAB}" target="_blank" rel="noopener">Ouvrir Ad lab ↗</a><button type="button" class="pri" id="readBtn">${rd ? 'Relire' : 'Lire ce post'}</button>`);
  $('readBtn').addEventListener('click', readPost);
  $('toIdea').addEventListener('click', () => { const r = a.reads[p.k] || {}; a.ideas.unshift({ id: uid(), title: r.idee || `Refaire : ${p.caption.slice(0, 60)}`, hook: r.accroche_suivante || '', pls: [p.pl], prio: 'Moyenne', stage: 'Idée', tags: [r.type].filter(Boolean), research: { competitors: p.url || '' }, write: {}, film: {} }); save(); $('toIdea').textContent = 'Idée ajoutée'; $('toIdea').disabled = true; });
  $('toAdlab').addEventListener('click', e => { const r = a.reads[p.k] || {}; copy([`Post ${PL[p.pl].n} de ${a.name} (${fdate(p.date)}), ${Math.round(score(p, a) * 100)} % de la performance moyenne du compte.`, `Légende : ${p.caption}`, `Chiffres : ${p.views ? fmt(p.views) + ' vues, ' : ''}${fmt(p.likes)} likes, ${fmt(p.comments)} commentaires, ${fmt(p.shares)} partages.`, a.niche ? `Niche : ${a.niche}` : '', r.angle ? `Angle : ${r.angle}` : '', r.pourquoi ? `Pourquoi il a marché : ${r.pourquoi}` : ''].filter(Boolean).join('\n'), e.currentTarget, 'Copier pour Ad lab'); });
}
function readHTML(r) {
  if (!r) return '<p class="muted" style="margin:0;font-size:14px">Le type de contenu, la mécanique de l\'accroche, l\'angle, pourquoi le post a marché ou non et quoi en faire.</p>';
  const kv = (k, v) => v ? `<div class="kv"><dt>${k}</dt><dd>${esc(v)}</dd></div>` : '';
  return `<dl style="margin:0">${kv("Type d'annonce", r.type)}${kv("Mécanique d'accroche", r.mecanique)}${kv('Angle', r.angle)}${kv('Émotion', r.emotion)}${kv('Verdict', r.pourquoi)}${kv('À refaire', r.a_refaire)}${kv('À éviter', r.a_eviter)}${kv('Prochaine idée', r.idee)}${kv('Accroche pour la suite', r.accroche_suivante)}</dl>`;
}
async function readPost() {
  const a = A(), p = curPost, btn = $('readBtn'); btn.disabled = true; btn.innerHTML = '<span class="spin"></span> Lecture…';
  try {
    const r = await ai(`Tu es creative strategist et social media manager. Lis ce post du compte « ${a.name} » (niche : ${a.niche || 'non précisée'}) :
${postLine(p, a)}
Moyenne de la plateforme : vues ${Math.round(stats(a, p.pl).views)}, engagement ${fpct(stats(a, p.pl).er)}.
Donne : "type" (le type d'annonce le plus proche parmi : ${ADTYPES}), "mecanique" (la mécanique de l'accroche parmi : ${HOOKCATS}), "angle" (en quelques mots), "emotion" (l'émotion que le post fait ressentir), "pourquoi" (en 2 phrases, pourquoi il a fait mieux ou moins bien que la moyenne, en t'appuyant sur les chiffres), "a_refaire", "a_eviter", "idee" (le prochain contenu à tourner à partir de celui-ci), "accroche_suivante" (sa première phrase, 15 mots maximum). ${FR}
Réponds uniquement avec ce JSON : {"type":"","mecanique":"","angle":"","emotion":"","pourquoi":"","a_refaire":"","a_eviter":"","idee":"","accroche_suivante":""}`);
    a.reads[p.k] = r; save(); $('readBody').innerHTML = readHTML(r); btn.textContent = 'Relire';
  } catch (e) { $('readBody').innerHTML = `<p class="err">${esc(errText(e))}</p>`; btn.textContent = 'Réessayer'; }
  btn.disabled = false;
}
function copy(txt, btn, label) {
  const done = () => { btn.textContent = 'Copié'; setTimeout(() => { btn.textContent = label; }, 2000); };
  const fb = () => { const t = document.createElement('textarea'); t.value = txt; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); ok ? done() : (btn.textContent = 'Copie bloquée'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fb); else fb();
}

/* ---------- Tendances ---------- */
let tq = { pl: '', days: 30 };
function vTrends() {
  const a = A(), since = iso(Date.now() - tq.days * DAY), on = a.hashtags.filter(h => h.on);
  const posts = on.flatMap(h => (a.trends[h.tag] || []).map(p => ({ ...p, tag: h.tag }))).filter(p => p.date >= since && (!tq.pl || p.pl === tq.pl)).sort((x, y) => y.views - x.views);
  const creators = Object.values(posts.reduce((m, p) => { const c = m[p.creator] || (m[p.creator] = { c: p.creator, v: 0, n: 0, pl: p.pl }); c.v += p.views; c.n++; return m; }, {})).sort((x, y) => y.v - x.v).slice(0, 8);
  $('main').innerHTML = demoBanner(a) + head('Tendances', 'Ce qui décolle dans les hashtags de ta niche.', '<button type="button" class="pri" id="trRefresh">Actualiser les tendances</button>') +
    `<div class="bar-f"><div class="seg" id="tqPl"><button type="button" data-v="" aria-pressed="${!tq.pl}">Tout</button><button type="button" data-v="tt" aria-pressed="${tq.pl === 'tt'}">TikTok</button><button type="button" data-v="ig" aria-pressed="${tq.pl === 'ig'}">Instagram</button></div><div class="seg" id="tqD">${[7, 30, 90].map(d => `<button type="button" data-v="${d}" aria-pressed="${tq.days === d}">${d} jours</button>`).join('')}</div></div>
    <div class="grid g3" style="margin-bottom:14px">${on.map(h => { const ps = posts.filter(p => p.tag === h.tag); return `<div class="card kpi"><div class="pl">#${esc(h.tag)}</div><div class="big"><b>${fmt(ps.reduce((s, p) => s + p.views, 0))}</b></div><span class="muted" style="font-size:12.5px;margin-top:4px">vues sur ${ps.length} posts</span>${ps[0] ? `<p style="margin:8px 0 0;font-size:13px" class="muted">Top : « ${esc(ps[0].caption.slice(0, 70))} » · ${esc(ps[0].creator)}</p>` : ''}</div>`; }).join('') || '<div class="card empty">Aucun hashtag actif. Ajoute-en ci-dessous.</div>'}</div>
    <section class="card ai" style="margin-bottom:14px"><header><h2>Ce qu'il faut en retenir</h2><button type="button" class="pri sm" id="trRead">${a.reads.trends ? 'Refaire' : 'Lire les tendances'}</button></header><div class="in ins" id="trBody">${trReadHTML(a.reads.trends)}</div></section>
    <div class="grid g21" style="margin-bottom:14px"><section class="card"><header><h2>Posts qui décollent</h2><small>${posts.length} posts</small></header><div class="in list">${posts.slice(0, 10).map(p => `<div class="li">${badge(p.pl)}<div><div class="cap">${esc(p.caption)}</div><div class="meta"><span>${esc(p.creator)}</span><span>#${esc(p.tag)}</span><span>${fdate(p.date)}</span>${p.url && /^https:\/\//.test(p.url) ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">voir ↗</a>` : ''}</div></div><div class="num">${fmt(p.views)}<small>${fmt(p.likes)} likes</small></div></div>`).join('') || '<div class="empty">Rien sur cette période</div>'}</div></section>
    <section class="card"><header><h2>Créateurs à suivre</h2></header><div class="in list">${creators.map(c => `<div class="li">${badge(c.pl)}<div><b style="font-size:14px">${esc(c.c)}</b><div class="meta">${c.n} post${c.n > 1 ? 's' : ''}</div></div><div class="num">${fmt(c.v)}<small>vues</small></div></div>`).join('') || '<div class="empty">—</div>'}</div></section></div>
    <section class="card"><header><h2>Hashtags suivis</h2><small>5 à 10 hashtags précis, pas #fyp</small></header><div class="in"><div class="list" id="tagList"></div><form class="row" id="tagAdd" style="margin-top:12px"><input type="text" id="tagIn" placeholder="ex. routinecapillaire" style="max-width:260px"><select id="tagPl" style="width:auto"><option value="both">TikTok et Instagram</option><option value="tt">TikTok</option><option value="ig">Instagram</option></select><button type="submit" class="sec">Ajouter</button></form></div></section>`;
  const tl = () => { $('tagList').innerHTML = a.hashtags.map((h, i) => `<div class="li"><span class="badge" style="background:var(--sunk);color:var(--ink)">#</span><div><b style="font-size:14px">#${esc(h.tag)}</b><div class="meta">${h.pl === 'both' ? 'TikTok et Instagram' : PL[h.pl].n}${h.on ? '' : ' · en pause'}</div></div><div class="row"><button type="button" class="sec sm" data-tp="${i}">${h.on ? 'Pause' : 'Reprendre'}</button><button type="button" class="gho sm" data-td="${i}" aria-label="Retirer">✕</button></div></div>`).join('') || '<p class="muted">Aucun hashtag.</p>'; };
  tl();
  $('tagList').addEventListener('click', e => { const p = e.target.closest('[data-tp]'), d = e.target.closest('[data-td]'); if (p) { a.hashtags[+p.dataset.tp].on = !a.hashtags[+p.dataset.tp].on; save(); vTrends(); } if (d) { a.hashtags.splice(+d.dataset.td, 1); save(); vTrends(); } });
  $('tagAdd').addEventListener('submit', e => { e.preventDefault(); const t = $('tagIn').value.trim().replace(/^#/, '').replace(/\s+/g, ''); if (!t) return; if (!a.hashtags.some(h => h.tag === t)) a.hashtags.push({ tag: t, pl: $('tagPl').value, on: true }); save(); vTrends(); });
  $('tqPl').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { tq.pl = b.dataset.v; vTrends(); } });
  $('tqD').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { tq.days = +b.dataset.v; vTrends(); } });
  $('trRead').addEventListener('click', () => readTrends(posts));
  $('trRefresh').addEventListener('click', refreshTrends);
}
function trReadHTML(r) {
  if (!r) return '<p class="muted" style="margin:0">Les sujets, formats et accroches qui reviennent dans les posts qui décollent, et 3 idées à adapter à ton compte.</p>';
  const col = (t, xs) => `<div><b style="display:block;margin-bottom:8px">${t}</b><ul>${(xs || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  return `<div class="grid g4">${col('Sujets qui montent', r.sujets)}${col('Formats', r.formats)}${col('Accroches qui reviennent', r.accroches)}${col('À adapter chez toi', r.idees)}</div>`;
}
async function readTrends(posts) {
  const a = A(), btn = $('trRead'); if (!posts.length) { $('trBody').innerHTML = '<p class="err">Aucun post sur cette période.</p>'; return; }
  btn.disabled = true; btn.innerHTML = '<span class="spin"></span> Lecture…';
  try {
    const r = await ai(`Tu es social media manager et creative strategist. Voici les posts qui font le plus de vues sur les hashtags de la niche « ${a.niche || 'non précisée'} » :
${posts.slice(0, 30).map(p => `[${PL[p.pl].n} #${p.tag} ${p.date}] ${p.creator} : « ${String(p.caption).slice(0, 180)} » ${p.views} vues, ${p.likes} likes`).join('\n')}
Donne 3 "sujets" qui montent, 3 "formats" qui reviennent, 3 "accroches" ou mécaniques d'accroche qui reviennent (avec un exemple tiré des posts), puis 3 "idees" concrètes pour le compte « ${a.name} » qui surfent dessus sans copier. ${FR}
Réponds uniquement avec ce JSON : {"sujets":[""],"formats":[""],"accroches":[""],"idees":[""]}`);
    a.reads.trends = r; save(); $('trBody').innerHTML = trReadHTML(r); btn.textContent = 'Refaire';
  } catch (e) { $('trBody').innerHTML = `<p class="err">${esc(errText(e))}</p>`; btn.textContent = 'Réessayer'; }
  btn.disabled = false;
}

/* ---------- Planificateur ---------- */
let iq = { q: '', pl: '', prio: '' };
const SC = { 'Idée': '#a39e94', 'Recherche': '#8b5cf6', 'Écriture': '#0ea5e9', 'À tourner': '#ff5b2e', 'Tourné': '#d97706', 'Montage': '#e1306c', 'Publié': '#16a34a' };
const kcard = x => `<button type="button" class="kc" draggable="true" data-idea="${x.id}"><b>${esc(x.title)}</b>${x.hook ? `<q>${esc(x.hook)}</q>` : ''}<span class="ft">${(x.pls || []).map(pl => PL[pl] ? badgeMini(pl) : '').join('')}${(x.tags || []).slice(0, 2).map(t => `<span class="tag">${esc(t)}</span>`).join('')}<span class="pr ${esc(x.prio)}">${esc(x.prio || '')}</span></span></button>`;
const badgeMini = pl => `<span class="badge b-${pl}" style="width:20px;height:20px;border-radius:6px;font-size:9px">${PL[pl].b}</span>`;
function vIdeas() {
  const a = A();
  $('main').innerHTML = head('Idées', "Glisse une carte d'une colonne à l'autre pour la faire avancer jusqu'à la publication.") +
    `<div class="bar-f"><input type="text" id="iqQ" placeholder="Rechercher" style="max-width:240px;border-radius:999px;height:32px;padding:0 14px" value="${esc(iq.q)}"><div class="seg" id="iqPl"><button type="button" data-v="" aria-pressed="${!iq.pl}">Toutes</button>${PLS.map(pl => `<button type="button" data-v="${pl}" aria-pressed="${iq.pl === pl}">${PL[pl].n}</button>`).join('')}</div><div class="seg" id="iqPr"><button type="button" data-v="" aria-pressed="${!iq.prio}">Toutes priorités</button>${PRIO.map(p => `<button type="button" data-v="${p}" aria-pressed="${iq.prio === p}">${p}</button>`).join('')}</div></div><div class="board" id="board"></div>`;
  const draw = () => {
    const xs = a.ideas.filter(x => (!iq.q || (x.title + ' ' + (x.hook || '') + ' ' + (x.tags || []).join(' ')).toLowerCase().includes(iq.q.toLowerCase())) && (!iq.pl || (x.pls || []).includes(iq.pl)) && (!iq.prio || x.prio === iq.prio));
    $('board').innerHTML = STAGES.map(s => { const c = xs.filter(x => x.stage === s); return `<section class="col" data-col="${s}"><header><i class="dot" style="background:${SC[s]}"></i>${s}<span class="n">${c.length}</span><button type="button" data-addcol="${s}" aria-label="Ajouter une idée dans ${s}">+</button></header>${c.map(kcard).join('')}</section>`; }).join('');
  };
  draw();
  const bd = $('board');
  bd.addEventListener('dragstart', e => { const k = e.target.closest('.kc'); if (!k) return; e.dataTransfer.setData('text/plain', k.dataset.idea); e.dataTransfer.effectAllowed = 'move'; k.classList.add('drag'); });
  bd.addEventListener('dragend', e => { const k = e.target.closest('.kc'); if (k) k.classList.remove('drag'); });
  bd.addEventListener('dragover', e => { const c = e.target.closest('.col'); if (!c) return; e.preventDefault(); bd.querySelectorAll('.over').forEach(x => x !== c && x.classList.remove('over')); c.classList.add('over'); });
  bd.addEventListener('dragleave', e => { const c = e.target.closest('.col'); if (c && !c.contains(e.relatedTarget)) c.classList.remove('over'); });
  bd.addEventListener('drop', e => { const c = e.target.closest('.col'); if (!c) return; e.preventDefault(); const x = a.ideas.find(i => i.id === e.dataTransfer.getData('text/plain')); if (x) { x.stage = c.dataset.col; save(); drawAcct(); } draw(); });
  bd.addEventListener('click', e => { const b = e.target.closest('[data-addcol]'); if (b) { e.stopPropagation(); quickAdd(b.dataset.addcol); } });
  $('iqQ').addEventListener('input', e => { iq.q = e.target.value; draw(); });
  [['iqPl', 'pl'], ['iqPr', 'prio']].forEach(([id, k]) => $(id).addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; iq[k] = b.dataset.v; $(id).querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
}
function quickAdd(stage = 'Idée') {
  openDlg('Nouvelle idée', `<div class="grid" style="gap:14px"><div><label for="qaT">L'idée en une ligne</label><input type="text" id="qaT" placeholder="ex. Mon wash day en temps réel, sans couper"></div><div><label for="qaH">Accroche (facultatif)</label><input type="text" id="qaH" placeholder="La première phrase de la vidéo"></div><div><span class="lbl">Plateformes</span><div class="row" id="qaPl">${PLS.map(pl => `<button type="button" class="chip" data-pl="${pl}" aria-pressed="false"><i class="dot" style="background:${plColor(pl)}"></i>${PL[pl].n}</button>`).join('')}</div></div><div><span class="lbl">Priorité</span><div class="seg" id="qaPr">${PRIO.map(p => `<button type="button" data-v="${p}" aria-pressed="${p === 'Moyenne'}">${p}</button>`).join('')}</div></div><p class="err" id="qaE"></p></div>`, `<button type="button" class="sec" id="qaNo">Annuler</button><button type="button" class="pri" id="qaOk">Ajouter dans « ${esc(stage)} »</button>`, true);
  setTimeout(() => $('qaT') && $('qaT').focus(), 50);
  $('qaPl').addEventListener('click', e => { const b = e.target.closest('[data-pl]'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  $('qaPr').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) $('qaPr').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $('qaNo').addEventListener('click', () => $('dlg').close());
  const ok = () => { const t = $('qaT').value.trim(); if (!t) { $('qaE').textContent = "Écris l'idée en une ligne."; return; } A().ideas.unshift({ id: uid(), title: t, hook: $('qaH').value.trim(), pls: [...$('qaPl').querySelectorAll('[aria-pressed=true]')].map(b => b.dataset.pl), prio: $('qaPr').querySelector('[aria-pressed=true]').dataset.v, stage, tags: [], research: {}, write: {}, film: {} }); save(); $('dlg').close(); if (location.hash !== '#ideas') location.hash = 'ideas'; else route(); };
  $('qaOk').addEventListener('click', ok); $('qaT').addEventListener('keydown', e => { if (e.key === 'Enter') ok(); });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-idea]'); if (b) editIdea(b.dataset.idea); });
function editIdea(id) {
  const a = A(), x = a.ideas.find(i => i.id === id); if (!x) return;
  openDlg('Idée', `<div class="grid" style="gap:12px"><div><label for="eT">Titre</label><input type="text" id="eT" value="${esc(x.title)}"></div><div><label for="eH">Accroche</label><input type="text" id="eH" value="${esc(x.hook)}"></div><div><span class="lbl">Plateformes</span><div class="seg" id="ePl">${PLS.map(pl => `<button type="button" data-pl="${pl}" aria-pressed="${(x.pls || []).includes(pl)}">${PL[pl].n}</button>`).join('')}</div></div><div class="grid g2"><div><label for="ePr">Priorité</label><select id="ePr">${PRIO.map(p => `<option${p === x.prio ? ' selected' : ''}>${p}</option>`).join('')}</select></div><div><label for="eSt">Étape</label><select id="eSt">${STAGES.map(p => `<option${p === x.stage ? ' selected' : ''}>${p}</option>`).join('')}</select></div></div><div><label for="eTg">Étiquettes (séparées par des virgules)</label><input type="text" id="eTg" value="${esc((x.tags || []).join(', '))}"></div></div>`,
    `<button type="button" class="gho" id="eDel" style="color:var(--ko);margin-right:auto">Supprimer</button><a class="sec btn" href="#research" data-go="${x.id}">Recherche</a><a class="sec btn" href="#write" data-go="${x.id}">Écriture</a><button type="button" class="pri" id="eOk">Enregistrer</button>`);
  $('ePl').addEventListener('click', e => { const b = e.target.closest('[data-pl]'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  const commit = () => { x.title = $('eT').value.trim() || x.title; x.hook = $('eH').value.trim(); x.pls = [...$('ePl').querySelectorAll('[aria-pressed=true]')].map(b => b.dataset.pl); x.prio = $('ePr').value; x.stage = $('eSt').value; x.tags = $('eTg').value.split(',').map(s => s.trim()).filter(Boolean); save(); };
  $('eOk').addEventListener('click', () => { commit(); $('dlg').close(); route(); });
  $('dF').querySelectorAll('[data-go]').forEach(l => l.addEventListener('click', () => { commit(); curIdea = x.id; $('dlg').close(); }));
  $('eDel').addEventListener('click', () => { $('eDel').textContent === 'Confirmer la suppression' ? (a.ideas.splice(a.ideas.indexOf(x), 1), save(), $('dlg').close(), route()) : ($('eDel').textContent = 'Confirmer la suppression'); });
}
let curIdea = null;
function ideaPicker(a) { if (!a.ideas.find(i => i.id === curIdea)) curIdea = (a.ideas[0] || {}).id; return a.ideas.length ? `<select id="ipSel" style="max-width:420px">${a.ideas.map(i => `<option value="${i.id}"${i.id === curIdea ? ' selected' : ''}>${esc(i.title)}</option>`).join('')}</select>` : ''; }
function bindPicker(fn) { const s = $('ipSel'); if (s) s.addEventListener('change', e => { curIdea = e.target.value; fn(); }); }
const field = (x, grp, k, l, ph, rows) => `<div><label for="f_${k}">${l}</label>${rows ? `<textarea id="f_${k}" data-g="${grp}" data-k="${k}" rows="${rows}" placeholder="${esc(ph)}">${esc((x[grp] || {})[k] || '')}</textarea>` : `<input type="text" id="f_${k}" data-g="${grp}" data-k="${k}" placeholder="${esc(ph)}" value="${esc((x[grp] || {})[k] || '')}">`}</div>`;
function bindFields(x) { $('main').querySelectorAll('[data-g]').forEach(el => el.addEventListener('input', () => { (x[el.dataset.g] = x[el.dataset.g] || {})[el.dataset.k] = el.value; save(); const c = $('c_' + el.dataset.k); if (c) c.textContent = el.value.length; })); }
function vResearch() {
  const a = A(); $('main').innerHTML = head('Recherche', "Tout ce qui nourrit une idée avant de l'écrire.", ideaPicker(a));
  const x = a.ideas.find(i => i.id === curIdea); if (!x) { $('main').insertAdjacentHTML('beforeend', '<div class="card empty">Ajoute d\'abord une idée.</div>'); return; }
  $('main').insertAdjacentHTML('beforeend', `<div class="grid g2">${[['links', "Liens d'inspiration", 'Un lien par ligne'], ['competitors', 'Posts de concurrents', 'Lien et ce qui marche chez eux'], ['questions', "Questions de l'audience", 'Ce que les gens demandent en commentaires'], ['keywords', 'Mots-clés', 'Mots que ta cible tape ou dit'], ['hooks', "Idées d'accroches", 'Une par ligne']].map(([k, l, ph]) => `<section class="card"><div class="in">${field(x, 'research', k, l, ph, 5)}</div></section>`).join('')}</div>`);
  bindPicker(vResearch); bindFields(x);
}
function vWrite() {
  const a = A(); $('main').innerHTML = head('Écriture', "L'accroche, le script en trois temps et la légende.", ideaPicker(a));
  const x = a.ideas.find(i => i.id === curIdea); if (!x) { $('main').insertAdjacentHTML('beforeend', '<div class="card empty">Ajoute d\'abord une idée.</div>'); return; }
  const w = x.write || {};
  $('main').insertAdjacentHTML('beforeend', `<section class="card" style="margin-bottom:14px"><header><h2>${esc(x.title)}</h2><button type="button" class="pri sm" id="wAI">Écrire avec l'IA</button></header><div class="in grid" style="gap:14px">${field(x, 'write', 'hook', 'Accroche (3 premières secondes)', x.hook || '', 0)}<div class="grid g3">${field(x, 'write', 'a', '1. Accroche développée', 'Ce qu\'on voit et entend au début', 6)}${field(x, 'write', 'b', '2. Corps', 'Le cœur du contenu', 6)}${field(x, 'write', 'c', "3. Appel à l'action", 'Ce qu\'on demande à la fin', 6)}</div><div>${field(x, 'write', 'caption', 'Légende', 'La légende du post', 4)}<p class="muted" style="font-size:12px;margin:4px 0 0"><span id="c_caption">${(w.caption || '').length}</span> caractères</p></div><p class="err" id="wErr"></p></div></section>`);
  bindPicker(vWrite); bindFields(x);
  $('wAI').addEventListener('click', async () => {
    const btn = $('wAI'); btn.disabled = true; btn.innerHTML = '<span class="spin"></span> Écriture…'; $('wErr').textContent = '';
    try {
      const r = await ai(`Tu es social media manager et creative strategist pour « ${a.name} » (niche : ${a.niche || 'non précisée'}). Écris le script de ce contenu pour ${(x.pls || []).map(pl => PL[pl].n).join(', ') || 'Instagram et TikTok'}.
Idée : ${x.title}
Accroche de départ : ${x.hook || 'aucune'}
Recherche : ${JSON.stringify(x.research || {})}
Règles : l'accroche arrête le scroll en moins de 3 secondes et fait ressentir une douleur ou une envie concrète. Le corps tient ses promesses avec du concret. L'appel à l'action est précis. La légende reprend l'accroche, apporte de la valeur et finit par une question ou un appel à l'action. ${FR}
Réponds uniquement avec ce JSON : {"hook":"","a":"","b":"","c":"","caption":""}`);
      x.write = { ...(x.write || {}), ...r }; if (STAGES.indexOf(x.stage) < 2) x.stage = 'Écriture'; save(); vWrite();
    } catch (e) { $('wErr').textContent = errText(e); btn.disabled = false; btn.textContent = "Écrire avec l'IA"; }
  });
}
const FSTAGES = ['À tourner', 'Tourné', 'Montage', 'Publié'];
let wk = 0;
function vFilm() {
  const a = A(), t = new Date(); t.setHours(0, 0, 0, 0); const mon = new Date(t); mon.setDate(t.getDate() - ((t.getDay() + 6) % 7) + wk * 7);
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); return d; }), td = today();
  const rng = `${days[0].toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} au ${days[6].toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}`;
  const toPlan = a.ideas.filter(x => ['Écriture', 'À tourner'].includes(x.stage) && !(x.film || {}).date), inProg = a.ideas.filter(x => ['À tourner', 'Tourné', 'Montage'].includes(x.stage) && (x.film || {}).date);
  $('main').innerHTML = head('Tournage', `Semaine du ${rng}`, `<button type="button" class="sec sm" data-wk="-1" aria-label="Semaine précédente">←</button><button type="button" class="sec sm" data-wk="0">Aujourd'hui</button><button type="button" class="sec sm" data-wk="1" aria-label="Semaine suivante">→</button>`) +
    `<div class="bar-f"><span class="pill"><i class="dot" style="background:var(--acc)"></i>Tournage</span><span class="pill"><i class="dot" style="background:var(--ok)"></i>Publication</span><span class="muted" style="font-size:12.5px">Clique sur un événement pour ouvrir le plan de tournage.</span></div>
    <div class="cal" style="margin-bottom:14px">${days.map(d => { const k = iso(d), ev = a.ideas.flatMap(x => [(x.film || {}).date === k ? ['Tournage', 'var(--acc)', x] : null, (x.film || {}).pub === k ? ['Publication', 'var(--ok)', x] : null].filter(Boolean)); return `<div class="${k === td ? 'today' : ''}"><div class="dh"><b>${d.getDate()}</b>${d.toLocaleDateString('fr-FR', { weekday: 'short' })}</div>${ev.map(([l, c, x]) => `<button type="button" class="ev" style="--c:${c}" data-film="${x.id}"><small>${l}</small>${esc(x.title)}</button>`).join('')}</div>`; }).join('')}</div>
    <div class="grid g2"><section class="card"><header><h2>À planifier</h2><small>${toPlan.length}</small></header><div class="in list">${toPlan.map(x => `<div class="li"><i class="dot" style="background:${SC[x.stage]}"></i><div><b style="font-size:13.5px;font-weight:600">${esc(x.title)}</b><div class="meta"><span>${esc(x.stage)}</span></div></div><button type="button" class="sec sm" data-film="${x.id}">Planifier</button></div>`).join('') || '<div class="empty">Tout est planifié</div>'}</div></section>
    <section class="card"><header><h2>En cours</h2><small>${inProg.length}</small></header><div class="in list">${inProg.map(x => `<div class="li"><i class="dot" style="background:${SC[x.stage]}"></i><div><b style="font-size:13.5px;font-weight:600">${esc(x.title)}</b><div class="meta"><span>${esc(x.stage)}</span><span>tournage ${fdate(x.film.date)}</span>${x.film.pub ? `<span>publication ${fdate(x.film.pub)}</span>` : ''}</div></div><button type="button" class="gho sm" data-next="${x.id}">Étape suivante →</button></div>`).join('') || '<div class="empty">Rien en cours</div>'}</div></section></div>`;
  $('main').querySelectorAll('[data-wk]').forEach(b => b.addEventListener('click', () => { const v = +b.dataset.wk; wk = v ? wk + v : 0; vFilm(); }));
}
document.addEventListener('click', e => {
  const n = e.target.closest('[data-next]'); if (n) { const x = A().ideas.find(i => i.id === n.dataset.next); x.stage = FSTAGES[FSTAGES.indexOf(x.stage) + 1]; save(); vFilm(); return; }
  const f = e.target.closest('[data-film]'); if (!f) return; const a = A(), x = a.ideas.find(i => i.id === f.dataset.film); const fl = x.film = x.film || {}, w = x.write || {};
  openDlg(`Plan de tournage · ${x.title}`, `<div class="grid g2" style="gap:14px"><div><span class="lbl">Script</span><div style="font-size:13.5px;background:var(--sunk);border-radius:10px;padding:12px;white-space:pre-wrap">${esc([w.hook && 'Accroche : ' + w.hook, w.a, w.b, w.c].filter(Boolean).join('\n\n') || "Pas encore de script. Écris-le dans l'onglet Écriture.")}</div></div><div class="grid" style="gap:12px"><div><label for="fS">Liste des plans</label><textarea id="fS" rows="8" placeholder="Un plan par ligne : cadrage, action, texte à l'écran">${esc(fl.shots || '')}</textarea></div><div class="grid g2"><div><label for="fD">Tournage</label><input type="date" id="fD" value="${esc(fl.date || '')}"></div><div><label for="fP">Publication</label><input type="date" id="fP" value="${esc(fl.pub || '')}"></div></div></div></div>`, '<button type="button" class="pri" id="fOk">Enregistrer</button>');
  $('fOk').addEventListener('click', () => { fl.shots = $('fS').value; fl.date = $('fD').value; fl.pub = $('fP').value; save(); $('dlg').close(); if (location.hash === '#film') vFilm(); });
});

/* ---------- Réglages ---------- */
function vSettings() {
  const a = A();
  $('main').innerHTML = head('Réglages', a.demo ? 'Compte d\'exemple : tu peux le garder pour comparer ou le supprimer.' : 'Ton compte et ses identifiants.') +
    `<div class="grid g21"><section class="card"><header><h2>Compte</h2></header><div class="in grid" style="gap:14px">
    <div class="grid g2"><div><label for="sN">Nom</label><input type="text" id="sN" value="${esc(a.name)}"></div><div><label for="sNi">Niche</label><input type="text" id="sNi" placeholder="ex. Restaurant italien à Lyon" value="${esc(a.niche)}"></div></div>
    <div class="grid g2">${[['ig', 'Instagram', 'nom_du_compte'], ['tt', 'TikTok', 'nom_du_compte'], ['yt', 'YouTube', '@chaine ou lien'], ['li', 'LinkedIn', 'lien du profil ou de la page']].map(([pl, l, ph]) => `<div><label for="sh_${pl}"><i class="dot" style="background:${PL[pl].c}"></i> ${l}</label><input type="text" id="sh_${pl}" placeholder="${ph}" value="${esc(a.handles[pl])}"></div>`).join('')}</div>
    <div class="grid g2"><div><label for="sLt">Type de compte LinkedIn</label><select id="sLt"><option value="profil">Profil</option><option value="entreprise">Page entreprise</option></select></div><div><label for="sLf">Abonnés LinkedIn (à taper)</label><input type="number" id="sLf" min="0" value="${a.followers.li || ''}"></div></div>
    <div class="grid g2"><div><label for="sG">Objectif de posts par semaine</label><input type="number" id="sG" min="1" max="30" value="${a.goal}"></div><div><label for="sMax">Posts récupérés par plateforme</label><select id="sMax"><option>20</option><option>30</option><option>50</option></select></div></div>
    <div class="row"><button type="button" class="pri" id="sSave">Enregistrer</button>${refreshBtn}<span class="muted" id="sMsg" style="font-size:13px"></span></div></div></section>
    <div class="grid" style="align-content:start"><section class="card"><header><h2>Récupérer les chiffres</h2></header><div class="in" style="font-size:14px"><p style="margin:0 0 10px">Social pulse lit les chiffres publics avec ton connecteur Apify. À ajouter une fois sur claude.ai, dans Paramètres puis Connecteurs : un connecteur personnalisé nommé <b>Apify Social</b>.</p><details><summary style="cursor:pointer;font-weight:500">Voir l'adresse du connecteur</summary><code style="display:block;margin-top:8px;font-size:12px;word-break:break-all;background:var(--sunk);padding:10px;border-radius:8px">https://mcp.apify.com/?tools=apify/instagram-profile-scraper,apify/instagram-hashtag-scraper,clockworks/tiktok-scraper,streamers/youtube-channel-scraper,harvestapi/linkedin-profile-posts,harvestapi/linkedin-company-posts,get-actor-run,get-dataset-items</code></details><p class="muted" style="margin:10px 0 0;font-size:13px">Seuls les chiffres publics sont lus : pas la portée ni le temps de visionnage.</p></div></section>
    <section class="card"><header><h2>Sauvegarde</h2></header><div class="in grid" style="gap:10px"><p class="muted" style="margin:0;font-size:13px">Tout est gardé dans ce navigateur. Copie une sauvegarde pour la retrouver ailleurs.</p><div class="row"><button type="button" class="sec sm" id="sExp">Copier la sauvegarde</button><button type="button" class="sec sm" id="sImp">Importer</button></div></div></section>
    <section class="card"><header><h2>Zone sensible</h2></header><div class="in"><button type="button" class="gho" id="sDel" style="color:var(--ko)">Supprimer ce compte</button></div></section></div></div>`;
  $('sLt').value = a.liType || 'profil'; $('sMax').value = String(a.max || 30);
  $('sSave').addEventListener('click', () => { a.name = $('sN').value.trim() || a.name; a.niche = $('sNi').value.trim(); PLS.forEach(pl => { a.handles[pl] = $('sh_' + pl).value.trim().replace(/^@(?!.*youtube)/, pl === 'yt' ? '@' : ''); }); a.liType = $('sLt').value; a.followers.li = +$('sLf').value || 0; a.goal = Math.max(1, +$('sG').value || 4); a.max = +$('sMax').value; if (a.demo && PLS.some(pl => a.handles[pl] !== demoAccount().handles[pl])) delete a.demo; save(); drawAcct(); $('sMsg').textContent = 'Enregistré'; setTimeout(() => { const m = $('sMsg'); if (m) m.textContent = ''; }, 2000); });
  $('sExp').addEventListener('click', e => copy(JSON.stringify(S), e.currentTarget, 'Copier la sauvegarde'));
  $('sImp').addEventListener('click', () => { openDlg('Importer une sauvegarde', '<label for="impT">Colle ta sauvegarde</label><textarea id="impT" rows="8"></textarea><p class="err" id="impE"></p>', '<button type="button" class="pri" id="impOk">Importer</button>'); $('impOk').addEventListener('click', () => { try { const v = JSON.parse($('impT').value); if (!v.accounts) throw 0; S = v; save(); $('dlg').close(); route(); } catch (e) { $('impE').textContent = "Ce n'est pas une sauvegarde valide."; } }); });
  $('sDel').addEventListener('click', () => { openDlg('Supprimer ce compte ?', `<p style="margin:0">« ${esc(a.name)} », ses chiffres et ses idées seront supprimés de ce navigateur. Ce n'est pas réversible.</p>`, '<button type="button" class="sec" id="delNo">Annuler</button><button type="button" class="pri" id="delOk" style="background:var(--ko)">Supprimer</button>'); $('delNo').addEventListener('click', () => $('dlg').close()); $('delOk').addEventListener('click', () => { S.accounts = S.accounts.filter(x => x !== a); if (!S.accounts.length) S.accounts.push(blankAccount('Mon compte')); S.cur = S.accounts[0].id; save(); $('dlg').close(); location.hash = 'overview'; route(); }); });
}

/* ---------- Récupération des chiffres (Apify Social) ---------- */
const SRV = 'Apify Social';
function payloadOf(r) {
  let x = r && (r.payload ?? r.structuredContent ?? r.result ?? r);
  if (x && typeof x === 'object' && Array.isArray(x.content)) { const t = x.content.map(c => c.text || '').join(''); try { x = JSON.parse(t); } catch (e) { x = t; } }
  if (typeof x === 'string') { try { x = JSON.parse(x); } catch (e) {} }
  if (x && typeof x.body === 'string') { try { x = JSON.parse(x.body); } catch (e) {} }
  return x;
}
async function callT(tool, input) { const m = mcp || await mready; if (!m) throw { code: 'no_mcp' }; return payloadOf(await m.callTool(SRV, tool, input)); }
async function runActor(tool, input, onTick) {
  let r = await callT(tool, input);
  if (Array.isArray(r)) return r;
  if (r && Array.isArray(r.items)) return r.items;
  const runId = r && (r.runId || (r.run && r.run.id) || r.id); if (!runId) throw { msg: 'Réponse inattendue du scraper.' };
  let status = r.status || (r.run && r.run.status);
  for (let i = 0; i < 30 && !/SUCCEEDED|FAILED|ABORTED|TIMED/.test(status || ''); i++) { onTick && onTick(); const s = await callT('get-actor-run', { runId, waitSecs: 20 }); status = s && (s.status || (s.data && s.data.status)); }
  if (!/SUCCEEDED/.test(status || '')) throw { msg: `Le scraper n'a pas abouti (${status || 'délai dépassé'}).` };
  const d = await callT('get-dataset-items', { runId, clean: true, limit: 200 });
  return (d && (d.items || d.data && d.data.items)) || (Array.isArray(d) ? d : []);
}
const num = v => +v || 0;
const dstr = v => { if (!v) return ''; const d = typeof v === 'number' ? new Date(v < 1e12 ? v * 1000 : v) : new Date(v); return isNaN(d) ? '' : iso(d); };
const FETCH = {
  async ig(a, h, max) {
    const items = await runActor('apify--instagram-profile-scraper', { usernames: [h], resultsLimit: max });
    const pr = items[0] || {}; a.followers.ig = num(pr.followersCount);
    return (pr.latestPosts || []).slice(0, max).map((p, i) => ({ k: 'ig-' + (p.shortCode || p.id || i), pl: 'ig', date: dstr(p.timestamp), caption: p.caption || '', type: p.type === 'Video' ? 'Reel' : p.type === 'Sidecar' ? 'Carrousel' : 'Photo', views: num(p.videoViewCount || p.videoPlayCount), likes: Math.max(0, num(p.likesCount)), comments: num(p.commentsCount), shares: 0, saves: 0, url: p.url || (p.shortCode ? `https://www.instagram.com/p/${p.shortCode}/` : '') }));
  },
  async tt(a, h, max) {
    const items = await runActor('clockworks--tiktok-scraper', { profiles: [h.replace(/^@/, '')], resultsPerPage: max, profileScrapeSections: ['videos'] });
    const f = items.find(x => x.authorMeta) || {}; if (f.authorMeta) a.followers.tt = num(f.authorMeta.fans);
    return items.filter(x => x.id).slice(0, max).map(p => ({ k: 'tt-' + p.id, pl: 'tt', date: dstr(p.createTimeISO || p.createTime), caption: p.text || '', type: 'Vidéo', views: num(p.playCount), likes: num(p.diggCount), comments: num(p.commentCount), shares: num(p.shareCount), saves: num(p.collectCount), url: p.webVideoUrl || '' }));
  },
  async yt(a, h, max) {
    const url = /^https?:/.test(h) ? h : `https://www.youtube.com/${h.startsWith('@') ? h : '@' + h}`;
    const items = await runActor('streamers--youtube-channel-scraper', { startUrls: [{ url }], maxResults: max, maxResultsShorts: Math.round(max / 2), maxResultStreams: 0 });
    const f = items.find(x => x.numberOfSubscribers || x.aboutChannelInfo) || {}; const subs = num(f.numberOfSubscribers || (f.aboutChannelInfo || {}).numberOfSubscribers); if (subs) a.followers.yt = subs;
    return items.filter(x => x.id || x.url).slice(0, max).map(p => ({ k: 'yt-' + (p.id || p.url), pl: 'yt', date: dstr(p.date || p.uploadDate), caption: p.title || '', type: /shorts/.test(p.url || '') ? 'Short' : 'Vidéo', views: num(p.viewCount), likes: num(p.likes), comments: num(p.commentsCount), shares: 0, saves: 0, url: p.url || '' }));
  },
  async li(a, h, max) {
    const url = /^https?:/.test(h) ? h : (a.liType === 'entreprise' ? `https://www.linkedin.com/company/${h}/` : `https://www.linkedin.com/in/${h}/`);
    const items = await runActor(a.liType === 'entreprise' ? 'harvestapi--linkedin-company-posts' : 'harvestapi--linkedin-profile-posts', { targetUrls: [url], maxPosts: max });
    return items.filter(x => x.content || x.id).slice(0, max).map((p, i) => { const e = p.engagement || {}; return { k: 'li-' + (p.id || i), pl: 'li', date: dstr((p.postedAt && (p.postedAt.timestamp || p.postedAt.date)) || p.postedAt), caption: p.content || '', type: p.type || 'Post', views: 0, likes: num(e.likes ?? e.reactions), comments: num(e.comments), shares: num(e.shares), saves: 0, url: p.linkedinUrl || p.url || '' }; });
  }
};
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act="refresh"]'); if (!b) return;
  const a = A(), pls = PLS.filter(pl => (a.handles[pl] || '').trim()), max = a.max || 30;
  if (!pls.length) { toast('Ajoute au moins un identifiant dans les réglages.'); location.hash = 'settings'; return; }
  openDlg('Actualisation des chiffres', `<div class="list" id="rfList">${pls.map(pl => `<div class="li">${badge(pl)}<div><b style="font-size:14px">${PL[pl].n}</b><div class="meta" id="rf_${pl}">En attente</div></div><span id="rfs_${pl}"></span></div>`).join('')}</div><p class="muted" style="font-size:13px;margin:12px 0 0">Chaque plateforme prend de 20 secondes à 2 minutes. Garde la page ouverte.</p>`, '');
  let ok = 0;
  for (const pl of pls) {
    const m = $('rf_' + pl), s = $('rfs_' + pl); s.innerHTML = '<span class="spin"></span>'; m.textContent = 'Lecture du compte…';
    try { const ps = await FETCH[pl](a, a.handles[pl].trim(), max, () => { m.textContent = 'Le scraper travaille…'; }); a.posts[pl] = ps; ok++; m.textContent = `${ps.length} posts · ${fmt(a.followers[pl])} abonnés`; s.textContent = '✓'; }
    catch (err) { m.textContent = errText(err); m.className = 'meta err'; s.textContent = '✕'; if (err && err.code === 'no_mcp') break; }
  }
  if (ok) { delete a.demo; a.asOf = today(); a.reads = Object.fromEntries(Object.entries(a.reads).filter(([k]) => k === 'trends')); a.week = null; save(); }
  $('dF').innerHTML = '<button type="button" class="pri" id="rfOk">Voir le tableau de bord</button>'; $('rfOk').addEventListener('click', () => { $('dlg').close(); location.hash = 'overview'; route(); });
});
async function refreshTrends() {
  const a = A(), on = a.hashtags.filter(h => h.on); if (!on.length) { toast('Ajoute au moins un hashtag.'); return; }
  openDlg('Actualisation des tendances', `<div class="list">${on.map((h, i) => `<div class="li"><span class="badge" style="background:var(--sunk);color:var(--ink)">#</span><div><b style="font-size:14px">#${esc(h.tag)}</b><div class="meta" id="tg_${i}">En attente</div></div><span id="tgs_${i}"></span></div>`).join('')}</div>`, '');
  for (const [i, h] of on.entries()) {
    const m = $('tg_' + i), s = $('tgs_' + i); s.innerHTML = '<span class="spin"></span>'; m.textContent = 'Recherche…';
    try {
      const out = [];
      if (h.pl !== 'ig') { const it = await runActor('clockworks--tiktok-scraper', { hashtags: [h.tag], resultsPerPage: 30 }); out.push(...it.filter(p => p.id).map(p => ({ pl: 'tt', creator: '@' + ((p.authorMeta || {}).name || ''), caption: p.text || '', views: num(p.playCount), likes: num(p.diggCount), date: dstr(p.createTimeISO || p.createTime), url: p.webVideoUrl || '' }))); }
      if (h.pl !== 'tt') { const it = await runActor('apify--instagram-hashtag-scraper', { hashtags: [h.tag], resultsLimit: 30 }); out.push(...it.map(p => ({ pl: 'ig', creator: '@' + (p.ownerUsername || ''), caption: p.caption || '', views: num(p.videoViewCount || p.videoPlayCount || p.likesCount), likes: num(p.likesCount), date: dstr(p.timestamp), url: p.url || '' }))); }
      a.trends[h.tag] = out; save(); m.textContent = `${out.length} posts`; s.textContent = '✓';
    } catch (err) { m.textContent = errText(err); m.className = 'meta err'; s.textContent = '✕'; if (err && err.code === 'no_mcp') break; }
  }
  delete a.reads.trends; save();
  $('dF').innerHTML = '<button type="button" class="pri" id="tgOk">Voir les tendances</button>'; $('tgOk').addEventListener('click', () => { $('dlg').close(); vTrends(); });
}

route();
}
