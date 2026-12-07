/* Leest de tekst van een Nederlandse brief en haalt schuldeiser, bedragen, kenmerk, datum en soort eruit. Draait alleen op het toestel. */
(function (root) {
  const MONTHS = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
  const KNOWN = [
    ['bnpl', ['klarna','afterpay','riverty','in3','billink','tinka','achteraf betalen']],
    ['cjib', ['cjib','centraal justitieel incassobureau']],
    ['duo', ['duo','dienst uitvoering onderwijs']],
    ['belasting', ['belastingdienst','toeslagen','gemeentelijke belastingen','svhw','bsgw','gbhw','waterschap']],
    ['zorg', ['zorgverzekering','zilveren kruis','menzis','cz zorgverzekeringen','vgz','zorg en zekerheid','dsw','ditzo','fbto','interpolis zorg','ohra','anderzorg','univé zorg','zekur','eigen risico']],
    ['energie', ['eneco','vattenfall','essent','energiedirect','budget energie','oxxio','greenchoice','vandebron','frank energie','vitens','evides','dunea','oasen','energie','drinkwater']],
    ['huur', ['huurachterstand','woningstichting','woonstichting','woonkracht','woonbron','havensteder','vestia','staedion','haag wonen','woonzorg','huur']],
    ['telefoon', ['kpn','vodafone','odido','t-mobile','ziggo','tele2','simyo','lebara','youfone','delta fiber','abonnement']],
    ['webshop', ['bol.com','zalando','wehkamp','coolblue','fitness','basic-fit','sportschool','netflix','spotify','webshop']]
  ];
  const NAMES = ['Klarna','Afterpay','Riverty','in3','Billink','Tinka','CJIB','DUO','Belastingdienst','Zilveren Kruis','Menzis','CZ','VGZ','Zorg en Zekerheid','DSW','Ditzo','FBTO','Eneco','Vattenfall','Essent','EnergieDirect','Budget Energie','Oxxio','Greenchoice','Vandebron','Vitens','Evides','Dunea','Oasen','KPN','Vodafone','Odido','T-Mobile','Ziggo','Tele2','Simyo','Lebara','Youfone','bol.com','Zalando','Wehkamp','Coolblue','Basic-Fit','Woonkracht10','Woonbron','Havensteder','Staedion','Intrum','Lindorff','Flanderijn','GGN','Hoist','Arvato','EOS','Cannock','Vesting Finance','Ultimoo','Collectief Incasso','Infinance','Straetus','Incasso Zakelijk'];
  const COLLECTORS = ['intrum','lindorff','flanderijn','ggn','hoist','arvato','eos','cannock','vesting finance','ultimoo','infinance','straetus','incassobureau','incasso b.v','gerechtsdeurwaarder','deurwaarder'];
  const num = s => { s = s.replace(/[^\d.,]/g, ''); if (/,\d{1,2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else if (/\.\d{1,2}$/.test(s) && !/,/.test(s)) {} else s = s.replace(/[.,]/g, ''); const v = parseFloat(s); return isFinite(v) ? v : null; };
  const AMT = /(?:€|eur|euro)\s*([0-9]{1,3}(?:[.\s][0-9]{3})*(?:,[0-9]{1,2}|,-)?|[0-9]+(?:,[0-9]{1,2})?)|([0-9]{1,3}(?:\.[0-9]{3})*,[0-9]{2})/gi;
  function amounts(line) { const out = []; let m; AMT.lastIndex = 0; while ((m = AMT.exec(line))) { const v = num((m[1] || m[2]).replace(',-', ',00')); if (v !== null && v > 0 && v < 1e6) out.push(v); } return out; }
  function pickLine(lines, words) { for (const w of words) { for (let i = 0; i < lines.length; i++) { if (lines[i].toLowerCase().includes(w)) { const a = amounts(lines[i]); if (a.length) return a[a.length - 1]; const b = lines[i + 1] ? amounts(lines[i + 1]) : []; if (b.length) return b[b.length - 1]; } } } return null; }
  function dates(text) {
    const out = []; let m;
    const r1 = /\b(\d{1,2})[-\/. ](\d{1,2})[-\/. ](20\d{2})\b/g; while ((m = r1.exec(text))) out.push({ i: m.index, d: iso(+m[3], +m[2], +m[1]) });
    const r2 = new RegExp('\\b(\\d{1,2})\\s+(' + MONTHS.join('|') + ')\\s+(20\\d{2})', 'gi'); while ((m = r2.exec(text))) out.push({ i: m.index, d: iso(+m[3], MONTHS.indexOf(m[2].toLowerCase()) + 1, +m[1]) });
    return out.filter(x => x.d);
  }
  function iso(y, mo, d) { if (mo < 1 || mo > 12 || d < 1 || d > 31) return null; return y + '-' + String(mo).padStart(2, '0') + '-' + String(d).padStart(2, '0'); }
  function parse(text) {
    const clean = text.replace(/\r/g, '');
    const lines = clean.split('\n').map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const low0 = clean.toLowerCase();
    // namen van instanties die op een status lijken weghalen voor de statuscheck
    const low = low0.replace(/centraal justitieel incassobureau/g, 'cjib').replace(/[a-z]+ incasso(?:bureau)?\s+b\.?v\.?/g, 'bedrijf');
    // soort brief
    let stat = 'rekening';
    if (/deurwaarder|exploot|dagvaarding|beslag|betekening/.test(low)) stat = 'deurwaarder';
    else if (/incassokosten|incassobureau|incasso-?opdracht|ter incasso|sommatie|veertiendagenbrief|14-dagenbrief|buitengerechtelijke|namens onze cli/.test(low)) stat = 'incasso';
    else if (/aanmaning|herinnering|achterstand|nog niet (?:ont|be)/.test(low)) stat = 'aanmaning';
    // soort schuld
    let kind = 'overig';
    for (const [k, ws] of KNOWN) { if (ws.some(w => new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(low))) { kind = k; break; } }
    // schuldeiser
    let who = '';
    const opdr = clean.match(/(?:in opdracht van|namens|vordering van|uw schuld bij|onze cli[eë]nt(?:e)?,?)\s*:?\s*([A-Z][\w&.\- ]{1,40})/i);
    const found = NAMES.filter(n => new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(clean));
    const collector = found.find(n => COLLECTORS.some(c => n.toLowerCase().includes(c)));
    const creditor = found.find(n => !COLLECTORS.some(c => n.toLowerCase().includes(c)));
    if (opdr) who = opdr[1].replace(/\s+(b\.?v\.?|n\.?v\.?)\b.*$/i, '').trim();
    else if (creditor) who = creditor;
    if (!who) { const top = lines.slice(0, 6).find(l => /[a-z]{3}/i.test(l) && !/\d{4}\s?[a-z]{2}\b/i.test(l) && !/^(datum|aan|postbus|tel|telefoon|www|e-?mail)/i.test(l) && l.length < 50); who = top || ''; }
    if (collector && who && !who.toLowerCase().includes(collector.toLowerCase())) who = who + ' (via ' + collector + ')';
    // bedragen
    const totaal = pickLine(lines, ['totaal te betalen', 'totaal openstaand', 'te betalen bedrag', 'totaalbedrag', 'totaal', 'openstaand bedrag', 'u moet', 'nog te betalen', 'verschuldigd']);
    const hoofd = pickLine(lines, ['hoofdsom', 'oorspronkelijk bedrag', 'factuurbedrag', 'openstaande factuur', 'bedrag factuur']);
    const kost = pickLine(lines, ['incassokosten', 'buitengerechtelijke kosten', 'buitengerechtelijke incassokosten', 'buitengerechtelijke', 'bik', 'administratiekosten', 'aanmaningskosten', 'kosten']);
    let all = []; lines.forEach(l => all = all.concat(amounts(l)));
    let H = hoofd, K = kost || 0;
    if (H === null && totaal !== null) H = Math.max(0, totaal - K);
    if (H === null && all.length) H = Math.max(...all) - K;
    // kenmerk
    const REFRX = /(betalingskenmerk|kenmerk|dossiernummer|dossiernr\.?|dossier|referentie|klantnummer|factuurnummer|vorderingsnummer|zaaknummer|debiteurnummer|relatienummer|contractnummer|beschikkingsnummer|cjib-nummer|uw nummer|ons nummer)\s*[:.]?\s*([A-Z0-9][A-Z0-9\-\/. ]{3,24}[A-Z0-9])/gi;
    const refs = []; let rm;
    while ((rm = REFRX.exec(clean))) { const tk = rm[2].trim().split(' '); const keep = []; tk.forEach((t, i) => { if (keep.length === i && (/\d/.test(t) || (i === 0 && t.length <= 4 && /\d/.test(tk[1] || '')))) keep.push(t); }); const v = keep.join(' '); if (v.replace(/\D/g, '').length >= 3 && !refs.some(x => x.v === v)) refs.push({ l: rm[1].toLowerCase(), v }); }
    const dosR = refs.find(r => /dossier|vordering|zaak|debiteur|ons nummer/.test(r.l));
    const refR = refs.find(r => r !== dosR) || dosR;
    const ref = refR ? refR.v : '', dossier = dosR && dosR !== refR ? dosR.v : '';
    // datum van de brief
    const bdM = clean.match(new RegExp('(?:^|\\n|\\s)(?:datum|dagtekening|verzonden op)\\s*:?\\s*(\\d{1,2}[-\\/. ]\\d{1,2}[-\\/. ]20\\d{2}|\\d{1,2}\\s+(?:' + MONTHS.join('|') + ')\\s+20\\d{2})', 'i'));
    const bdate = bdM ? ((dates(bdM[1])[0] || {}).d || '') : '';
    // datum vóór
    const ds = dates(clean); let dl = '';
    const dueIdx = low.search(/(?:vóór|voor|uiterlijk|binnen 14 dagen|niet later dan|te betalen op)/);
    if (ds.length) { const after = ds.filter(x => dueIdx >= 0 && x.i > dueIdx).sort((a, b) => a.i - b.i)[0]; dl = after ? after.d : ds.map(x => x.d).sort().pop(); }
    const iban = (clean.replace(/ /g, '').match(/NL\d{2}[A-Z]{4}\d{10}/) || [])[0] || '';
    // contact van de afzender
    const emails = (clean.replace(/([A-Za-z0-9._-]{3,})\s*[@©®]\s*([a-z0-9-]{3,})\s?[.,‚·]\s?(?:n[lIi1íìt]|nI)\b/g, '$1@$2.nl').replace(/\s*[@©®]\s*(?=[a-z0-9-]+\s?\.\s?(?:nl|com|eu|be)\b)/gi, '@').replace(/@([a-z0-9-]+)\s?\.\s?(nl|com|eu|be)\b/gi, '@$1.$2').match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || []).filter(e => !/^(noreply|no-reply)/i.test(e));
    const email = emails.find(e => /(incasso|klant|service|info|contact|debiteur|betaling|financ|support)/i.test(e)) || emails[0] || '';
    const telM = clean.match(/(?:tel(?:efoon|efoonnummer)?\.?|bel(?:\s+ons)?(?:\s+op)?)\s*:?\s*((?:\+31|0)[\d\s()-]{8,14}\d)/i) || clean.replace(/NL\s?\d{2}\s?[A-Z]{4}[\s\d]{10,16}/g, ' ').match(/(?:^|[^\w])(0(?:800|900|85|88|[1-9]\d{1,2})[\s-]?\d{2,3}[\s-]?\d{2}[\s-]?\d{2,3})\b/);
    let tel = '';
    if (telM) { let dg = telM[1].replace(/[^\d+]/g, ''); if (dg.startsWith('+31')) dg = '0' + dg.slice(3); if (dg.startsWith('0800') || dg.startsWith('0900')) dg = dg.slice(0, Math.min(dg.length, 11)); else dg = dg.slice(0, 10); tel = dg.length >= 10 || /^0[89]00/.test(dg) ? (/^0[89]00/.test(dg) ? dg.slice(0, 4) + ' ' + dg.slice(4) : /^0(6|8[05]|88|[1-9]0)/.test(dg) && dg[1] !== '1' ? dg.slice(0, 3) + ' ' + dg.slice(3) : dg.slice(0, 3) + ' ' + dg.slice(3)) : ''; }
    const webM = clean.match(/\b((?:https?:\/\/)?(?:www\.)?[a-z0-9-]+\.(?:nl|com|eu|be)(?:\/[\w\/-]*)?)\b/i);
    let web = webM && !webM[1].includes('@') ? webM[1] : '';
    if (web && emails.some(e => e.toLowerCase().endsWith(web.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '')))) {} 
    if (web && !/^https?:/i.test(web)) web = 'https://' + web;
    who = who.replace(/^([A-Za-z0-9]\s+)+(?=\S{2})/, '').replace(/[|_~]+/g, '').trim();
    if (/centraal justitieel incassobureau|\bcjib\b/i.test(clean) && (!who || /centraal justitieel/i.test(who))) who = 'CJIB';
    return { who: who.slice(0, 60), kind, stat, hoofd: H !== null ? Math.round(H * 100) / 100 : '', kost: Math.round(K * 100) / 100, dl, ref: ref.trim(), dossier, refs: refs.map(r => r.v), bdate, iban, email, tel, web };
  }
  root.parseLetter = parse;
  if (typeof module !== 'undefined') module.exports = parse;
})(typeof window !== 'undefined' ? window : globalThis);
