window.FPIMPROVE = (() => {
  'use strict';

  const TEAM = [
    {
      id: 'boom',
      name: 'Boom Club',
      short: 'Boom',
      owner: 'Maya',
      record: '5–2',
      color: '#84b6ff',
      soft: 'rgba(132,182,255,.16)',
      actual: 21.45,
      proj: 29.90,
      banked: 16.25,
      remaining: 8.45,
      starters: [
        { id: 'b1', name: 'Caleb Callahan', short: 'C. Callahan', nfl: 'KC', opp: 'LV', game: 'KC 24–17 LV', status: 'final', clock: 'Final', actual: 8.40, proj: 7.10, preProj: 7.10, punts: 5, avg: 50.2, in20: 3, tb: 0, note: '5p · 50.2y · 3 in20', highlight: '51y pin at LV 4' },
        { id: 'b2', name: 'Darius Holt', short: 'D. Holt', nfl: 'PIT', opp: 'CLE', game: 'PIT 16–13 CLE', status: 'final', clock: 'Final', actual: 7.85, proj: 7.35, preProj: 7.35, punts: 6, avg: 47.8, in20: 2, tb: 0, note: '6p · 47.8y · 2 in20', highlight: '49y pin at CLE 11' },
        { id: 'b3', name: 'Toby Navarro', short: 'T. Navarro', nfl: 'BUF', opp: 'MIA', game: 'BUF 14–10 MIA', status: 'live', clock: 'Q3 6:18', actual: 5.20, proj: 7.45, preProj: 7.20, punts: 3, avg: 48.7, in20: 1, tb: 0, expLeft: '~1.8p left', note: '3p · 48.7y · 1 in20', highlight: '54y downed at MIA 8' },
        { id: 'b4', name: 'Gavin Mercer', short: 'G. Mercer', nfl: 'DEN', opp: 'LAC', game: 'DEN @ LAC', status: 'pre', clock: 'Sun 7:20p', actual: null, proj: 6.20, preProj: 6.20, punts: 0, avg: 46.8, in20: 0, tb: 0, expLeft: 'Sun night', note: 'Proj 4.6p · 46.8y', highlight: 'Kickoff 7:20p CT' }
      ],
      bench: [
        { id: 'b5', name: 'Nolan Brooks', short: 'Nolan Brooks', nfl: 'JAX', opp: 'IND', game: 'JAX 20–27 IND', status: 'final', clock: 'Final', actual: 9.15, proj: 6.80, preProj: 6.80, note: '6p · 51.0y · 3 in20' },
        { id: 'b6', name: 'Eliot Vance', short: 'Eliot Vance', nfl: 'SEA', opp: 'ARI', game: 'SEA vs ARI', status: 'pre', clock: 'Mon 7:15p', actual: null, proj: 6.55, preProj: 6.55, note: 'Mon night' }
      ]
    },
    {
      id: 'wind',
      name: 'Wind Riders',
      short: 'Wind',
      owner: 'Devon',
      record: '4–3',
      color: '#62dfc6',
      soft: 'rgba(98,223,198,.16)',
      actual: 19.80,
      proj: 31.30,
      banked: 15.50,
      remaining: 11.50,
      starters: [
        { id: 'w1', name: 'Owen Gallagher', short: 'O. Gallagher', nfl: 'BAL', opp: 'CIN', game: 'BAL 21–19 CIN', status: 'final', clock: 'Final', actual: 9.10, proj: 7.60, preProj: 7.60, punts: 5, avg: 51.4, in20: 3, tb: 0, note: '5p · 51.4y · 64y boom', highlight: '64y OOB at CIN 12' },
        { id: 'w2', name: 'Marcus Delgado', short: 'M. Delgado', nfl: 'NYG', opp: 'PHI', game: 'NYG 10–23 PHI', status: 'final', clock: 'Final', actual: 6.40, proj: 7.25, preProj: 7.25, punts: 5, avg: 45.2, in20: 1, tb: 1, note: '5p · 45.2y · 1 TB', highlight: 'Touchback (-1.0)' },
        { id: 'w3', name: 'Reid Kowalski', short: 'R. Kowalski', nfl: 'CHI', opp: 'GB', game: 'CHI 17–20 GB', status: 'live', clock: 'Q3 4:02', actual: 4.30, proj: 7.65, preProj: 7.40, punts: 3, avg: 46.3, in20: 1, tb: 0, expLeft: '~2.4p left', note: '3p · 46.3y · 1 in20', highlight: '48y fair catch GB 14' },
        { id: 'w4', name: 'Hector Solis', short: 'H. Solis', nfl: 'SF', opp: 'DAL', game: 'SF @ DAL', status: 'pre', clock: 'Mon 7:15p', actual: null, proj: 8.15, preProj: 8.15, punts: 0, avg: 48.9, in20: 0, tb: 0, expLeft: 'Mon night', note: 'Proj 5.1p · 48.9y', highlight: 'Kickoff Mon 7:15p CT' }
      ],
      bench: [
        { id: 'w5', name: 'Samir Patel', short: 'Samir Patel', nfl: 'TEN', opp: 'HOU', game: 'TEN 13–24 HOU', status: 'final', clock: 'Final', actual: 5.60, proj: 6.90, preProj: 6.90, note: '4p · 45.8y · 1 in20' },
        { id: 'w6', name: 'Bryce Halvorsen', short: 'B. Halvorsen', nfl: 'MIN', opp: '', game: 'MIN · Bye week', status: 'bye', clock: 'Bye week', actual: null, proj: 0.00, preProj: 0.00, note: 'Bye week' }
      ]
    }
  ];

  const PLAYS = [
    { side: 0, player: 'T. Navarro', team: 'BUF', q: 'Q3 7:42', yds: 54, spot: 8, desc: '54 yd punt, downed at MIA 8', tag: 'Pin ≤10 +2', pts: '+2.0', live: true },
    { side: 1, player: 'R. Kowalski', team: 'CHI', q: 'Q3 5:19', yds: 48, spot: 14, desc: '48 yd punt, fair catch at GB 14', tag: 'Pin ≤20 +1', pts: '+1.0', live: true },
    { side: 1, player: 'O. Gallagher', team: 'BAL', q: 'Q4 2:11', yds: 64, spot: 12, desc: '64 yd punt, OOB at CIN 12', tag: '60+ yd +1 · Pin ≤20 +1', pts: '+2.0', live: false },
    { side: 0, player: 'C. Callahan', team: 'KC', q: 'Q4 4:05', yds: 51, spot: 4, desc: '51 yd punt, downed at LV 4', tag: 'Pin ≤5 +3', pts: '+3.0', live: false },
    { side: 1, player: 'M. Delgado', team: 'NYG', q: 'Q3 9:28', yds: 49, spot: 0, desc: '49 yd punt into end zone', tag: 'Touchback -1', pts: '-1.0', live: false }
  ];

  const ICONS = {
    more: '<path d="M4 12h.1M12 12h.1M20 12h.1" stroke-width="3.6"/>',
    bracket: '<path d="M3 4h6v6H3m0 4h6v6H3m6-13h6v10H9m6-5h6"/>',
    jersey: '<path d="M3 5l5-2c.4 3.9 7.6 3.9 8 0l5 2 1.5 5-4 1.5L18 21H6l-.5-9.5-4-1.5Z"/>',
    addPlayer: '<path d="M4 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M10.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 1 0 0 7M17 9h5m-2.5-2.5v5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    trophy: '<path d="M8 3h8v5a4 4 0 0 1-8 0V3Zm4 9v6m-4 3h8m-7-3h6M8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18m-13 5h2m4 0h2"/>',
    players: '<circle cx="12" cy="7" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',
    ball: '<path d="M20 4C7 0 0 7 4 20c13 4 20-3 16-16Z"/><path d="m8 16 8-8m-9 5 4 4m-1-7 4 4m-1-7 4 4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };

  function ico(name, size = 18, sw = 1.7) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.ball}</svg>`;
  }

  function hlm(side, cls = '', width = 56) {
    const svg = typeof window !== 'undefined' && typeof window.helmet === 'function'
      ? window.helmet(side)
      : `<svg viewBox="0 0 126 109" width="100%"><circle cx="63" cy="54" r="44" fill="${side === 0 ? '#387dff' : '#26d7ad'}"/></svg>`;
    return `<span class="fp-hlm ${cls}" style="width:${width}px">${svg}</span>`;
  }

  const fmt = v => (v == null ? '—' : v.toFixed(2));
  const sgn = v => (v > 0 ? `+${v.toFixed(2)}` : v < 0 ? `−${Math.abs(v).toFixed(2)}` : '0.00');

  function gameLine(p, side, compact) {
    if (p.status === 'bye') return 'MIN · Bye week';
    if (p.status === 'final') return `${p.game} · Final`;
    if (compact && side === 1) return `${p.clock} · ${p.game}`;
    return `${p.game} · ${p.clock}`;
  }

  function appShell(wide, bodyHtml, opts = {}) {
    const cls = `fp ${wide ? 'is-w' : 'is-m'} ${opts.themeCls || ''}`;
    const navMain = [
      ['teams', 'My team', 'jersey'],
      ['matchups', 'Matchups', 'ball'],
      ['standings', 'Standings', 'trophy'],
      ['players', 'Players', 'addPlayer']
    ];
    const navSec = [
      ['playoffs', 'Playoffs', 'bracket'],
      ['props', 'Punter Props', 'grid'],
      ['schedule', 'League schedule', 'calendar'],
      ['nfl', 'NFL schedule', 'clock'],
      ['records', 'Record book', 'shield']
    ];

    if (!wide) {
      return `<div class="${cls}">
        <header class="fp-m-head">
          <span class="fp-brand-ico">${ico('ball', 18, 2.1)}</span>
          <h1 class="fp-m-title">Matchups</h1>
          <span class="fp-m-week">Week 8 ${ico('chevron', 13, 2.3)}</span>
          <span class="fp-m-more">${ico('more', 19)}</span>
        </header>
        <main class="fp-m-main">${bodyHtml}</main>
        <nav class="fp-m-dock" aria-label="League navigation">
          ${navMain.map(([id, label, ic]) => `<div class="fp-dk-item${id === 'matchups' ? ' is-act' : ''}">${ico(ic, 19, id === 'matchups' ? 2.1 : 1.65)}<span>${label}</span></div>`).join('')}
          <div class="fp-dk-item">${ico('grid', 19, 1.65)}<span>More</span></div>
        </nav>
      </div>`;
    }

    const headingHtml = opts.customHeading != null ? opts.customHeading : `<div class="fp-d-heading">
      <h1>Matchups</h1>
      <span class="fp-link">NFL schedule →</span>
      <span class="fp-week-btn">Week 8 ${ico('chevron', 13, 2.3)}</span>
    </div>`;

    return `<div class="${cls}">
      <header class="fp-d-head">
        <div class="fp-brand">
          <span class="fp-brand-ico">${ico('ball', 19, 2.1)}</span>
          <span class="fp-wordmark">Fantasy Punting<span class="fp-dot">.</span></span>
        </div>
        <div class="fp-acct">${ico('players', 16)}<span>My account</span></div>
      </header>
      <div class="fp-d-body">
        <aside class="fp-d-side">
          <div class="fp-sw-lg"><span>My leagues</span>${ico('chevron', 12)}</div>
          <div class="fp-lg-name">Sunday Boot League</div>
          <div class="fp-lg-season">2026 season</div>
          <nav class="fp-side-nav">
            ${navMain.map(([id, label, ic]) => `<div class="fp-sn-item${id === 'matchups' ? ' is-act' : ''}">${ico(ic, 17, id === 'matchups' ? 2 : 1.65)}<span>${label}</span></div>`).join('')}
            <hr class="fp-side-hr"/>
            ${navSec.map(([, label, ic]) => `<div class="fp-sn-item">${ico(ic, 17, 1.65)}<span>${label}</span></div>`).join('')}
          </nav>
        </aside>
        <main class="fp-d-main">
          ${headingHtml}
          <div class="fp-d-stage">${bodyHtml}</div>
        </main>
      </div>
    </div>`;
  }

  /* =========================================================================
     N = 0 · ORIGINAL RECREATION (faithful to MatchupDetail.js & matchups.css)
     ========================================================================= */
  function renderOriginal(wide) {
    const [A, B] = TEAM;
    const rows = (listA, listB) => listA.map((pA, i) => {
      const pB = listB[i];
      const cell = (p, side) => {
        const scored = p.status === 'final' || p.status === 'live';
        const dispName = wide ? p.name : p.short;
        let ptsHtml = '';
        if (scored) {
          ptsHtml = `<strong>${fmt(p.actual)}</strong><span>${fmt(p.status === 'final' ? p.preProj : p.proj)}</span>`;
        } else {
          ptsHtml = `<span>${fmt(p.proj)}</span><small>Proj.</small>`;
        }
        return `<div class="o-cell${side === 1 ? ' is-r' : ''}">
          <div class="o-who">
            <div class="o-pname">${dispName}</div>
            <div class="o-pgame">${gameLine(p, side, !wide)}</div>
          </div>
          <div class="o-pts">${ptsHtml}</div>
        </div>`;
      };
      return `<div class="o-pair">${cell(pA, 0)}${cell(pB, 1)}</div>`;
    }).join('');

    const hw = wide ? 92 : 66;
    const html = `<div class="o-duel">
      <div class="o-picker">
        <div class="o-pk is-on"><span>${A.owner}</span> <em>vs</em> <span>${B.owner}</span></div>
        <div class="o-pk"><span>Tessa</span> <em>vs</em> <span>Omar</span></div>
      </div>
      <header class="o-board">
        <div class="o-status">Regular season <span>·</span> Live</div>
        <div class="o-clash">
          ${hlm(0, 'o-hl', hw)}
          <strong>${fmt(A.actual)}</strong>
          <span>VS</span>
          <strong>${fmt(B.actual)}</strong>
          ${hlm(1, 'o-hr', hw)}
        </div>
        <div class="o-names">
          <div class="o-tn">
            <strong>${A.name}</strong>
            <span class="c-home">${A.owner} · ${A.record}</span>
            <small>Proj. ${fmt(A.proj)}</small>
          </div>
          <div class="o-tn">
            <strong>${B.name}</strong>
            <span class="c-away">${B.owner} · ${B.record}</span>
            <small>Proj. ${fmt(B.proj)}</small>
          </div>
        </div>
      </header>
      <div class="o-tabs">
        <span class="o-tab is-on">Lineups</span>
        <span class="o-tab">Play-by-play</span>
        <span class="o-tmeta">Pts / Proj.</span>
      </div>
      <div class="o-list">${rows(A.starters, B.starters)}</div>
      <p class="o-prog">4 / 8 starters final · 2 live</p>
      <div class="o-bench-hd"><span>Bench</span> <small>Excluded from totals</small> <span class="o-chev">${ico('chevron', 13)}</span></div>
      <div class="o-list o-bench-list">${rows(A.bench, B.bench)}</div>
    </div>`;

    return appShell(wide, html);
  }

  /* =========================================================================
     N = 1 · SIMPLE: State-coded scores & inline legend
     ========================================================================= */
  function render1(wide) {
    const [A, B] = TEAM;
    const pill = st => {
      if (st === 'live') return '<i class="r1-dot"></i>';
      if (st === 'pre') return '<span class="r1-tag">PROJ</span>';
      if (st === 'bye') return '<span class="r1-tag">BYE</span>';
      return '';
    };
    const rows = (listA, listB) => listA.map((pA, i) => {
      const pB = listB[i];
      const cell = (p, side) => {
        const isPre = p.status === 'pre' || p.status === 'bye';
        const isLive = p.status === 'live';
        const dispName = wide ? p.name : p.short;
        const pts = isPre
          ? `<div class="r1-pts is-pre"><strong>${fmt(p.proj)}</strong><span>Pregame</span></div>`
          : `<div class="r1-pts${isLive ? ' is-live' : ''}"><strong>${isLive ? '<i class="r1-pdot"></i>' : ''}${fmt(p.actual)}</strong><span>Proj ${fmt(p.status === 'final' ? p.preProj : p.proj)}</span></div>`;
        return `<div class="o-cell r1-cell${side === 1 ? ' is-r' : ''}${isPre ? ' is-muted-row' : ''}">
          <div class="o-who">
            <div class="o-pname">${dispName} ${pill(p.status)}</div>
            <div class="o-pgame${isLive ? ' is-live-txt' : ''}">${gameLine(p, side, !wide)}</div>
          </div>
          ${pts}
        </div>`;
      };
      return `<div class="o-pair r1-pair">${cell(pA, 0)}${cell(pB, 1)}</div>`;
    }).join('');

    const hw = wide ? 90 : 64;
    const html = `<div class="o-duel r1-duel">
      <div class="o-picker r1-picker">
        <div class="o-pk is-on"><span>${A.owner}</span> <b>${fmt(A.actual)}</b> <em>–</em> <b>${fmt(B.actual)}</b> <span>${B.owner}</span></div>
        <div class="o-pk"><span>Tessa</span> <b>24.10</b> <em>–</em> <b>22.85</b> <span>Omar</span></div>
      </div>
      <header class="o-board r1-board">
        <div class="o-status"><span class="r1-live-badge"><i class="r1-pdot"></i> LIVE</span> <span>·</span> 4 / 8 starters final <span>·</span> 2 active</div>
        <div class="o-clash">
          ${hlm(0, 'o-hl', hw)}
          <strong>${fmt(A.actual)}</strong>
          <span>VS</span>
          <strong>${fmt(B.actual)}</strong>
          ${hlm(1, 'o-hr', hw)}
        </div>
        <div class="o-names">
          <div class="o-tn">
            <strong>${A.name}</strong>
            <span class="c-home">${A.owner} · ${A.record}</span>
            <small>Proj. ${fmt(A.proj)}</small>
          </div>
          <div class="o-tn">
            <strong>${B.name}</strong>
            <span class="c-away">${B.owner} · ${B.record}</span>
            <small class="r1-proj-fav">Proj. ${fmt(B.proj)} (+1.40)</small>
          </div>
        </div>
      </header>
      <div class="o-tabs">
        <span class="o-tab is-on">Lineups</span>
        <span class="o-tab">Play-by-play</span>
        <span class="r1-legend"><i class="r1-lg-solid"></i>Actual <i class="r1-lg-live"></i>Live <i class="r1-lg-dash"></i>Proj</span>
      </div>
      <div class="r1-colhead">
        <span>Boom starters</span>
        <span class="r1-ch-mid">ACTUAL / PROJ</span>
        <span class="r1-ch-r">Wind starters</span>
      </div>
      <div class="o-list">${rows(A.starters, B.starters)}</div>
      <div class="o-bench-hd"><span>Bench</span> <small>Excluded from totals</small> <span class="o-chev">${ico('chevron', 13)}</span></div>
      <div class="o-list o-bench-list">${rows(A.bench, B.bench)}</div>
    </div>`;

    return appShell(wide, html);
  }

  /* =========================================================================
     N = 2 · SIMPLE: Projection pace strip & collapsed bench summary
     ========================================================================= */
  function render2(wide) {
    const [A, B] = TEAM;
    const rows = A.starters.map((pA, i) => {
      const pB = B.starters[i];
      const cell = (p, side) => {
        const isFinal = p.status === 'final';
        const isLive = p.status === 'live';
        const dispName = wide ? p.name : p.short;
        const delta = isFinal ? p.actual - p.preProj : null;
        const deltaChip = isFinal
          ? `<em class="r2-d ${delta >= 0 ? 'is-up' : 'is-dn'}">${delta >= 0 ? '+' : '−'}${Math.abs(delta).toFixed(2)}</em>`
          : isLive ? `<em class="r2-d is-lv">LIVE</em>` : `<em class="r2-d is-pr">PROJ</em>`;
        return `<div class="o-cell r2-cell${side === 1 ? ' is-r' : ''}">
          <div class="o-who">
            <div class="o-pname">${dispName}</div>
            <div class="o-pgame">${gameLine(p, side, !wide)}</div>
          </div>
          <div class="r2-pts${!isFinal && !isLive ? ' is-pre' : ''}">
            <strong>${isFinal || isLive ? fmt(p.actual) : fmt(p.proj)}</strong>
            <div class="r2-sub">${isFinal || isLive ? `<span>${fmt(isFinal ? p.preProj : p.proj)}</span>` : ''}${deltaChip}</div>
          </div>
        </div>`;
      };
      return `<div class="o-pair r2-pair">${cell(pA, 0)}${cell(pB, 1)}</div>`;
    }).join('');

    const hw = wide ? 88 : 62;
    const paceSvg = `<svg class="r2-pace-svg" viewBox="0 0 320 26" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="9" width="320" height="8" rx="4" fill="#182436"/>
      <rect x="0" y="9" width="166" height="8" rx="4" fill="#84b6ff"/>
      <rect x="166" y="9" width="154" height="8" rx="4" fill="#62dfc6" opacity=".82"/>
      <line x1="160" y1="3" x2="160" y2="23" stroke="#f3f6fe" stroke-width="1.2" stroke-dasharray="2 2" opacity=".45"/>
      <circle cx="166" cy="13" r="4.5" fill="#84b6ff" stroke="#0c131e" stroke-width="1.8"/>
      <polygon points="154,2 159,8 149,8" fill="#62dfc6"/>
    </svg>`;

    const html = `<div class="o-duel r2-duel">
      <div class="o-picker">
        <div class="o-pk is-on"><span>${A.owner}</span> <em>vs</em> <span>${B.owner}</span></div>
        <div class="o-pk"><span>Tessa</span> <em>vs</em> <span>Omar</span></div>
      </div>
      <header class="o-board r2-board">
        <div class="o-status">Regular season <span>·</span> Live <span>·</span> 4 / 8 final</div>
        <div class="o-clash">
          ${hlm(0, 'o-hl', hw)}
          <strong>${fmt(A.actual)}</strong>
          <span>VS</span>
          <strong>${fmt(B.actual)}</strong>
          ${hlm(1, 'o-hr', hw)}
        </div>
        <div class="o-names">
          <div class="o-tn">
            <strong>${A.name}</strong>
            <span class="c-home">${A.owner} · ${A.record}</span>
          </div>
          <div class="o-tn">
            <strong>${B.name}</strong>
            <span class="c-away">${B.owner} · ${B.record}</span>
          </div>
        </div>
      </header>
      <div class="r2-pace">
        <div class="r2-pace-top">
          <span class="c-home"><b>Now:</b> Boom +1.65</span>
          <span class="r2-pace-mid">8.45 vs 11.50 left</span>
          <span class="c-away"><b>Proj:</b> Wind +1.40</span>
        </div>
        ${paceSvg}
        <div class="r2-pace-bot">
          <span>Proj ${fmt(A.proj)}</span>
          <span>Live marker ● · Proj finish ▼</span>
          <span>Proj ${fmt(B.proj)}</span>
        </div>
      </div>
      <div class="o-tabs">
        <span class="o-tab is-on">Lineups</span>
        <span class="o-tab">Play-by-play</span>
        <span class="o-tmeta">Score · vs Pregame</span>
      </div>
      <div class="o-list">${rows}</div>
      <div class="r2-bench-tuck">
        <div class="r2-bt-l"><strong>Bench</strong> <span>Excluded from totals</span></div>
        <div class="r2-bt-r">
          <span class="c-home">${wide ? 'Brooks 9.15 · Vance 6.55p' : '9.15 / 6.55p'}</span>
          <em>|</em>
          <span class="c-away">${wide ? 'Patel 5.60 · Halvorsen Bye' : '5.60 / Bye'}</span>
        </div>
        <span class="r2-bt-ic">${ico('chevron', 13)}</span>
      </div>
    </div>`;

    return appShell(wide, html);
  }

  /* =========================================================================
     N = 3 · SUBSTANTIAL: Chronological phases (Live → Upcoming → Final)
     ========================================================================= */
  function render3(wide) {
    const [A, B] = TEAM;
    const livePair = [A.starters[2], B.starters[2]];
    const prePair = [A.starters[3], B.starters[3]];
    const finPairs = [[A.starters[0], B.starters[0]], [A.starters[1], B.starters[1]]];

    const phaseBar = `<svg class="r3-pbar" viewBox="0 0 400 10" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="1" width="208" height="8" rx="4" fill="#3a4c66"/>
      <rect x="212" y="1" width="62" height="8" rx="4" fill="#c3f96a"/>
      <rect x="278" y="1" width="122" height="8" rx="4" fill="#1e2d42" stroke="#425875" stroke-width="1"/>
    </svg>`;

    const liveCard = (p, side) => {
      const pct = Math.round((p.actual / p.proj) * 100);
      return `<div class="r3-live-card${side === 1 ? ' is-r' : ''}">
        <div class="r3-lc-top">
          <strong>${wide ? p.name : p.short}</strong>
          <span class="r3-lc-score">${fmt(p.actual)} <small>/ ${fmt(p.proj)}</small></span>
        </div>
        <div class="r3-lc-meta">${p.game} · <b class="c-lime">${p.clock}</b> · ${p.expLeft}</div>
        <div class="r3-lc-bar"><span style="width:${pct}%"></span></div>
      </div>`;
    };

    const preCard = (p, side) => `<div class="r3-pre-card${side === 1 ? ' is-r' : ''}">
      <div>
        <strong>${wide ? p.name : p.short}</strong>
        <div class="r3-lc-meta">${p.game} · ${p.clock}</div>
      </div>
      <div class="r3-pre-pts"><b>${fmt(p.proj)}</b><small>Proj</small></div>
    </div>`;

    const finRow = ([pA, pB]) => `<div class="r3-fin-row">
      <div class="r3-fc">
        <div><strong>${wide ? pA.name : pA.short}</strong><small>${pA.game}</small></div>
        <b class="c-home">${fmt(pA.actual)}</b>
      </div>
      <div class="r3-fc is-r">
        <div><strong>${wide ? pB.name : pB.short}</strong><small>${pB.game}</small></div>
        <b class="c-away">${fmt(pB.actual)}</b>
      </div>
    </div>`;

    const hw = wide ? 72 : 52;
    const html = `<div class="o-duel r3-duel">
      <div class="o-picker r3-picker">
        <div class="o-pk is-on"><span>${A.name}</span> <em>vs</em> <span>${B.name}</span></div>
        <div class="o-pk"><span>Hangtime Crew</span> <em>vs</em> <span>Coffin Corner</span></div>
      </div>
      <header class="r3-hero">
        <div class="r3-h-row">
          <div class="r3-side">
            ${hlm(0, 'o-hl', hw)}
            <div class="r3-tinfo"><strong>${A.name}</strong><span>${A.owner} · ${A.record}</span><small>Proj ${fmt(A.proj)}</small></div>
            <div class="r3-big c-home">${fmt(A.actual)}</div>
          </div>
          <div class="r3-mid-vs">
            <span class="r3-lv-pill"><i class="r1-pdot"></i> LIVE</span>
            <b>+1.65</b>
            <small>Proj −1.40</small>
          </div>
          <div class="r3-side is-r">
            ${hlm(1, 'o-hr', hw)}
            <div class="r3-tinfo"><strong>${B.name}</strong><span>${B.owner} · ${B.record}</span><small>Proj ${fmt(B.proj)}</small></div>
            <div class="r3-big c-away">${fmt(B.actual)}</div>
          </div>
        </div>
        <div class="r3-pwrap">
          ${phaseBar}
          <div class="r3-plabels">
            <span>Final · 31.75 pts banked</span>
            <span class="c-lime">Live · 2 active</span>
            <span>Still to play · 19.95 proj</span>
          </div>
        </div>
      </header>
      <div class="r3-sections">
        <section class="r3-sec">
          <div class="r3-sec-hd"><span class="c-lime">● ON THE FIELD NOW (2)</span><span>Boom +0.90 live · Wind −0.20 proj</span></div>
          <div class="r3-grid-2">${liveCard(livePair[0], 0)}${liveCard(livePair[1], 1)}</div>
        </section>
        <section class="r3-sec">
          <div class="r3-sec-hd"><span>DECIDING NIGHT GAMES (2)</span><span class="c-away">Wind +1.95 proj edge</span></div>
          <div class="r3-grid-2">${preCard(prePair[0], 0)}${preCard(prePair[1], 1)}</div>
        </section>
        <section class="r3-sec">
          <div class="r3-sec-hd"><span>LOCKED FINAL (4)</span><span class="c-home">Banked 16.25 vs 15.50</span></div>
          <div class="r3-fin-box">${finPairs.map(finRow).join('')}</div>
        </section>
      </div>
      <div class="r3-foot">
        <span>Bench (excluded): Brooks 9.15 · Vance 6.55p | Patel 5.60 · Halvorsen Bye</span>
        <span class="c-lime">Play-by-play →</span>
      </div>
    </div>`;

    return appShell(wide, html);
  }

  /* =========================================================================
     N = 4 · SUBSTANTIAL: Diverging Swing-Bar Ledger
     ========================================================================= */
  function render4(wide) {
    const [A, B] = TEAM;
    const maxD = 2.2;

    const swingBar = (diff, isPre) => {
      const pct = Math.min(48, (Math.abs(diff) / maxD) * 48);
      const isLeft = diff > 0;
      const x = isLeft ? 50 - pct : 50;
      const fill = isLeft ? '#84b6ff' : '#62dfc6';
      return `<svg class="r4-divsvg" viewBox="0 0 100 18" preserveAspectRatio="none" aria-hidden="true">
        <line x1="50" y1="1" x2="50" y2="17" stroke="#3a4c66" stroke-width="1.2"/>
        <rect x="${x.toFixed(1)}" y="4" width="${pct.toFixed(1)}" height="10" rx="2.5"
          fill="${isPre ? 'none' : fill}" stroke="${fill}" stroke-width="${isPre ? '1.3' : '0'}"
          stroke-dasharray="${isPre ? '3 2' : 'none'}"/>
      </svg>`;
    };

    const pairsHtml = A.starters.map((pA, i) => {
      const pB = B.starters[i];
      const isPre = pA.status === 'pre';
      const isLive = pA.status === 'live';
      const vA = isPre ? pA.proj : pA.actual;
      const vB = isPre ? pB.proj : pB.actual;
      const diff = vA - vB;
      const lbl = `${diff > 0 ? '+' : '−'}${Math.abs(diff).toFixed(2)}`;
      return `<div class="r4-row${isLive ? ' is-live' : ''}">
        <div class="r4-side">
          <div class="r4-nm"><strong>${wide ? pA.name : pA.short}</strong><small>${wide ? `${pA.game} · ${pA.note}` : `${pA.nfl} · ${pA.clock}`}</small></div>
          <div class="r4-pt c-home${isPre ? ' is-pre' : ''}"><b>${fmt(vA)}</b><span>${isPre ? 'Proj' : fmt(pA.status === 'final' ? pA.preProj : pA.proj)}</span></div>
        </div>
        <div class="r4-axis">
          ${swingBar(diff, isPre)}
          <span class="r4-dlbl ${diff > 0 ? 'c-home' : 'c-away'}">${isPre ? `${lbl} proj` : lbl}</span>
        </div>
        <div class="r4-side is-r">
          <div class="r4-nm"><strong>${wide ? pB.name : pB.short}</strong><small>${wide ? `${pB.game} · ${pB.note}` : `${pB.nfl} · ${pB.clock}`}</small></div>
          <div class="r4-pt c-away${isPre ? ' is-pre' : ''}"><b>${fmt(vB)}</b><span>${isPre ? 'Proj' : fmt(pB.status === 'final' ? pB.preProj : pB.proj)}</span></div>
        </div>
      </div>`;
    }).join('');

    const tugSvg = `<svg class="r4-tug" viewBox="0 0 360 28" aria-hidden="true">
      <rect x="10" y="10" width="340" height="8" rx="4" fill="#152234"/>
      <line x1="180" y1="3" x2="180" y2="25" stroke="#536885" stroke-width="1.2"/>
      <rect x="128" y="10" width="52" height="8" rx="3" fill="#84b6ff"/>
      <rect x="180" y="10" width="44" height="8" rx="3" fill="none" stroke="#62dfc6" stroke-width="1.5" stroke-dasharray="4 2"/>
      <text x="122" y="17" text-anchor="end" fill="#84b6ff" font-size="9.5" font-weight="700" font-family="DM Sans,sans-serif">NOW +1.65</text>
      <text x="230" y="17" text-anchor="start" fill="#62dfc6" font-size="9.5" font-weight="700" font-family="DM Sans,sans-serif">PROJ +1.40</text>
    </svg>`;

    const hw = wide ? 76 : 44;
    const html = `<div class="o-duel r4-duel">
      <div class="o-picker">
        <div class="o-pk is-on"><span>${A.owner}</span> <em>vs</em> <span>${B.owner}</span></div>
        <div class="o-pk"><span>Tessa</span> <em>vs</em> <span>Omar</span></div>
      </div>
      <header class="r4-head">
        <div class="r4-hgrid">
          <div class="r4-ht">${hlm(0, 'o-hl', hw)}<div><strong>${A.name}</strong><span class="c-home">${A.owner} · ${A.record}</span></div></div>
          <div class="r4-hscore">
            <span class="c-home">${fmt(A.actual)}</span>
            <small>LIVE</small>
            <span class="c-away">${fmt(B.actual)}</span>
          </div>
          <div class="r4-ht is-r">${hlm(1, 'o-hr', hw)}<div><strong>${B.name}</strong><span class="c-away">${B.owner} · ${B.record}</span></div></div>
        </div>
        ${tugSvg}
      </header>
      <div class="r4-subbar">
        <span class="o-tab is-on">Swing ledger</span>
        <span class="o-tab">Play-by-play</span>
        <span class="r4-leg">${wide ? 'Solid = Actual · Dashed = Projected' : 'Solid = Actual · Dash = Proj'}</span>
      </div>
      <div class="r4-rows">${pairsHtml}</div>
      <div class="r4-totals">
        <div class="r4-tot-l"><span>Total / Proj</span><b class="c-home">${fmt(A.actual)} / ${fmt(A.proj)}</b></div>
        <div class="r4-tot-m">Net: <b class="c-home">+1.65</b> → <b class="c-away">−1.40</b></div>
        <div class="r4-tot-r"><b class="c-away">${fmt(B.actual)} / ${fmt(B.proj)}</b><span>Total / Proj</span></div>
      </div>
      <div class="r4-bench">${wide ? 'Bench (excl.): Brooks 9.15 · Vance 6.55p &nbsp;|&nbsp; Patel 5.60 · Halvorsen Bye' : 'Bench (excl.): 9.15 / 6.55p &nbsp;|&nbsp; 5.60 / Bye'}</div>
    </div>`;

    return appShell(wide, html);
  }

  /* =========================================================================
     N = 5 · SUBSTANTIAL: Split-Pane Live Desk (Lineups + Live Play-by-Play)
     ========================================================================= */
  function render5(wide) {
    const [A, B] = TEAM;
    const miniField = (spot, side, yds) => {
      const col = side === 0 ? '#84b6ff' : '#62dfc6';
      const endX = Math.max(8, Math.min(92, 100 - spot * 1.4));
      const startX = Math.max(4, endX - Math.min(62, yds * 0.95));
      return `<svg class="r5-fsvg" viewBox="0 0 100 18" aria-hidden="true">
        <rect x="0" y="10" width="100" height="6" rx="2" fill="#132132"/>
        <rect x="72" y="10" width="28" height="6" rx="1" fill="rgba(195,249,106,.14)"/>
        <line x1="72" y1="9" x2="72" y2="17" stroke="#c3f96a" stroke-width=".9" opacity=".6"/>
        <path d="M${startX.toFixed(0)} 13 Q${((startX + endX) / 2).toFixed(0)} 0 ${endX.toFixed(0)} 12" fill="none" stroke="${col}" stroke-width="1.6"/>
        <circle cx="${endX.toFixed(0)}" cy="12" r="2.6" fill="${col}"/>
      </svg>`;
    };

    const rowHtml = A.starters.map((pA, i) => {
      const pB = B.starters[i];
      const cell = (p, side) => {
        const isPre = p.status === 'pre';
        const isLive = p.status === 'live';
        return `<div class="r5-cell${side === 1 ? ' is-r' : ''}">
          <div class="r5-who">
            <strong>${wide ? p.name : p.short}${isLive ? ' <i class="r1-pdot"></i>' : ''}</strong>
            <small>${p.nfl} ${p.status === 'final' ? 'Final' : p.clock} · ${p.note}</small>
          </div>
          <div class="r5-pt ${side === 0 ? 'c-home' : 'c-away'}${isPre ? ' is-pre' : ''}">
            <b>${isPre ? fmt(p.proj) : fmt(p.actual)}</b>
            <span>${isPre ? 'Proj' : `p${fmt(p.status === 'final' ? p.preProj : p.proj)}`}</span>
          </div>
        </div>`;
      };
      return `<div class="r5-pair">${cell(pA, 0)}${cell(pB, 1)}</div>`;
    }).join('');

    const feedItem = pl => `<div class="r5-feed-item">
      <div class="r5-fi-top">
        <span class="r5-fi-who ${pl.side === 0 ? 'c-home' : 'c-away'}">${pl.live ? '<i class="r1-pdot"></i> ' : ''}${pl.player} <small>${pl.team} · ${pl.q}</small></span>
        <b class="r5-fi-pts ${pl.pts.startsWith('-') ? 'is-neg' : ''}">${pl.pts}</b>
      </div>
      <div class="r5-fi-desc">${pl.desc}</div>
      <div class="r5-fi-bot">${miniField(pl.spot, pl.side, pl.yds)}<span>${pl.tag}</span></div>
    </div>`;

    const hw = wide ? 74 : 54;
    const board = `<header class="r5-board">
      <div class="r5-b-top">
        <span class="r1-live-badge"><i class="r1-pdot"></i> LIVE · WEEK 8</span>
        <span class="r5-b-stat">4/8 final · Proj ${fmt(A.proj)} – ${fmt(B.proj)}</span>
      </div>
      <div class="r5-b-main">
        <div class="r5-bt">${hlm(0, 'o-hl', hw)}<div><strong>${A.name}</strong><span>${A.owner} · ${A.record}</span></div></div>
        <div class="r5-bnum"><b class="c-home">${fmt(A.actual)}</b><em>–</em><b class="c-away">${fmt(B.actual)}</b></div>
        <div class="r5-bt is-r">${hlm(1, 'o-hr', hw)}<div><strong>${B.name}</strong><span>${B.owner} · ${B.record}</span></div></div>
      </div>
    </header>`;

    if (wide) {
      const html = `<div class="r5-desk">
        <div class="r5-left">
          <div class="o-picker r5-pk">
            <div class="o-pk is-on"><span>${A.owner}</span> <b>21.45–19.80</b> <span>${B.owner}</span></div>
            <div class="o-pk"><span>Tessa</span> <b>24.10–22.85</b> <span>Omar</span></div>
          </div>
          ${board}
          <div class="r5-lhead"><span>STARTERS (4)</span><span>ACTUAL / PROJ</span></div>
          <div class="r5-list">${rowHtml}</div>
          <div class="r5-bench">Bench (excl.): Brooks 9.15 · Vance 6.55p | Patel 5.60 · Halvorsen Bye</div>
        </div>
        <aside class="r5-right">
          <div class="r5-rhead">
            <h2>Live Play-by-Play</h2>
            <span>14 punts logged</span>
          </div>
          <div class="r5-feed">${PLAYS.map(feedItem).join('')}</div>
        </aside>
      </div>`;
      return appShell(wide, html);
    }

    const html = `<div class="o-duel r5-mob">
      <div class="o-picker">
        <div class="o-pk is-on"><span>${A.owner}</span> <em>vs</em> <span>${B.owner}</span></div>
        <div class="o-pk"><span>Tessa</span> <em>vs</em> <span>Omar</span></div>
      </div>
      ${board}
      <div class="r5-spot">
        <div class="r5-spot-hd"><span class="c-lime">LATEST SCORING PUNT</span><span>All 14 plays →</span></div>
        ${feedItem(PLAYS[0])}
      </div>
      <div class="r5-list">${rowHtml}</div>
      <div class="r5-bench">Bench: Brooks 9.15 · Vance 6.55p | Patel 5.60 · Halvorsen Bye</div>
    </div>`;
    return appShell(wide, html);
  }

  /* =========================================================================
     N = 6 · DISTINCTIVE (RECOMMENDED PICK): Broadcast Dual-Horizon Scorebug
     ========================================================================= */
  function render6(wide) {
    const [A, B] = TEAM;
    const scaleMax = 34;
    const pct = v => ((v / scaleMax) * 100).toFixed(1);

    const sfx = wide ? 'w' : 'm';
    const dualHorizonSvg = `<svg class="r6-dh" viewBox="0 0 420 56" aria-hidden="true">
      <defs>
        <pattern id="r6h0${sfx}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#84b6ff" opacity=".45"/><line x1="0" y1="0" x2="0" y2="6" stroke="#b8d5ff" stroke-width="2"/>
        </pattern>
        <pattern id="r6h1${sfx}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#62dfc6" opacity=".45"/><line x1="0" y1="0" x2="0" y2="6" stroke="#a6f5e5" stroke-width="2"/>
        </pattern>
      </defs>
      <text x="0" y="16" fill="#84b6ff" font-size="10" font-weight="700" font-family="DM Sans,sans-serif">BOOM</text>
      <rect x="44" y="6" width="320" height="13" rx="4" fill="#131f30"/>
      <rect x="44" y="6" width="${(16.25 / scaleMax * 320).toFixed(1)}" height="13" rx="4" fill="#84b6ff"/>
      <rect x="${(44 + 16.25 / scaleMax * 320).toFixed(1)}" y="6" width="${(5.20 / scaleMax * 320).toFixed(1)}" height="13" fill="url(#r6h0${sfx})"/>
      <rect x="${(44 + 21.45 / scaleMax * 320).toFixed(1)}" y="6" width="${(8.45 / scaleMax * 320).toFixed(1)}" height="13" rx="3" fill="rgba(132,182,255,.12)" stroke="#84b6ff" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="372" y="16" fill="#dbe8ff" font-size="10.5" font-weight="700" font-family="DM Sans,sans-serif">29.90</text>

      <text x="0" y="40" fill="#62dfc6" font-size="10" font-weight="700" font-family="DM Sans,sans-serif">WIND</text>
      <rect x="44" y="30" width="320" height="13" rx="4" fill="#131f30"/>
      <rect x="44" y="30" width="${(15.50 / scaleMax * 320).toFixed(1)}" height="13" rx="4" fill="#62dfc6"/>
      <rect x="${(44 + 15.50 / scaleMax * 320).toFixed(1)}" y="30" width="${(4.30 / scaleMax * 320).toFixed(1)}" height="13" fill="url(#r6h1${sfx})"/>
      <rect x="${(44 + 19.80 / scaleMax * 320).toFixed(1)}" y="30" width="${(11.50 / scaleMax * 320).toFixed(1)}" height="13" rx="3" fill="rgba(98,223,198,.12)" stroke="#62dfc6" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="372" y="40" fill="#d3faf2" font-size="10.5" font-weight="700" font-family="DM Sans,sans-serif">31.30</text>

      <line x1="${(44 + 21.45 / scaleMax * 320).toFixed(1)}" y1="2" x2="${(44 + 21.45 / scaleMax * 320).toFixed(1)}" y2="48" stroke="#f3f6fe" stroke-width="1" stroke-dasharray="2 2" opacity=".5"/>
      <text x="${(44 + 21.45 / scaleMax * 320).toFixed(1)}" y="55" text-anchor="middle" fill="#a6b3c7" font-size="8.5" font-family="DM Sans,sans-serif">LIVE LEADER 21.45</text>
      <text x="44" y="55" fill="#7d90aa" font-size="8.5" font-family="DM Sans,sans-serif">■ Final  ▤ Live  ▢ Proj left</text>
    </svg>`;

    const starterCard = (pA, pB, idx) => {
      const sideBox = (p, side) => {
        const isPre = p.status === 'pre';
        const isLive = p.status === 'live';
        const diff = p.status === 'final' ? p.actual - p.preProj : null;
        return `<div class="r6-cell${side === 1 ? ' is-r' : ''}${isLive ? ' is-lv' : ''}${isPre ? ' is-pr' : ''}">
          <div class="r6-info">
            <div class="r6-pname">
              ${isLive ? '<i class="r1-pdot"></i>' : ''}
              <strong>${wide ? p.name : p.short}</strong>
              <span class="r6-nfl">${p.nfl}</span>
            </div>
            <div class="r6-meta">${p.status === 'final' ? `${!wide ? `${p.nfl} · ` : ''}${p.note}` : `${p.game} · ${p.clock}`}</div>
          </div>
          <div class="r6-num ${side === 0 ? 'c-home' : 'c-away'}">
            <b>${isPre ? fmt(p.proj) : fmt(p.actual)}</b>
            <span>${isPre ? 'Proj' : isLive ? `→ ${fmt(p.proj)}` : `${diff >= 0 ? '+' : '−'}${Math.abs(diff).toFixed(2)}`}</span>
          </div>
        </div>`;
      };
      return `<div class="r6-row${idx === 2 ? ' is-live-row' : ''}">${sideBox(pA, 0)}<div class="r6-slot">${idx === 2 ? 'Q3' : idx === 3 ? 'PM' : `S${idx + 1}`}</div>${sideBox(pB, 1)}</div>`;
    };

    const hw = wide ? 78 : 54;
    const customHeading = `<div class="r6-topstrip">
      <h1>Matchups</h1>
      <div class="r6-pills">
        <div class="r6-pill is-on"><span class="c-home">Boom</span> <b>21.45</b> <em>–</em> <b>19.80</b> <span class="c-away">Wind</span> <i class="r1-pdot"></i></div>
        <div class="r6-pill"><span>Hangtime</span> <b>24.10</b> <em>–</em> <b>22.85</b> <span>Coffin</span></div>
      </div>
      <span class="fp-week-btn">Week 8 ${ico('chevron', 13, 2.3)}</span>
    </div>`;

    const bug = `<section class="r6-bug">
      <div class="r6-bug-top">
        <div class="r6-team">
          ${hlm(0, 'o-hl', hw)}
          <div>
            <strong>${A.name}</strong>
            <span>${A.owner} · ${A.record}</span>
          </div>
        </div>
        <div class="r6-scorebox">
          <div class="r6-sc-nums">
            <span class="c-home">${fmt(A.actual)}</span>
            <div class="r6-sc-mid">
              <span class="r6-lv">LIVE</span>
              <small>4/8 FINAL</small>
            </div>
            <span class="c-away">${fmt(B.actual)}</span>
          </div>
          <div class="r6-delta-bar">
            <span class="c-home">NOW +1.65</span>
            <em>|</em>
            <span class="c-away">PROJ WIND +1.40</span>
          </div>
        </div>
        <div class="r6-team is-r">
          ${hlm(1, 'o-hr', hw)}
          <div>
            <strong>${B.name}</strong>
            <span>${B.owner} · ${B.record}</span>
          </div>
        </div>
      </div>
      <div class="r6-dh-wrap">${dualHorizonSvg}</div>
    </section>`;

    if (wide) {
      const html = `<div class="r6-wrap">
        ${bug}
        <div class="r6-body-w">
          <div class="r6-main-col">
            <div class="r6-colbar">
              <span class="r6-tab is-on">Lineups</span>
              <span class="r6-tab">Play-by-play</span>
              <span class="r6-hint">Score · Live pace or vs pregame</span>
            </div>
            <div class="r6-grid">${A.starters.map((p, i) => starterCard(p, B.starters[i], i)).join('')}</div>
            <div class="r6-bench"><strong>Bench</strong> <span>Excluded:</span> <b class="c-home">Brooks 9.15 · Vance 6.55p</b> <em>|</em> <b class="c-away">Patel 5.60 · Halvorsen Bye</b></div>
          </div>
          <aside class="r6-pulse">
            <div class="r6-pulse-hd"><span>LIVE PUNT PULSE</span><small>Q3</small></div>
            ${PLAYS.slice(0, 3).map(pl => `<div class="r6-pl">
              <div class="r6-pl-t"><b class="${pl.side === 0 ? 'c-home' : 'c-away'}">${pl.player}</b><span>${pl.q}</span><em class="c-lime">${pl.pts}</em></div>
              <p>${pl.desc}</p>
            </div>`).join('')}
            <div class="r6-pulse-ft">All 14 Week 8 punts →</div>
          </aside>
        </div>
      </div>`;
      return appShell(wide, html, { customHeading });
    }

    const html = `<div class="r6-wrap is-mob">
      <div class="r6-m-pills">
        <div class="r6-pill is-on"><span>Boom 21.45–19.80 Wind</span></div>
        <div class="r6-pill"><span>Hangtime 24.10–22.85</span></div>
      </div>
      ${bug}
      <div class="r6-colbar">
        <span class="r6-tab is-on">Lineups</span>
        <span class="r6-tab">Play-by-play (14)</span>
      </div>
      <div class="r6-grid">${A.starters.map((p, i) => starterCard(p, B.starters[i], i)).join('')}</div>
      <div class="r6-bench"><strong>Bench</strong> <span class="c-home">9.15 / 6.55p</span> <em>|</em> <span class="c-away">5.60 / Bye</span></div>
    </div>`;
    return appShell(wide, html);
  }

  /* =========================================================================
     N = 7 · DISTINCTIVE: Editorial Broadsheet Box Score + Crossing Slopegraph
     ========================================================================= */
  function render7(wide) {
    const [A, B] = TEAM;
    const slopeSvg = `<svg class="r7-slope" viewBox="0 0 280 96" aria-hidden="true">
      <line x1="28" y1="14" x2="28" y2="78" stroke="#293548" stroke-width="1"/>
      <line x1="140" y1="14" x2="140" y2="78" stroke="#293548" stroke-width="1"/>
      <line x1="252" y1="14" x2="252" y2="78" stroke="#293548" stroke-width="1"/>
      <polyline points="28,60 140,42 252,22" fill="none" stroke="#84b6ff" stroke-width="2.4"/>
      <polyline points="28,63 140,48 252,15" fill="none" stroke="#62dfc6" stroke-width="2.4"/>
      <circle cx="28" cy="60" r="3" fill="#84b6ff"/><circle cx="140" cy="42" r="3.5" fill="#84b6ff"/><circle cx="252" cy="22" r="3.5" fill="#0a0f17" stroke="#84b6ff" stroke-width="2"/>
      <circle cx="28" cy="63" r="3" fill="#62dfc6"/><circle cx="140" cy="48" r="3.5" fill="#62dfc6"/><circle cx="252" cy="15" r="3.5" fill="#0a0f17" stroke="#62dfc6" stroke-width="2"/>
      <text x="28" y="91" text-anchor="middle" fill="#8d9cb2" font-size="8.5" font-family="DM Sans,sans-serif">BANKED</text>
      <text x="140" y="91" text-anchor="middle" fill="#f4f1ea" font-size="8.5" font-weight="700" font-family="DM Sans,sans-serif">NOW (Q3)</text>
      <text x="252" y="91" text-anchor="middle" fill="#c3f96a" font-size="8.5" font-weight="700" font-family="DM Sans,sans-serif">PROJECTED</text>
      <text x="140" y="34" text-anchor="middle" fill="#84b6ff" font-size="9" font-weight="700" font-family="DM Sans,sans-serif">21.45</text>
      <text x="140" y="61" text-anchor="middle" fill="#62dfc6" font-size="9" font-weight="700" font-family="DM Sans,sans-serif">19.80</text>
      <text x="246" y="11" text-anchor="end" fill="#62dfc6" font-size="9" font-weight="700" font-family="DM Sans,sans-serif">31.30</text>
      <text x="246" y="35" text-anchor="end" fill="#84b6ff" font-size="9" font-weight="700" font-family="DM Sans,sans-serif">29.90</text>
    </svg>`;

    const teamTable = (tm, side) => `<div class="r7-tbl">
      <div class="r7-th">
        <span class="${side === 0 ? 'c-home' : 'c-away'}">${tm.name.toUpperCase()}</span>
        <span>LINE</span>
        <span class="r7-tr">PTS</span>
        <span class="r7-tr">PROJ</span>
      </div>
      ${tm.starters.map(p => `<div class="r7-row${p.status === 'live' ? ' is-lv' : ''}">
        <div class="r7-p"><strong>${wide ? p.name : p.short}</strong> <small>${p.nfl} · ${p.clock}</small></div>
        <span class="r7-stat">${p.status === 'pre' ? p.game : `${p.punts}p · ${p.avg}`}</span>
        <b class="r7-tr ${side === 0 ? 'c-home' : 'c-away'}">${p.actual == null ? '—' : fmt(p.actual)}</b>
        <span class="r7-tr r7-pr">${fmt(p.status === 'final' ? p.preProj : p.proj)}</span>
      </div>`).join('')}
      <div class="r7-tfoot">
        <span>STARTER TOTAL</span>
        <span>${tm.banked.toFixed(2)} banked</span>
        <b class="r7-tr ${side === 0 ? 'c-home' : 'c-away'}">${fmt(tm.actual)}</b>
        <b class="r7-tr">${fmt(tm.proj)}</b>
      </div>
    </div>`;

    const hw = wide ? 54 : 34;
    const html = `<div class="r7-sheet">
      <div class="r7-kicker">
        <span>WEEK 8 MATCHUP LEDGER · REGULAR SEASON</span>
        <span class="r7-k-r"><b>Maya vs Devon</b> &nbsp;|&nbsp; Tessa 24.10–22.85 Omar</span>
      </div>
      <div class="r7-mast">
        <div class="r7-m-left">
          <div class="r7-m-row">
            <div class="r7-m-tm">${hlm(0, '', hw)}<div><b class="c-home">${A.name}</b><small>${A.owner} · ${A.record}</small></div><strong>${fmt(A.actual)}</strong></div>
            <div class="r7-m-tm">${hlm(1, '', hw)}<div><b class="c-away">${B.name}</b><small>${B.owner} · ${B.record}</small></div><strong>${fmt(B.actual)}</strong></div>
          </div>
          <p class="r7-deck"><b>Boom Club leads by 1.65 in Q3</b>, but Wind Riders holds an 11.50-point projected reserve with Hector Solis on Monday night.</p>
        </div>
        ${wide ? `<div class="r7-m-chart">${slopeSvg}</div>` : `<div class="r7-m-chart-m">${slopeSvg}</div>`}
      </div>
      <div class="r7-cols">${teamTable(A, 0)}${teamTable(B, 1)}</div>
      ${wide ? `<div class="r7-ed-notes">
        <div class="r7-en-box"><span>KEY SWING</span><p><b>C. Callahan (8.40)</b> and <b>O. Gallagher (9.10)</b> both topped pregame targets by +1.30 and +1.50; <b>M. Delgado’s</b> touchback (-1.0) created the live gap.</p></div>
        <div class="r7-en-box"><span>REMAINING SCHEDULE</span><p>Live Q3: <b>Navarro</b> (~1.8p left) vs <b>Kowalski</b> (~2.4p left). Closers: <b>Mercer</b> (Sun 7:20p, 6.20p) vs <b>Solis</b> (Mon 7:15p, 8.15p).</p></div>
      </div>` : ''}
      <div class="r7-foot">
        <span>${wide ? 'BENCH (EXCL.): Brooks 9.15, Vance 6.55p · Patel 5.60, Halvorsen Bye' : 'BENCH: 9.15 / 6.55p · 5.60 / Bye'}</span>
        <span class="c-lime">PLAY-BY-PLAY (14) →</span>
      </div>
    </div>`;

    return appShell(wide, html, { themeCls: 't-ed' });
  }

  /* =========================================================================
     N = 8 · DISTINCTIVE: Punt-Zone Field Telemetry Map
     ========================================================================= */
  function render8(wide) {
    const [A, B] = TEAM;
    const sfx = wide ? 'w' : 'm';
    const fieldSvg = `<svg class="r8-field" viewBox="0 0 560 112" aria-hidden="true">
      <defs>
        <linearGradient id="r8ez${sfx}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c382e" stop-opacity=".1"/><stop offset="1" stop-color="#c3f96a" stop-opacity=".18"/></linearGradient>
      </defs>
      <rect x="0" y="0" width="560" height="112" rx="8" fill="#0d1c22"/>
      <rect x="380" y="0" width="130" height="112" fill="url(#r8ez${sfx})"/>
      <rect x="510" y="0" width="50" height="112" fill="#172434"/>
      <line x1="70" y1="0" x2="70" y2="112" stroke="#243a42" stroke-width="1"/>
      <line x1="150" y1="0" x2="150" y2="112" stroke="#243a42" stroke-width="1"/>
      <line x1="230" y1="0" x2="230" y2="112" stroke="#243a42" stroke-width="1"/>
      <line x1="310" y1="0" x2="310" y2="112" stroke="#243a42" stroke-width="1"/>
      <line x1="380" y1="0" x2="380" y2="112" stroke="#c3f96a" stroke-width="1.3" stroke-dasharray="3 3" opacity=".6"/>
      <line x1="445" y1="0" x2="445" y2="112" stroke="#29483f" stroke-width="1"/>
      <line x1="510" y1="0" x2="510" y2="112" stroke="#e4eefc" stroke-width="1.6" opacity=".4"/>
      <text x="70" y="104" text-anchor="middle" fill="#637e88" font-size="8.5" font-family="Barlow Condensed,sans-serif">OWN 40</text>
      <text x="150" y="104" text-anchor="middle" fill="#637e88" font-size="8.5" font-family="Barlow Condensed,sans-serif">50</text>
      <text x="230" y="104" text-anchor="middle" fill="#637e88" font-size="8.5" font-family="Barlow Condensed,sans-serif">OPP 40</text>
      <text x="310" y="104" text-anchor="middle" fill="#637e88" font-size="8.5" font-family="Barlow Condensed,sans-serif">30</text>
      <text x="380" y="104" text-anchor="middle" fill="#c3f96a" font-size="8.5" font-weight="700" font-family="Barlow Condensed,sans-serif">IN-20</text>
      <text x="445" y="104" text-anchor="middle" fill="#89a89d" font-size="8.5" font-family="Barlow Condensed,sans-serif">10</text>
      <text x="535" y="60" text-anchor="middle" fill="#70849e" font-size="10" font-weight="700" font-family="Barlow Condensed,sans-serif">TB</text>
      <text x="12" y="16" fill="#89a3ae" font-size="9" font-weight="700" font-family="DM Sans,sans-serif">WEEK 8 PUNT LANDING MAP (27 PUNTS)</text>

      <!-- Boom Club (Blue) landing arc & pins -->
      <path d="M135 42 Q310 6 484 36" fill="none" stroke="#84b6ff" stroke-width="1.5" opacity=".7"/>
      <circle cx="484" cy="36" r="5" fill="#84b6ff" stroke="#0b151c" stroke-width="1.5"/>
      <text x="478" y="25" text-anchor="end" fill="#cce0ff" font-size="9" font-weight="700" font-family="DM Sans,sans-serif">Callahan · 4 yd pin (+3)</text>

      <path d="M168 48 Q315 22 458 46" fill="none" stroke="#84b6ff" stroke-width="1.5" stroke-dasharray="3 2" opacity=".9"/>
      <circle cx="458" cy="46" r="5" fill="#c3f96a" stroke="#84b6ff" stroke-width="2"/>
      <text x="446" y="45" text-anchor="end" fill="#c3f96a" font-size="8.5" font-weight="700" font-family="DM Sans,sans-serif">Navarro Q3 · 8 yd</text>

      <circle cx="436" cy="56" r="3.5" fill="#84b6ff" opacity=".8"/>
      <circle cx="398" cy="39" r="3.5" fill="#84b6ff" opacity=".75"/>
      <circle cx="348" cy="48" r="3" fill="#84b6ff" opacity=".5"/>

      <!-- Wind Riders (Mint) landing arc & TB -->
      <path d="M98 76 Q268 40 432 72" fill="none" stroke="#62dfc6" stroke-width="1.6" opacity=".8"/>
      <circle cx="432" cy="72" r="5" fill="#62dfc6" stroke="#0b151c" stroke-width="1.5"/>
      <text x="424" y="87" text-anchor="end" fill="#c9faf0" font-size="9" font-weight="700" font-family="DM Sans,sans-serif">Gallagher · 64y boom → 12 yd (+2)</text>

      <circle cx="418" cy="64" r="4" fill="#62dfc6" stroke="#c3f96a" stroke-width="1.5"/>
      <circle cx="362" cy="74" r="3" fill="#62dfc6" opacity=".55"/>
      <circle cx="534" cy="76" r="4.5" fill="#ff8478" stroke="#0b151c" stroke-width="1.5"/>
      <text x="534" y="92" text-anchor="middle" fill="#ff9d94" font-size="8.5" font-weight="700" font-family="DM Sans,sans-serif">Delgado TB</text>
    </svg>`;

    const yardBar = (p, side) => {
      const col = side === 0 ? '#84b6ff' : '#62dfc6';
      const fillW = Math.min(100, Math.round(((p.actual != null ? p.actual : p.proj) / 10) * 100));
      return `<div class="r8-ybar"><span style="width:${fillW}%;background:${p.actual == null ? 'transparent' : col};border-color:${col}" class="${p.actual == null ? 'is-dash' : ''}"></span></div>`;
    };

    const row = (pA, pB) => `<div class="r8-row">
      <div class="r8-c">
        <div class="r8-ctop"><strong>${wide ? pA.name : pA.short}</strong><b class="c-home">${pA.actual == null ? `${fmt(pA.proj)}p` : fmt(pA.actual)}</b></div>
        ${yardBar(pA, 0)}
        <div class="r8-cbot"><span>${pA.highlight}</span><small>${pA.clock}</small></div>
      </div>
      <div class="r8-c is-r">
        <div class="r8-ctop"><strong>${wide ? pB.name : pB.short}</strong><b class="c-away">${pB.actual == null ? `${fmt(pB.proj)}p` : fmt(pB.actual)}</b></div>
        ${yardBar(pB, 1)}
        <div class="r8-cbot"><span>${pB.highlight}</span><small>${pB.clock}</small></div>
      </div>
    </div>`;

    const hw = wide ? 64 : 46;
    const html = `<div class="r8-wrap">
      <div class="r8-head">
        <div class="r8-tm">${hlm(0, 'o-hl', hw)}<div><strong>${A.name}</strong><small>6 in-20 · 48.9 avg · 0 TB</small></div><span class="r8-sc c-home">${fmt(A.actual)}</span></div>
        <div class="r8-mid"><span class="r1-live-badge"><i class="r1-pdot"></i> LIVE</span><small>Proj 29.90 – 31.30</small></div>
        <div class="r8-tm is-r">${hlm(1, 'o-hr', hw)}<div><strong>${B.name}</strong><small>5 in-20 · 47.6 avg · 1 TB</small></div><span class="r8-sc c-away">${fmt(B.actual)}</span></div>
      </div>
      <div class="r8-fwrap">${fieldSvg}</div>
      <div class="r8-tabs">
        <span class="r6-tab is-on">Field & Lineups</span>
        <span class="r6-tab">Play-by-play</span>
        <span class="r8-sw">${wide ? 'Maya vs Devon · Tessa 24.10–22.85' : 'Week 8 · 27 punts'}</span>
      </div>
      <div class="r8-list">${A.starters.map((p, i) => row(p, B.starters[i])).join('')}</div>
      <div class="r8-foot">Bench (excl.): Brooks 9.15 (3 in-20) · Vance 6.55p &nbsp;|&nbsp; Patel 5.60 · Halvorsen Bye</div>
    </div>`;

    return appShell(wide, html, { themeCls: 't-turf' });
  }

  /* =========================================================================
     N = 9 · INCREDIBLE: Finish-Line Proportional Waterfall Race
     ========================================================================= */
  function render9(wide) {
    const [A, B] = TEAM;
    const sfx = wide ? 'w' : 'm';
    const maxPts = 34;
    const X0 = 14, W = 532;
    const sx = v => (v / maxPts) * W;

    function teamTrack(tm, y, side) {
      const col = side === 0 ? '#84b6ff' : '#62dfc6';
      const solidDark = side === 0 ? '#2b5cad' : '#187c6c';
      let cx = X0;
      let segs = '';
      tm.starters.forEach((p, i) => {
        const val = p.status === 'final' ? p.actual : p.proj;
        const w = sx(val);
        const lastNm = p.name.split(' ')[1];
        if (p.status === 'final') {
          segs += `<rect x="${cx.toFixed(1)}" y="${y}" width="${(w - 2).toFixed(1)}" height="34" rx="4" fill="${i === 0 ? col : solidDark}"/>
            <text x="${(cx + w / 2 - 1).toFixed(1)}" y="${y + 15}" text-anchor="middle" fill="${i === 0 ? '#071426' : '#eff6ff'}" font-size="11" font-weight="700" font-family="DM Sans,sans-serif">${lastNm}</text>
            <text x="${(cx + w / 2 - 1).toFixed(1)}" y="${y + 28}" text-anchor="middle" fill="${i === 0 ? '#0c203d' : '#cfe2ff'}" font-size="10.2" font-weight="700" font-family="DM Sans,sans-serif">${fmt(p.actual)}</text>`;
        } else if (p.status === 'live') {
          const wAct = sx(p.actual);
          segs += `<rect x="${cx.toFixed(1)}" y="${y}" width="${(w - 2).toFixed(1)}" height="34" rx="4" fill="rgba(195,249,106,.14)" stroke="${col}" stroke-width="1.3" stroke-dasharray="4 2"/>
            <rect x="${cx.toFixed(1)}" y="${y}" width="${wAct.toFixed(1)}" height="34" rx="4" fill="url(#r9h${side}${sfx})"/>
            <text x="${(cx + w / 2 - 1).toFixed(1)}" y="${y + 15}" text-anchor="middle" fill="#f3f6fe" font-size="11" font-weight="700" font-family="DM Sans,sans-serif">● ${lastNm}</text>
            <text x="${(cx + w / 2 - 1).toFixed(1)}" y="${y + 28}" text-anchor="middle" fill="#c3f96a" font-size="9.8" font-weight="700" font-family="DM Sans,sans-serif">${fmt(p.actual)}→${fmt(p.proj)}</text>`;
        } else {
          segs += `<rect x="${cx.toFixed(1)}" y="${y}" width="${(w - 2).toFixed(1)}" height="34" rx="4" fill="rgba(255,255,255,.03)" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 3"/>
            <text x="${(cx + w / 2 - 1).toFixed(1)}" y="${y + 15}" text-anchor="middle" fill="${col}" font-size="11" font-weight="700" font-family="DM Sans,sans-serif">${lastNm}</text>
            <text x="${(cx + w / 2 - 1).toFixed(1)}" y="${y + 28}" text-anchor="middle" fill="#9fb0c7" font-size="9.8" font-weight="600" font-family="DM Sans,sans-serif">+${fmt(p.proj)}</text>`;
        }
        cx += w;
      });
      return segs;
    }

    const raceSvg = `<svg class="r9-svg" viewBox="0 0 560 150" aria-hidden="true">
      <defs>
        <pattern id="r9h0${sfx}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#4f88e8"/><line x1="0" y1="0" x2="0" y2="7" stroke="#9ac4ff" stroke-width="2.2"/>
        </pattern>
        <pattern id="r9h1${sfx}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#2aa891"/><line x1="0" y1="0" x2="0" y2="7" stroke="#8ff2de" stroke-width="2.2"/>
        </pattern>
      </defs>
      ${[0, 10, 20, 30].map(t => `<line x1="${(X0 + sx(t)).toFixed(1)}" y1="18" x2="${(X0 + sx(t)).toFixed(1)}" y2="128" stroke="#1e2d42" stroke-width="1"/>
        <text x="${(X0 + sx(t)).toFixed(1)}" y="142" text-anchor="middle" fill="#6f839e" font-size="9" font-family="DM Sans,sans-serif">${t} pts</text>`).join('')}

      <text x="${X0}" y="22" fill="#84b6ff" font-size="10.5" font-weight="700" font-family="DM Sans,sans-serif">BOOM CLUB · 21.45 NOW → 29.90 PROJ</text>
      ${teamTrack(A, 28, 0)}

      <text x="${X0}" y="82" fill="#62dfc6" font-size="10.5" font-weight="700" font-family="DM Sans,sans-serif">WIND RIDERS · 19.80 NOW → 31.30 PROJ (+1.40)</text>
      ${teamTrack(B, 88, 1)}

      <!-- Live leader vertical guide -->
      <line x1="${(X0 + sx(21.45)).toFixed(1)}" y1="16" x2="${(X0 + sx(21.45)).toFixed(1)}" y2="126" stroke="#f3f6fe" stroke-width="1.3" stroke-dasharray="3 2" opacity=".7"/>
      <rect x="${(X0 + sx(21.45) - 24).toFixed(1)}" y="2" width="48" height="14" rx="4" fill="#f3f6fe"/>
      <text x="${(X0 + sx(21.45)).toFixed(1)}" y="12" text-anchor="middle" fill="#0c131e" font-size="8.5" font-weight="800" font-family="DM Sans,sans-serif">NOW 21.45</text>

      <!-- Projected winner line -->
      <line x1="${(X0 + sx(31.30)).toFixed(1)}" y1="16" x2="${(X0 + sx(31.30)).toFixed(1)}" y2="126" stroke="#c3f96a" stroke-width="1.4" opacity=".8"/>
      <rect x="${(X0 + sx(31.30) - 28).toFixed(1)}" y="2" width="56" height="14" rx="4" fill="#c3f96a"/>
      <text x="${(X0 + sx(31.30)).toFixed(1)}" y="12" text-anchor="middle" fill="#0c131e" font-size="8.5" font-weight="800" font-family="DM Sans,sans-serif">PROJ 31.30</text>
    </svg>`;

    const chipRow = (tm, side) => `<div class="r9-tcol">
      <div class="r9-tch">
        ${hlm(side, '', 26)}
        <strong class="${side === 0 ? 'c-home' : 'c-away'}">${tm.name}</strong>
        <span>${tm.owner} · ${tm.record}</span>
      </div>
      ${tm.starters.map((p, idx) => `<div class="r9-chip${p.status === 'live' ? ' is-lv' : ''}">
        <span class="r9-idx">${idx + 1}</span>
        <div class="r9-ci"><b>${wide ? p.name : p.short}</b><small>${p.status === 'pre' ? `${p.game} · ${p.clock}` : p.note}</small></div>
        <div class="r9-cv ${side === 0 ? 'c-home' : 'c-away'}"><b>${p.actual == null ? fmt(p.proj) : fmt(p.actual)}</b><small>${p.status === 'final' ? 'Final' : p.status === 'live' ? `→${fmt(p.proj)}` : 'Proj'}</small></div>
      </div>`).join('')}
    </div>`;

    const html = `<div class="r9-wrap">
      <div class="r9-top">
        <div class="r9-t-l">
          <span class="r1-live-badge"><i class="r1-pdot"></i> FINISH-LINE RACE</span>
          <span class="r9-t-sub">Each block = 1 starter’s share of the projected total</span>
        </div>
        <div class="r9-t-r"><b>Maya vs Devon</b> &nbsp;|&nbsp; Tessa 24.10–22.85</div>
      </div>
      <div class="r9-stage">
        <div class="r9-scores">
          <div class="r9-sbox">${hlm(0, 'o-hl', wide ? 56 : 42)}<div><strong class="c-home">${fmt(A.actual)}</strong><small>Proj ${fmt(A.proj)}</small></div></div>
          <div class="r9-sverdict">
            <span>BOOM +1.65 NOW</span>
            <b class="c-away">WIND +1.40 AT FINISH</b>
          </div>
          <div class="r9-sbox is-r">${hlm(1, 'o-hr', wide ? 56 : 42)}<div><strong class="c-away">${fmt(B.actual)}</strong><small>Proj ${fmt(B.proj)}</small></div></div>
        </div>
        ${raceSvg}
      </div>
      <div class="r9-inspector">${chipRow(A, 0)}${chipRow(B, 1)}</div>
      <div class="r9-foot">
        <span>Bench (excl.): Brooks 9.15 · Vance 6.55p | Patel 5.60 · Halvorsen Bye</span>
        <span class="c-lime">Play-by-play (14) →</span>
      </div>
    </div>`;

    return appShell(wide, html);
  }

  /* =========================================================================
     N = 10 · INCREDIBLE: Live Sunday Swing Cockpit (Focus on What Can Still Change)
     ========================================================================= */
  function render10(wide) {
    const [A, B] = TEAM;
    const gaugeSvg = `<svg class="r10-gauge" viewBox="0 0 180 68" aria-hidden="true">
      <path d="M18 56 A72 72 0 0 1 162 56" fill="none" stroke="#1b2a3e" stroke-width="10" stroke-linecap="round"/>
      <path d="M18 56 A72 72 0 0 1 90 14" fill="none" stroke="#84b6ff" stroke-width="10" stroke-linecap="round" opacity=".32"/>
      <path d="M90 14 A72 72 0 0 1 162 56" fill="none" stroke="#62dfc6" stroke-width="10" stroke-linecap="round" opacity=".32"/>
      <!-- Live needle leaning slightly left (Boom +1.65) -->
      <line x1="90" y1="56" x2="71" y2="21" stroke="#84b6ff" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Projected needle leaning right (Wind +1.40) -->
      <line x1="90" y1="56" x2="108" y2="22" stroke="#62dfc6" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 2"/>
      <circle cx="90" cy="56" r="4.5" fill="#f3f6fe"/>
      <text x="20" y="67" fill="#84b6ff" font-size="8.5" font-weight="700" font-family="DM Sans,sans-serif">NOW +1.65</text>
      <text x="160" y="67" text-anchor="end" fill="#62dfc6" font-size="8.5" font-weight="700" font-family="DM Sans,sans-serif">PROJ +1.40</text>
    </svg>`;

    const arcMini = (side, yds, spot) => {
      const col = side === 0 ? '#84b6ff' : '#62dfc6';
      return `<svg class="r10-arc" viewBox="0 0 120 26" aria-hidden="true">
        <line x1="4" y1="22" x2="116" y2="22" stroke="#263950" stroke-width="1.2"/>
        <rect x="86" y="18" width="30" height="5" rx="1" fill="rgba(195,249,106,.16)"/>
        <path d="M14 21 Q62 0 ${112 - spot} 20" fill="none" stroke="${col}" stroke-width="1.8"/>
        <circle cx="${112 - spot}" cy="20" r="3" fill="#c3f96a"/>
        <text x="62" y="10" text-anchor="middle" fill="#a6b3c7" font-size="7.8" font-family="DM Sans,sans-serif">${yds}y → ${spot} yd line</text>
      </svg>`;
    };

    const liveDuel = `<div class="r10-window">
      <div class="r10-win-hd">
        <span class="c-lime">● THE DECIDING WINDOW — 4 PUNTERS STILL IN PLAY</span>
        <span>Remaining upside: <b class="c-home">+8.45</b> vs <b class="c-away">+11.50</b></span>
      </div>
      <div class="r10-cards">
        <div class="r10-card is-home">
          <div class="r10-ctop"><span class="r10-badge is-lv">LIVE Q3 6:18</span><span class="r10-g">${A.starters[2].game}</span></div>
          <div class="r10-cmid">
            <div><strong>${wide ? A.starters[2].name : A.starters[2].short}</strong><small>${wide ? `${A.starters[2].note} · ${A.starters[2].expLeft}` : `${A.starters[2].expLeft} · 1 in20`}</small></div>
            <div class="r10-cpts c-home"><b>${fmt(A.starters[2].actual)}</b><span>→ ${fmt(A.starters[2].proj)}</span></div>
          </div>
          ${arcMini(0, 54, 8)}
        </div>
        <div class="r10-card is-away">
          <div class="r10-ctop"><span class="r10-badge is-lv">LIVE Q3 4:02</span><span class="r10-g">${B.starters[2].game}</span></div>
          <div class="r10-cmid">
            <div><strong>${wide ? B.starters[2].name : B.starters[2].short}</strong><small>${wide ? `${B.starters[2].note} · ${B.starters[2].expLeft}` : `${B.starters[2].expLeft} · 1 in20`}</small></div>
            <div class="r10-cpts c-away"><b>${fmt(B.starters[2].actual)}</b><span>→ ${fmt(B.starters[2].proj)}</span></div>
          </div>
          ${arcMini(1, 48, 14)}
        </div>
        <div class="r10-card is-home is-pre">
          <div class="r10-ctop"><span class="r10-badge">SUN 7:20P</span><span class="r10-g">${A.starters[3].game}</span></div>
          <div class="r10-cmid">
            <div><strong>${wide ? A.starters[3].name : A.starters[3].short}</strong><small>${wide ? A.starters[3].note : 'Sun night closer'}</small></div>
            <div class="r10-cpts c-home"><b>${fmt(A.starters[3].proj)}</b><span>Proj closer</span></div>
          </div>
        </div>
        <div class="r10-card is-away is-pre">
          <div class="r10-ctop"><span class="r10-badge">MON 7:15P</span><span class="r10-g">${B.starters[3].game}</span></div>
          <div class="r10-cmid">
            <div><strong>${wide ? B.starters[3].name : B.starters[3].short}</strong><small>${wide ? `${B.starters[3].note} · ` : ''}<b class="c-away">+1.95 closer edge</b></small></div>
            <div class="r10-cpts c-away"><b>${fmt(B.starters[3].proj)}</b><span>Proj closer</span></div>
          </div>
        </div>
      </div>
    </div>`;

    const bankedRail = `<div class="r10-rail">
      <div class="r10-rsec">
        <div class="r10-rhd"><span>ALREADY BANKED (4 FINAL)</span><b class="c-home">16.25 – 15.50</b></div>
        <div class="r10-bgrid">
          <div class="r10-brow"><span class="c-home">●</span><b>Callahan</b><small>KC</small><em class="c-home">8.40</em></div>
          <div class="r10-brow"><span class="c-away">●</span><b>Gallagher</b><small>BAL</small><em class="c-away">9.10</em></div>
          <div class="r10-brow"><span class="c-home">●</span><b>Holt</b><small>PIT</small><em class="c-home">7.85</em></div>
          <div class="r10-brow"><span class="c-away">●</span><b>Delgado</b><small>NYG</small><em class="c-away">6.40</em></div>
        </div>
      </div>
      <div class="r10-rsec">
        <div class="r10-rhd"><span>RECENT PUNTS</span><span class="c-lime">14 total →</span></div>
        ${PLAYS.slice(0, wide ? 3 : 2).map(pl => `<div class="r10-feed">
          <b class="${pl.side === 0 ? 'c-home' : 'c-away'}">${pl.player}</b>
          <span>${pl.desc}</span>
          <em class="${pl.pts.startsWith('-') ? 'is-neg' : 'c-lime'}">${pl.pts}</em>
        </div>`).join('')}
      </div>
      <div class="r10-bench">Bench (excl.): Brooks 9.15 · Vance 6.55p | Patel 5.60 · Halvorsen Bye</div>
    </div>`;

    const hw = wide ? 64 : 44;
    const verdict = `<header class="r10-verdict">
      <div class="r10-v-side">
        ${hlm(0, 'o-hl', hw)}
        <div>
          <strong class="r10-v-name">${A.name}</strong>
          <small>${A.owner} · ${A.record} · Proj ${fmt(A.proj)}</small>
        </div>
        <b class="r10-v-num c-home">${fmt(A.actual)}</b>
      </div>
      ${wide ? `<div class="r10-v-mid">${gaugeSvg}</div>` : `<div class="r10-v-mid-m"><span class="c-home">NOW +1.65</span><b>⇄</b><span class="c-away">PROJ −1.40</span></div>`}
      <div class="r10-v-side is-r">
        ${hlm(1, 'o-hr', hw)}
        <div>
          <strong class="r10-v-name">${B.name}</strong>
          <small>${B.owner} · ${B.record} · Proj ${fmt(B.proj)}</small>
        </div>
        <b class="r10-v-num c-away">${fmt(B.actual)}</b>
      </div>
    </header>`;

    const customHeading = `<div class="r6-topstrip">
      <h1>Matchups</h1>
      <div class="r6-pills">
        <div class="r6-pill is-on"><span class="c-home">Boom</span> <b>21.45</b> <em>–</em> <b>19.80</b> <span class="c-away">Wind</span> <i class="r1-pdot"></i></div>
        <div class="r6-pill"><span>Hangtime</span> <b>24.10</b> <em>–</em> <b>22.85</b> <span>Coffin</span></div>
      </div>
      <span class="fp-week-btn">Week 8 ${ico('chevron', 13, 2.3)}</span>
    </div>`;

    const html = `<div class="r10-cockpit">
      ${!wide ? `<div class="r6-m-pills"><div class="r6-pill is-on"><span>Boom 21.45–19.80 Wind</span></div><div class="r6-pill"><span>Tessa 24.10–22.85 Omar</span></div></div>` : ''}
      ${verdict}
      <div class="r10-body">${liveDuel}${bankedRail}</div>
    </div>`;

    return appShell(wide, html, { customHeading });
  }

  /* =========================================================================
     ITEMS METADATA (10 independent revisions, #9 & #10 include test)
     ========================================================================= */
  const items = [
    {
      title: 'Score labels',
      note: 'Mark final, live and projected points in place, with both matchup scores above.'
    },
    {
      title: 'Projection strip',
      note: 'Show why the current leader trails in the forecast. Collapse the bench to make room.'
    },
    {
      title: 'Game windows',
      note: 'Bring live starters to the top. The trade-off is losing the original row pairings.'
    },
    {
      title: 'Swing bars',
      note: 'A bar between each pair shows how many points separate the two starters.'
    },
    {
      title: 'Live play desk',
      note: 'Put the latest kick beside the lineup so the reader can see why the score moved.'
    },
    {
      title: 'Broadcast scoreboard',
      note: 'Separate points already scored from points still projected, with both teams on the same scale.'
    },
    {
      title: 'Editorial box score',
      note: 'Show where the projected lead changes hands, then give each team a compact table.'
    },
    {
      title: 'Field position',
      note: 'Connect the fantasy points to field position by plotting key punts above the lineup.'
    },
    {
      title: 'Race to the finish',
      note: 'Turn each starter into a block on the team’s path from the current score to its projected total.',
      test: 'Show the screen for five seconds, then ask who leads now and who is projected to finish ahead.'
    },
    {
      title: 'The deciding games',
      note: 'Give the most space to the four punters who can still change the result.',
      test: 'Show a third-quarter snapshot and ask which players could still change the result.'
    }
  ];

  function render(n, wide) {
    const isWide = Boolean(wide);
    switch (Number(n)) {
      case 0: return renderOriginal(isWide);
      case 1: return render1(isWide);
      case 2: return render2(isWide);
      case 3: return render3(isWide);
      case 4: return render4(isWide);
      case 5: return render5(isWide);
      case 6: return render6(isWide);
      case 7: return render7(isWide);
      case 8: return render8(isWide);
      case 9: return render9(isWide);
      case 10: return render10(isWide);
      default: return renderOriginal(isWide);
    }
  }

  /* =========================================================================
     SCOPED CSS (NO :root, NO body, NO @media; uses .fp.is-w / .fp.is-m)
     ========================================================================= */
  const css = `
.fp {
  --bg: #0c131e;
  --surf: #131e2c;
  --raised: #192639;
  --head: #0e1622;
  --line: #263449;
  --muted: #a6b3c7;
  --ink: #f3f6fe;
  --green: #c3f96a;
  --active: #233426;
  --home: #84b6ff;
  --away: #62dfc6;
  --disp: "Barlow Condensed", "Arial Narrow", sans-serif;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-variant-numeric: tabular-nums;
  letter-spacing: -.012em;
  line-height: 1.25;
  -webkit-font-smoothing: antialiased;
}
.fp.t-ed { --bg: #090d14; --surf: #101621; --head: #0b1018; --line: #232d3d; --ink: #f4f1ea; }
.fp.t-turf { --bg: #0a1419; --surf: #101f26; --head: #0c171d; --line: #213740; }

.fp .c-home { color: var(--home); }
.fp .c-away { color: var(--away); }
.fp .c-lime { color: var(--green); }
.fp .fp-hlm { display: block; flex: none; line-height: 0; }
.fp .fp-hlm svg { display: block; width: 100%; height: auto; }

/* ---- App Chrome: Mobile (390x740) ---- */
.fp-m-head {
  flex: none; height: 48px; padding: 0 6px 0 14px; background: var(--head);
  border-bottom: 1px solid var(--line); display: flex; align-items: center; gap: 9px;
}
.fp-brand-ico {
  width: 27px; height: 27px; border-radius: 8px; background: var(--green); color: #142012;
  display: grid; place-items: center; flex: none; transform: rotate(-5deg);
}
.fp-m-title { font-size: 20px; font-weight: 800; letter-spacing: -.045em; margin-right: auto; }
.fp-m-week { display: inline-flex; align-items: center; gap: 5px; font-size: 13.5px; font-weight: 700; color: var(--ink); padding: 0 4px; }
.fp-m-week svg { transform: rotate(90deg); color: var(--muted); }
.fp-m-more { width: 34px; height: 34px; display: grid; place-items: center; color: var(--ink); }
.fp-m-main { flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; }
.fp-m-dock {
  flex: none; height: 56px; background: #101a27; border-top: 1px solid var(--line);
  display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); padding: 0 2px;
}
.fp-dk-item {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
  font-size: 10.5px; font-weight: 550; color: var(--muted);
}
.fp-dk-item.is-act { color: var(--green); font-weight: 760; }

/* ---- App Chrome: Desktop (1140x740) ---- */
.fp-d-head {
  flex: none; height: 56px; padding: 0 22px; background: var(--head);
  border-bottom: 1px solid var(--line); display: flex; align-items: center; justify-content: space-between;
}
.fp-brand { display: flex; align-items: center; gap: 10px; }
.fp.is-w .fp-brand-ico { width: 30px; height: 30px; border-radius: 9px; }
.fp-wordmark { font-size: 18px; font-weight: 800; letter-spacing: -.05em; }
.fp-dot { color: var(--green); }
.fp-acct { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: var(--ink); }
.fp-d-body { flex: 1; min-height: 0; display: flex; }
.fp-d-side {
  flex: none; width: 196px; background: var(--head); border-right: 1px solid var(--line);
  padding: 16px 12px; display: flex; flex-direction: column;
}
.fp-sw-lg { display: flex; align-items: center; justify-content: space-between; padding: 0 10px; height: 28px; font-size: 11.5px; color: var(--muted); }
.fp-lg-name { padding: 2px 10px 0; font-size: 15px; font-weight: 760; letter-spacing: -.03em; }
.fp-lg-season { padding: 2px 10px 0; font-size: 11.5px; color: var(--muted); }
.fp-side-nav { margin-top: 14px; display: grid; gap: 2px; }
.fp-sn-item {
  display: flex; align-items: center; gap: 10px; padding: 0 10px; height: 37px; border-radius: 8px;
  font-size: 13.5px; font-weight: 560; color: var(--muted);
}
.fp-sn-item.is-act { background: var(--active); color: var(--green); font-weight: 720; }
.fp-side-hr { width: 100%; border: 0; border-top: 1px solid var(--line); margin: 7px 0; }
.fp-d-main {
  flex: 1; min-width: 0; padding: 18px 28px 18px; display: flex; flex-direction: column; overflow: hidden;
}
.fp-d-heading { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; flex: none; }
.fp-d-heading h1 { font-size: 26px; font-weight: 780; letter-spacing: -.045em; margin-right: auto; }
.fp-link { font-size: 13px; font-weight: 650; color: var(--green); }
.fp-week-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 36px; padding: 0 12px 0 14px;
  background: var(--surf); border: 1px solid var(--line); border-radius: 9px;
  font-size: 13.5px; font-weight: 700; color: var(--ink);
}
.fp-week-btn svg { transform: rotate(90deg); color: var(--muted); }
.fp-d-stage { flex: 1; min-height: 0; display: flex; flex-direction: column; }

/* =========================================================================
   N = 0 ORIGINAL STYLES
   ========================================================================= */
.o-duel {
  flex: 1; min-height: 0; display: flex; flex-direction: column;
  background: var(--bg); overflow: hidden;
}
.fp.is-w .o-duel { border: 1px solid var(--line); border-radius: 12px; }
.o-picker {
  flex: none; display: flex; gap: 18px; background: var(--head);
  border-bottom: 1px solid var(--line); padding: 0 16px;
}
.fp.is-w .o-picker { padding: 0 32px; gap: 24px; }
.o-pk {
  flex: 1; height: 37px; display: flex; align-items: center; justify-content: center; gap: 4px;
  font-size: 13.5px; font-weight: 600; color: var(--muted); position: relative;
}
.fp.is-w .o-pk { height: 40px; font-size: 14.5px; }
.o-pk em { font-style: normal; opacity: .7; font-size: .88em; font-weight: 500; }
.o-pk.is-on { color: var(--green); font-weight: 750; }
.o-pk.is-on::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: var(--green); }

.o-board {
  flex: none; text-align: center; position: relative; isolation: isolate;
  padding: 4px 10px 11px; border-bottom: 1px solid var(--line);
  background: linear-gradient(105deg, #273e66, #101d32 49.8%, #0f1f2c 50%, #164042);
}
.fp.is-w .o-board { padding: 6px 20px 14px; }
.o-board::before, .o-board::after {
  content: ""; position: absolute; width: 31%; top: 0; bottom: 0; left: 0; z-index: -1;
  background: repeating-linear-gradient(115deg, rgba(194,215,255,.05) 0 1px, transparent 1px 6px);
  mask-image: linear-gradient(90deg, #000, transparent);
}
.o-board::after { left: auto; right: 0; transform: scaleX(-1); }
.o-status {
  display: flex; align-items: center; justify-content: center; gap: 6px;
  height: 26px; font-size: 11.5px; font-weight: 600; color: #dae3ef;
}
.fp.is-w .o-status { height: 28px; font-size: 12.5px; }
.o-clash {
  display: grid; grid-template-columns: 21% 1fr 9% 1fr 21%; align-items: center;
  max-width: 680px; margin: 0 auto; height: 58px;
}
.fp.is-w .o-clash { height: 78px; }
.o-clash strong { font: 700 44px/.95 var(--disp); letter-spacing: -.02em; color: #f6f9ff; }
.fp.is-w .o-clash strong { font-size: 68px; }
.o-clash > span:not(.fp-hlm) { color: #a9b9cd; font-size: 12px; font-weight: 850; transform: skew(-9deg); }
.fp.is-w .o-clash > span:not(.fp-hlm) { font-size: 15px; }
.o-hl { justify-self: center; transform: rotate(-6deg) translate(3%, -2%); filter: drop-shadow(0 4px 4px rgba(2,13,31,.45)); }
.o-hr { justify-self: center; transform: rotate(6deg) translate(-3%, -2%); filter: drop-shadow(0 4px 4px rgba(2,13,31,.45)); }

.o-names { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 5px; }
.o-tn strong { display: block; font-size: 14px; font-weight: 740; letter-spacing: -.025em; }
.fp.is-w .o-tn strong { font-size: 18px; }
.o-tn span { display: block; font-size: 11.5px; font-weight: 560; margin-top: 2px; }
.fp.is-w .o-tn span { font-size: 13px; }
.o-tn small { display: block; font-size: 11px; color: #c7d4e6; margin-top: 2px; }

.o-tabs {
  flex: none; display: flex; align-items: center; gap: 20px;
  margin: 0 16px; border-bottom: 1px solid var(--line); height: 36px;
}
.fp.is-w .o-tabs { margin: 0 32px; gap: 24px; height: 38px; }
.o-tab { font-size: 13px; font-weight: 600; color: var(--muted); position: relative; line-height: 36px; }
.fp.is-w .o-tab { font-size: 14px; line-height: 38px; }
.o-tab.is-on { color: var(--green); font-weight: 750; }
.o-tab.is-on::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: var(--green); }
.o-tmeta { margin-left: auto; font-size: 11px; color: var(--muted); }

.o-list { flex: none; }
.o-pair {
  display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin: 0 16px; position: relative;
}
.fp.is-w .o-pair { gap: 46px; margin: 0 32px; }
.o-pair + .o-pair { border-top: 1px solid var(--line); }
.o-pair::before { content: ""; position: absolute; left: 50%; top: calc(50% - 9px); height: 18px; border-left: 1px solid var(--line); }
.o-cell {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  min-width: 0; height: 55px;
}
.fp.is-w .o-cell { height: 45px; }
.o-cell.is-r { flex-direction: row-reverse; text-align: right; }
.o-who { min-width: 0; }
.o-pname { font-size: 13.5px; font-weight: 680; letter-spacing: -.02em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fp.is-w .o-pname { font-size: 15px; }
.o-pgame { font-size: 10.5px; color: var(--muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fp.is-w .o-pgame { font-size: 12px; }
.o-pts { flex: none; text-align: center; font-size: 15.5px; font-weight: 740; color: var(--home); letter-spacing: -.025em; }
.fp.is-w .o-pts { font-size: 18px; }
.o-cell.is-r .o-pts { color: var(--away); }
.o-pts strong { display: block; font-weight: inherit; }
.o-pts strong + span, .o-pts small { display: block; font-size: 10.5px; font-weight: 500; color: var(--muted); margin-top: 1px; }

.o-prog { flex: none; padding: 6px 16px; font-size: 11px; color: var(--muted); }
.fp.is-w .o-prog { padding: 6px 32px; font-size: 11.5px; }
.o-bench-hd {
  flex: none; display: flex; align-items: center; gap: 8px; height: 32px;
  padding: 0 16px; background: var(--surf); border-block: 1px solid var(--line);
  font-size: 12px; font-weight: 700; color: var(--muted);
}
.fp.is-w .o-bench-hd { padding: 0 32px; height: 30px; }
.o-bench-hd small { font-size: 11px; font-weight: 450; }
.o-chev { margin-left: auto; transform: rotate(-90deg); display: flex; }
.o-bench-list .o-cell { height: 50px; }
.fp.is-w .o-bench-list .o-cell { height: 41px; }

/* =========================================================================
   N = 1 · STATE-CODED SCORES
   ========================================================================= */
.fp.is-m .r1-picker { gap: 10px; padding: 0 12px; }
.fp.is-m .r1-picker .o-pk { font-size: 11.5px; gap: 3px; }
.fp.is-m .r1-tag { display: none; }
.r1-picker .o-pk b { color: var(--ink); font-weight: 700; font-size: .92em; }
.r1-picker .o-pk.is-on b { color: var(--green); }
.r1-live-badge {
  display: inline-flex; align-items: center; gap: 5px; padding: 2px 7px; border-radius: 99px;
  background: rgba(195,249,106,.16); color: var(--green); font-size: 10px; font-weight: 800; letter-spacing: .04em;
}
.r1-pdot {
  display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--green);
  box-shadow: 0 0 0 3px rgba(195,249,106,.22); margin-right: 3px; vertical-align: middle;
}
.r1-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--green); margin-left: 4px; vertical-align: middle; }
.r1-tag {
  display: inline-block; font-size: 8.5px; font-weight: 750; letter-spacing: .05em;
  padding: 1px 4px; border-radius: 4px; border: 1px solid #354761; color: var(--muted); margin-left: 4px; vertical-align: 1px;
}
.r1-proj-fav { color: var(--away) !important; font-weight: 650; }
.r1-legend { margin-left: auto; display: flex; align-items: center; gap: 7px; font-size: 10.5px; color: var(--muted); }
.r1-lg-solid { display: inline-block; width: 7px; height: 7px; border-radius: 2px; background: var(--home); }
.r1-lg-live { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--green); }
.r1-lg-dash { display: inline-block; width: 7px; height: 7px; border-radius: 2px; border: 1px dashed var(--muted); }
.r1-colhead {
  flex: none; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;
  padding: 5px 16px; background: #0f1826; border-bottom: 1px solid var(--line);
  font-size: 9.5px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: #7d90aa;
}
.fp.is-w .r1-colhead { padding: 5px 32px; }
.r1-ch-mid { color: var(--muted); }
.r1-ch-r { text-align: right; }
.r1-pts { flex: none; text-align: right; min-width: 50px; }
.o-cell.is-r .r1-pts { text-align: left; }
.r1-pts strong { display: block; font-size: 15.5px; font-weight: 760; color: var(--home); }
.fp.is-w .r1-pts strong { font-size: 17.5px; }
.o-cell.is-r .r1-pts strong { color: var(--away); }
.r1-pts span { display: block; font-size: 10px; color: var(--muted); margin-top: 1px; }
.r1-pts.is-pre strong {
  display: inline-block; padding: 1px 6px; border-radius: 6px; font-size: 13.5px; font-weight: 650;
  border: 1px dashed #3a506e; color: #9fb4d1; background: rgba(255,255,255,.02);
}
.o-cell.is-r .r1-pts.is-pre strong { border-color: #2f5b58; color: #96cfc4; }
.r1-cell.is-muted-row .o-pname { color: #c7d3e3; }
.is-live-txt { color: #c8e69a; }
.r1-duel .o-cell { height: 48px; }
.fp.is-w .r1-duel .o-cell { height: 47px; }
.r1-duel .o-bench-list .o-cell { height: 44px; }
.fp.is-w .r1-duel .o-bench-list .o-cell { height: 42px; }

/* =========================================================================
   N = 2 · PROJECTION PACE STRIP & BENCH TUCK
   ========================================================================= */
.r2-board { padding-bottom: 9px; }
.r2-pace {
  flex: none; padding: 9px 16px 8px; background: #0f1a29; border-bottom: 1px solid var(--line);
}
.fp.is-w .r2-pace { padding: 10px 32px 9px; }
.r2-pace-top, .r2-pace-bot { display: flex; justify-content: space-between; align-items: center; font-size: 11px; }
.r2-pace-top b { font-weight: 760; }
.r2-pace-mid { color: var(--muted); font-size: 10.5px; }
.r2-pace-svg { display: block; width: 100%; height: 22px; margin: 2px 0; }
.r2-pace-bot { font-size: 10px; color: #8395ae; }
.r2-pair .o-cell { height: 64px; }
.fp.is-w .r2-duel .r2-pair .o-cell { height: 56px; }
.fp.is-w .r2-pair .o-cell { height: 60px; }
.r2-duel .o-list { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; }
.r2-pts { flex: none; text-align: right; }
.o-cell.is-r .r2-pts { text-align: left; }
.r2-pts strong { display: block; font-size: 16.5px; font-weight: 760; color: var(--home); }
.o-cell.is-r .r2-pts strong { color: var(--away); }
.r2-pts.is-pre strong { color: #95abc9; font-weight: 650; }
.r2-sub { display: flex; align-items: center; gap: 4px; justify-content: flex-end; margin-top: 2px; font-size: 10px; color: var(--muted); }
.o-cell.is-r .r2-sub { justify-content: flex-start; }
.r2-d { font-style: normal; font-size: 9px; font-weight: 750; padding: 1px 4px; border-radius: 4px; }
.r2-d.is-up { background: rgba(195,249,106,.14); color: var(--green); }
.r2-d.is-dn { background: rgba(255,132,120,.14); color: #ff9c92; }
.r2-d.is-lv { background: rgba(195,249,106,.2); color: var(--green); }
.r2-d.is-pr { background: #1a2739; color: var(--muted); }
.r2-bench-tuck {
  margin-top: auto; flex: none; display: flex; align-items: center; gap: 10px;
  padding: 10px 16px; background: var(--surf); border-top: 1px solid var(--line);
  font-size: 11px;
}
.fp.is-w .r2-bench-tuck { padding: 11px 32px; font-size: 12px; }
.r2-bt-l strong { font-weight: 740; color: var(--ink); margin-right: 4px; }
.r2-bt-l span { color: var(--muted); font-size: 10.5px; }
.r2-bt-r { margin-left: auto; display: flex; gap: 6px; font-size: 10.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fp.is-m .r2-bt-l span { display: none; }
.r2-bt-r em { font-style: normal; color: var(--line); }
.r2-bt-ic { transform: rotate(90deg); color: var(--muted); display: flex; flex: none; }

/* =========================================================================
   N = 3 · CHRONOLOGICAL PHASES
   ========================================================================= */
.r3-hero {
  flex: none; padding: 12px 14px 10px; border-bottom: 1px solid var(--line);
  background: linear-gradient(105deg, #1b3154, #101b2c 50%, #113235);
}
.fp.is-w .r3-hero { padding: 14px 28px 12px; }
.r3-h-row { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; }
.r3-side { display: flex; align-items: center; gap: 8px; min-width: 0; }
.r3-side.is-r { flex-direction: row-reverse; text-align: right; }
.r3-tinfo { min-width: 0; }
.r3-tinfo strong { display: block; font-size: 13px; font-weight: 760; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fp.is-w .r3-tinfo strong { font-size: 16px; }
.r3-tinfo span { display: block; font-size: 10.5px; color: var(--muted); }
.r3-tinfo small { display: block; font-size: 10.5px; color: #cad8ea; margin-top: 1px; }
.r3-big { font: 700 34px/.92 var(--disp); margin-left: auto; }
.r3-side.is-r .r3-big { margin-left: 0; margin-right: auto; }
.fp.is-w .r3-big { font-size: 52px; }
.fp.is-m .r3-side { flex-direction: column; gap: 2px; text-align: center; }
.fp.is-m .r3-side.is-r { flex-direction: column; text-align: center; }
.fp.is-m .r3-tinfo span, .fp.is-m .r3-tinfo small { display: none; }
.fp.is-m .r3-tinfo strong { font-size: 11.5px; }
.fp.is-m .r3-big { margin: 0; font-size: 32px; }
.fp.is-m .r3-lc-top strong { font-size: 12px; }
.fp.is-m .r3-lc-score { font-size: 13.5px; }
.r3-mid-vs { text-align: center; padding: 0 4px; }
.r3-lv-pill { display: inline-flex; align-items: center; gap: 3px; font-size: 9.5px; font-weight: 800; color: var(--green); }
.r3-mid-vs b { display: block; font-size: 13px; color: var(--home); margin-top: 1px; }
.r3-mid-vs small { display: block; font-size: 9.5px; color: var(--away); }
.r3-pwrap { margin-top: 10px; }
.r3-pbar { display: block; width: 100%; height: 9px; }
.r3-plabels { display: flex; justify-content: space-between; font-size: 10px; color: var(--muted); margin-top: 4px; }

.r3-sections { flex: 1; min-height: 0; padding: 10px 14px; display: flex; flex-direction: column; gap: 10px; overflow: hidden; }
.fp.is-w .r3-sections { padding: 14px 28px; gap: 12px; }
.r3-sec-hd { display: flex; justify-content: space-between; align-items: center; font-size: 10px; font-weight: 760; letter-spacing: .06em; color: var(--muted); margin-bottom: 6px; }
.r3-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.r3-live-card {
  background: #142230; border: 1px solid rgba(195,249,106,.32); border-left: 3px solid var(--home);
  border-radius: 9px; padding: 9px 11px;
}
.r3-live-card.is-r { border-left: 1px solid rgba(195,249,106,.32); border-right: 3px solid var(--away); }
.r3-lc-top { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; }
.r3-lc-top strong { font-size: 13.5px; font-weight: 740; }
.fp.is-w .r3-lc-top strong { font-size: 15px; }
.r3-lc-score { font-size: 15px; font-weight: 780; color: var(--home); }
.r3-live-card.is-r .r3-lc-score { color: var(--away); }
.r3-lc-score small { font-size: 10.5px; font-weight: 500; color: var(--muted); }
.r3-lc-meta { font-size: 10.5px; color: var(--muted); margin-top: 3px; }
.r3-lc-bar { height: 4px; border-radius: 2px; background: #203146; margin-top: 7px; overflow: hidden; }
.r3-lc-bar span { display: block; height: 100%; background: var(--home); border-radius: 2px; }
.r3-live-card.is-r .r3-lc-bar span { background: var(--away); }

.r3-pre-card {
  background: var(--surf); border: 1px dashed #324661; border-radius: 9px; padding: 9px 11px;
  display: flex; justify-content: space-between; align-items: center; gap: 8px;
}
.r3-pre-card strong { font-size: 13px; font-weight: 700; display: block; }
.r3-pre-pts { text-align: right; }
.r3-pre-pts b { display: block; font-size: 15px; font-weight: 760; color: var(--home); }
.r3-pre-card.is-r .r3-pre-pts b { color: var(--away); }
.r3-pre-pts small { font-size: 9.5px; color: var(--muted); text-transform: uppercase; }

.r3-fin-box { background: #101926; border: 1px solid var(--line); border-radius: 9px; overflow: hidden; }
.r3-fin-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; padding: 8px 12px; }
.r3-fin-row + .r3-fin-row { border-top: 1px solid var(--line); }
.r3-fc { display: flex; align-items: center; justify-content: space-between; gap: 6px; min-width: 0; }
.r3-fc.is-r { flex-direction: row-reverse; text-align: right; }
.r3-fc strong { display: block; font-size: 12.5px; font-weight: 660; color: #d5e0ef; }
.r3-fc small { display: block; font-size: 10px; color: var(--muted); }
.r3-fc b { font-size: 14.5px; font-weight: 740; }

.r3-foot {
  flex: none; margin-top: auto; display: flex; justify-content: space-between; align-items: center; gap: 8px;
  padding: 9px 14px; background: var(--head); border-top: 1px solid var(--line); font-size: 10.5px; color: var(--muted);
}
.fp.is-w .r3-foot { padding: 10px 28px; font-size: 11.5px; }

/* =========================================================================
   N = 4 · DIVERGING SWING-BAR LEDGER
   ========================================================================= */
.r4-head {
  flex: none; padding: 10px 14px 6px; border-bottom: 1px solid var(--line);
  background: linear-gradient(180deg, #122033, #0d1624);
}
.fp.is-w .r4-head { padding: 12px 28px 8px; }
.r4-hgrid { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; }
.r4-ht { display: flex; align-items: center; gap: 8px; min-width: 0; }
.r4-ht.is-r { flex-direction: row-reverse; text-align: right; }
.r4-ht strong { display: block; font-size: 13px; font-weight: 760; }
.fp.is-w .r4-ht strong { font-size: 16px; }
.r4-ht span { display: block; font-size: 10.5px; }
.fp.is-m .r4-ht { flex-direction: column; gap: 2px; text-align: center; }
.fp.is-m .r4-ht.is-r { flex-direction: column; text-align: center; }
.fp.is-m .r4-ht strong { font-size: 11.5px; }
.fp.is-m .r4-ht span { font-size: 9.5px; }
.fp.is-m .r4-hscore { gap: 6px; }
.fp.is-m .r4-hscore span { font-size: 30px; }
.r4-hscore { display: flex; align-items: center; gap: 10px; }
.r4-hscore span { font: 700 36px/.95 var(--disp); }
.fp.is-w .r4-hscore span { font-size: 52px; }
.r4-hscore small { font-size: 9.5px; font-weight: 800; color: var(--green); padding: 2px 6px; border-radius: 4px; background: rgba(195,249,106,.14); }
.r4-tug { display: block; width: 100%; height: 26px; margin-top: 4px; }
.r4-subbar {
  flex: none; display: flex; align-items: center; gap: 18px; padding: 0 14px; height: 34px;
  border-bottom: 1px solid var(--line);
}
.fp.is-w .r4-subbar { padding: 0 28px; height: 36px; }
.r4-leg { margin-left: auto; font-size: 10px; color: var(--muted); }

.r4-rows { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: space-evenly; padding: 4px 12px; }
.fp.is-w .r4-rows { padding: 4px 28px; }
.r4-row {
  display: grid; grid-template-columns: minmax(0,1fr) 72px minmax(0,1fr); align-items: center; gap: 6px;
  padding: 9px 0; border-bottom: 1px solid var(--line);
}
.fp.is-w .r4-row { grid-template-columns: minmax(0,1fr) 156px minmax(0,1fr); gap: 16px; padding: 11px 0; }
.r4-row:last-child { border-bottom: 0; }
.r4-row.is-live { background: rgba(195,249,106,.04); margin-inline: -12px; padding-inline: 12px; border-radius: 6px; }
.fp.is-w .r4-row.is-live { margin-inline: -10px; padding-inline: 10px; }
.r4-side { display: flex; align-items: center; justify-content: space-between; gap: 6px; min-width: 0; }
.r4-side.is-r { flex-direction: row-reverse; text-align: right; }
.r4-nm { min-width: 0; }
.r4-nm strong { display: block; font-size: 12.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fp.is-w .r4-nm strong { font-size: 14.5px; }
.r4-nm small { display: block; font-size: 10px; color: var(--muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r4-pt { flex: none; text-align: right; }
.r4-side.is-r .r4-pt { text-align: left; }
.r4-pt b { display: block; font-size: 15px; font-weight: 760; }
.fp.is-w .r4-pt b { font-size: 17px; }
.r4-pt.is-pre b { opacity: .75; }
.r4-pt span { display: block; font-size: 9.5px; color: var(--muted); }
.r4-axis { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.r4-divsvg { width: 100%; height: 18px; display: block; }
.r4-dlbl { font-size: 9.5px; font-weight: 760; }

.r4-totals {
  flex: none; display: flex; align-items: center; justify-content: space-between;
  padding: 9px 14px; background: var(--surf); border-top: 1px solid var(--line); font-size: 11px;
}
.fp.is-w .r4-totals { padding: 10px 28px; font-size: 12.5px; }
.r4-tot-l, .r4-tot-r { display: flex; align-items: center; gap: 6px; }
.r4-tot-l span, .r4-tot-r span { color: var(--muted); font-size: 10px; }
.fp.is-m .r4-tot-l span, .fp.is-m .r4-tot-r span { display: none; }
.r4-bench { flex: none; padding: 7px 14px; font-size: 10px; color: var(--muted); background: var(--head); border-top: 1px solid var(--line); }
.fp.is-w .r4-bench { padding: 8px 28px; font-size: 11px; }

/* =========================================================================
   N = 5 · LIVE PLAY DESK
   ========================================================================= */
.r5-desk { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 16px; }
.r5-left, .r5-right {
  background: var(--bg); border: 1px solid var(--line); border-radius: 12px; overflow: hidden;
  display: flex; flex-direction: column; min-height: 0;
}
.r5-right { background: #0f1724; }
.r5-pk { padding: 0 18px !important; }
.r5-board {
  flex: none; padding: 10px 16px 12px; border-bottom: 1px solid var(--line);
  background: linear-gradient(105deg, #1f375c, #0f1c2e 50%, #123638);
}
.r5-b-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.r5-b-stat { font-size: 11px; color: #cad8ea; }
.r5-b-main { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; }
.r5-bt { display: flex; align-items: center; gap: 8px; min-width: 0; }
.r5-bt.is-r { flex-direction: row-reverse; text-align: right; }
.r5-bt strong { display: block; font-size: 13.5px; font-weight: 760; }
.r5-bt span { display: block; font-size: 10.5px; color: var(--muted); }
.fp.is-m .r5-bt { flex-direction: column; gap: 2px; text-align: center; }
.fp.is-m .r5-bt.is-r { flex-direction: column; text-align: center; }
.fp.is-m .r5-bt strong { font-size: 11px; }
.fp.is-m .r5-bt span { display: none; }
.r5-bnum { display: flex; align-items: center; gap: 8px; }
.r5-bnum b { font: 700 38px/.92 var(--disp); }
.fp.is-w .r5-bnum b { font-size: 46px; }
.r5-bnum em { font-style: normal; color: var(--muted); font-size: 18px; }
.r5-lhead {
  flex: none; display: flex; justify-content: space-between; padding: 7px 16px;
  font-size: 10px; font-weight: 760; letter-spacing: .07em; color: #7e92ad; border-bottom: 1px solid var(--line);
}
.r5-list { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: space-evenly; }
.r5-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 0 14px; position: relative; }
.r5-pair + .r5-pair { border-top: 1px solid var(--line); }
.r5-pair::before { content: ""; position: absolute; left: 50%; top: 22%; bottom: 22%; border-left: 1px solid var(--line); }
.r5-cell { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 9px 0; min-width: 0; }
.r5-cell.is-r { flex-direction: row-reverse; text-align: right; }
.r5-who { min-width: 0; }
.r5-who strong { display: block; font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r5-who small { display: block; font-size: 9.8px; color: var(--muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r5-pt { flex: none; text-align: right; }
.r5-cell.is-r .r5-pt { text-align: left; }
.r5-pt b { display: block; font-size: 15px; font-weight: 760; }
.r5-pt.is-pre b { opacity: .7; }
.r5-pt span { display: block; font-size: 9.5px; color: var(--muted); }
.r5-bench {
  flex: none; padding: 9px 14px; background: var(--surf); border-top: 1px solid var(--line);
  font-size: 10.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

.r5-rhead {
  flex: none; display: flex; justify-content: space-between; align-items: center;
  padding: 12px 16px; border-bottom: 1px solid var(--line); background: var(--head);
}
.r5-rhead h2 { font-size: 14.5px; font-weight: 760; }
.r5-rhead span { font-size: 11px; color: var(--green); font-weight: 650; }
.r5-feed { flex: 1; min-height: 0; padding: 8px 14px; display: flex; flex-direction: column; gap: 8px; overflow: hidden; }
.r5-feed-item {
  background: var(--surf); border: 1px solid var(--line); border-radius: 9px; padding: 8px 10px;
}
.r5-fi-top { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 720; }
.r5-fi-top small { font-weight: 500; color: var(--muted); font-size: 10.5px; }
.r5-fi-pts { font-size: 12px; color: var(--green); }
.r5-fi-pts.is-neg { color: #ff9c92; }
.r5-fi-desc { font-size: 11px; color: #dbe5f3; margin-top: 2px; }
.r5-fi-bot { display: flex; align-items: center; gap: 8px; margin-top: 5px; }
.r5-fsvg { width: 106px; height: 18px; flex: none; }
.r5-fi-bot span { font-size: 10px; color: var(--muted); }

.r5-spot { flex: none; padding: 8px 14px; background: #0f1927; border-bottom: 1px solid var(--line); }
.r5-spot-hd { display: flex; justify-content: space-between; font-size: 10px; font-weight: 760; letter-spacing: .06em; color: var(--muted); margin-bottom: 6px; }

/* =========================================================================
   N = 6 · BROADCAST DUAL-HORIZON SCOREBUG (PICK)
   ========================================================================= */
.r6-topstrip { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; flex: none; }
.r6-topstrip h1 { font-size: 26px; font-weight: 780; letter-spacing: -.045em; }
.r6-pills { display: flex; gap: 8px; margin-right: auto; }
.r6-m-pills { flex: none; display: flex; gap: 6px; padding: 8px 12px 6px; background: var(--head); border-bottom: 1px solid var(--line); }
.r6-pill {
  display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 99px;
  background: var(--surf); border: 1px solid var(--line); font-size: 11.5px; font-weight: 600; color: var(--muted);
}
.r6-pill.is-on { background: #17273b; border-color: rgba(195,249,106,.5); color: var(--ink); font-weight: 720; }
.r6-pill em { font-style: normal; opacity: .5; }
.r6-m-pills .r6-pill { flex: 1; justify-content: center; font-size: 11px; padding: 5px 6px; }

.r6-wrap { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 12px; }
.r6-wrap.is-mob { gap: 0; }
.r6-bug {
  flex: none; border-radius: 12px; border: 1px solid var(--line); overflow: hidden;
  background: radial-gradient(circle at 12% 20%, rgba(132,182,255,.22), transparent 44%),
              radial-gradient(circle at 88% 20%, rgba(98,223,198,.2), transparent 44%),
              #0e1726;
  padding: 12px 18px 10px;
}
.fp.is-m .r6-bug { border-radius: 0; border-inline: 0; border-top: 0; padding: 10px 14px 8px; }
.r6-bug-top { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 10px; }
.r6-team { display: flex; align-items: center; gap: 10px; min-width: 0; }
.r6-team.is-r { flex-direction: row-reverse; text-align: right; }
.r6-team strong { display: block; font-size: 16px; font-weight: 780; letter-spacing: -.03em; }
.r6-team span { display: block; font-size: 11.5px; color: var(--muted); margin-top: 1px; }
.fp.is-m .r6-team strong { font-size: 12.5px; }
.fp.is-m .r6-team span { font-size: 10px; }
.fp.is-m .r6-team { flex-direction: column; gap: 3px; text-align: center; }
.fp.is-m .r6-team.is-r { flex-direction: column; text-align: center; }
.r6-scorebox { text-align: center; }
.r6-sc-nums { display: flex; align-items: center; justify-content: center; gap: 12px; }
.r6-sc-nums > span { font: 700 44px/.9 var(--disp); letter-spacing: -.02em; }
.fp.is-w .r6-sc-nums > span { font-size: 58px; }
.r6-sc-mid { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.r6-lv {
  padding: 2px 7px; border-radius: 4px; background: var(--green); color: #0e180c;
  font-size: 9.5px; font-weight: 850; letter-spacing: .06em;
}
.r6-sc-mid small { font-size: 9px; color: var(--muted); font-weight: 700; letter-spacing: .04em; }
.r6-delta-bar {
  display: inline-flex; align-items: center; gap: 7px; margin-top: 6px; padding: 3px 10px;
  border-radius: 99px; background: rgba(11,19,31,.75); border: 1px solid #263852;
  font-size: 10.5px; font-weight: 720;
}
.r6-delta-bar em { font-style: normal; color: #3d516e; }
.r6-dh-wrap { margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,.07); }
.r6-dh { display: block; width: 100%; height: 50px; }
.fp.is-m .r6-dh { height: 46px; }

.r6-body-w { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1.7fr) 232px; gap: 14px; }
.r6-main-col {
  background: var(--bg); border: 1px solid var(--line); border-radius: 12px; overflow: hidden;
  display: flex; flex-direction: column; min-height: 0;
}
.r6-colbar {
  flex: none; display: flex; align-items: center; gap: 18px; padding: 0 16px; height: 36px;
  border-bottom: 1px solid var(--line); background: var(--head);
}
.r6-tab { font-size: 12.5px; font-weight: 650; color: var(--muted); position: relative; line-height: 36px; }
.r6-tab.is-on { color: var(--green); font-weight: 760; }
.r6-tab.is-on::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: var(--green); }
.r6-hint { margin-left: auto; font-size: 10.5px; color: var(--muted); }
.r6-grid { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: space-evenly; padding: 6px 12px; gap: 6px; }
.r6-row { display: grid; grid-template-columns: minmax(0,1fr) 26px minmax(0,1fr); align-items: center; gap: 6px; }
.r6-slot {
  height: 22px; border-radius: 6px; background: #142031; color: #7f94b0;
  font-size: 9.5px; font-weight: 760; display: grid; place-items: center;
}
.r6-row.is-live-row .r6-slot { background: rgba(195,249,106,.18); color: var(--green); }
.r6-cell {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  padding: 8px 10px; border-radius: 9px; background: var(--surf); border: 1px solid var(--line);
  border-left: 3px solid var(--home); min-width: 0;
}
.r6-cell.is-r { flex-direction: row-reverse; text-align: right; border-left: 1px solid var(--line); border-right: 3px solid var(--away); }
.r6-cell.is-lv { background: #142330; border-color: rgba(195,249,106,.32); }
.r6-cell.is-pr { border-style: dashed; background: #0f1825; }
.r6-info { min-width: 0; }
.r6-pname { display: flex; align-items: center; gap: 5px; }
.r6-cell.is-r .r6-pname { justify-content: flex-end; }
.r6-pname strong { font-size: 13px; font-weight: 720; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fp.is-w .r6-pname strong { font-size: 13.5px; }
.r6-nfl { font-size: 9px; font-weight: 760; padding: 1px 4px; border-radius: 4px; background: #1f2e42; color: #b5c6dc; flex: none; }
.fp.is-m .r6-nfl { display: none; }
.r6-meta { font-size: 10px; color: var(--muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r6-num { flex: none; text-align: right; }
.r6-cell.is-r .r6-num { text-align: left; }
.r6-num b { display: block; font-size: 15.5px; font-weight: 780; }
.r6-num span { display: block; font-size: 9.8px; color: var(--muted); margin-top: 1px; }
.r6-bench {
  flex: none; padding: 8px 14px; background: var(--head); border-top: 1px solid var(--line);
  font-size: 10.5px; color: var(--muted); display: flex; gap: 6px; align-items: center; white-space: nowrap; overflow: hidden;
}
.r6-bench strong { color: var(--ink); }
.r6-bench em { font-style: normal; color: var(--line); }

.r6-pulse {
  background: var(--surf); border: 1px solid var(--line); border-radius: 12px; padding: 12px;
  display: flex; flex-direction: column; gap: 9px;
}
.r6-pulse-hd { display: flex; justify-content: space-between; align-items: center; font-size: 10px; font-weight: 800; letter-spacing: .07em; color: var(--green); }
.r6-pulse-hd small { padding: 2px 6px; border-radius: 4px; background: rgba(195,249,106,.15); }
.r6-pl { padding: 8px 9px; border-radius: 8px; background: #0f1826; border: 1px solid var(--line); }
.r6-pl-t { display: flex; align-items: center; gap: 6px; font-size: 11.5px; }
.r6-pl-t span { font-size: 10px; color: var(--muted); margin-right: auto; }
.r6-pl-t em { font-style: normal; font-weight: 780; }
.r6-pl p { font-size: 10.5px; color: #cad6e7; margin-top: 3px; line-height: 1.3; }
.r6-pulse-ft { margin-top: auto; text-align: center; font-size: 11px; font-weight: 700; color: var(--green); padding-top: 4px; border-top: 1px solid var(--line); }

/* =========================================================================
   N = 7 · EDITORIAL BROADSHEET BOX SCORE
   ========================================================================= */
.r7-sheet {
  flex: 1; min-height: 0; display: flex; flex-direction: column;
  background: #0a0f17; border-top: 2px solid #f4f1ea;
}
.fp.is-w .r7-sheet { border: 1px solid var(--line); border-top: 3px solid #f4f1ea; padding: 0 22px; }
.r7-kicker {
  flex: none; display: flex; justify-content: space-between; align-items: center;
  padding: 7px 14px; border-bottom: 1px solid var(--line); font-size: 9.5px; font-weight: 750; letter-spacing: .08em; color: #8c9bb0;
}
.fp.is-w .r7-kicker { padding: 8px 0; font-size: 10px; }
.r7-k-r b { color: var(--green); }
.fp.is-m .r7-k-r { display: none; }
.r7-mast {
  flex: none; display: grid; grid-template-columns: 1fr; gap: 8px;
  padding: 10px 14px; border-bottom: 2px solid var(--line);
}
.fp.is-w .r7-mast { grid-template-columns: 1.35fr 1fr; align-items: center; gap: 22px; padding: 14px 0; }
.r7-m-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.r7-m-tm { display: flex; align-items: center; gap: 8px; }
.r7-m-tm b { display: block; font-size: 13px; font-weight: 780; }
.fp.is-w .r7-m-tm b { font-size: 16px; }
.r7-m-tm small { display: block; font-size: 10px; color: var(--muted); }
.r7-m-tm strong { margin-left: auto; font: 700 30px/.9 var(--disp); color: #f4f1ea; }
.fp.is-w .r7-m-tm strong { font-size: 48px; }
.r7-deck { font-size: 11px; color: #c7d1df; line-height: 1.38; margin-top: 8px; padding-top: 7px; border-top: 1px solid var(--line); }
.fp.is-w .r7-deck { font-size: 12.5px; }
.r7-deck b { color: #f4f1ea; }
.r7-slope { display: block; width: 100%; height: 92px; }
.r7-m-chart-m .r7-slope { height: 74px; }

.r7-cols { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr; gap: 8px; padding: 8px 14px; overflow: hidden; }
.fp.is-w .r7-cols { grid-template-columns: 1fr 1fr; gap: 26px; padding: 12px 0; }
.r7-tbl { display: flex; flex-direction: column; }
.r7-th, .r7-row, .r7-tfoot {
  display: grid; grid-template-columns: minmax(0,1.4fr) minmax(0,.9fr) 44px 44px; align-items: center; gap: 6px;
}
.r7-th {
  padding: 4px 0 6px; border-bottom: 1.5px solid #41526b;
  font-size: 9.5px; font-weight: 800; letter-spacing: .07em; color: #8c9bb0;
}
.r7-row { padding: 6px 0; border-bottom: 1px solid #1b2535; font-size: 11.5px; }
.fp.is-w .r7-row { padding: 10px 0; font-size: 13px; }
.r7-row.is-lv { background: rgba(195,249,106,.05); }
.r7-p { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r7-p strong { font-weight: 700; color: #f4f1ea; }
.r7-p small { font-size: 9.5px; color: var(--muted); }
.r7-stat { font-size: 10px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r7-tr { text-align: right; }
.r7-pr { color: var(--muted); font-size: 11px; }
.r7-tfoot { padding: 6px 0 0; font-size: 10.5px; font-weight: 760; color: #d5dfec; }
.r7-ed-notes {
  flex: none; display: grid; grid-template-columns: 1fr 1fr; gap: 22px;
  padding: 10px 0; border-top: 1px solid var(--line);
}
.r7-en-box span { display: block; font-size: 9px; font-weight: 800; letter-spacing: .09em; color: var(--green); margin-bottom: 3px; }
.r7-en-box p { font-size: 11.5px; color: #b8c5d8; line-height: 1.42; }
.r7-en-box b { color: #f4f1ea; }
.r7-foot {
  flex: none; margin-top: auto; display: flex; justify-content: space-between; align-items: center;
  padding: 8px 14px; border-top: 1px solid var(--line); font-size: 10px; color: var(--muted);
}
.fp.is-w .r7-foot { padding: 10px 0; font-size: 11px; }

/* =========================================================================
   N = 8 · PUNT-ZONE FIELD TELEMETRY
   ========================================================================= */
.r8-wrap { flex: 1; min-height: 0; display: flex; flex-direction: column; background: var(--bg); overflow: hidden; }
.fp.is-w .r8-wrap { border: 1px solid var(--line); border-radius: 12px; }
.r8-head {
  flex: none; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px;
  padding: 10px 14px; border-bottom: 1px solid var(--line); background: #0d1b22;
}
.fp.is-w .r8-head { padding: 12px 24px; }
.r8-tm { display: flex; align-items: center; gap: 8px; min-width: 0; }
.r8-tm.is-r { flex-direction: row-reverse; text-align: right; }
.r8-tm strong { display: block; font-size: 14px; font-weight: 760; }
.r8-tm small { display: block; font-size: 10px; color: var(--muted); }
.fp.is-m .r8-tm { flex-direction: column; gap: 2px; text-align: center; }
.fp.is-m .r8-tm.is-r { flex-direction: column; text-align: center; }
.fp.is-m .r8-tm small { display: none; }
.fp.is-m .r8-tm strong { font-size: 11.5px; }
.fp.is-m .r8-tm.is-r .r8-sc {margin-inline:auto}
.fp.is-m .r8-sc { margin: 0; font-size: 28px; }
.r8-sc { font: 700 34px/.92 var(--disp); margin-left: auto; }
.r8-tm.is-r .r8-sc { margin-left: 0; margin-right: auto; }
.fp.is-w .r8-sc { font-size: 48px; }
.r8-mid { text-align: center; }
.r8-mid small { display: block; font-size: 10px; color: var(--muted); margin-top: 3px; }
.r8-fwrap { flex: none; padding: 8px 12px; border-bottom: 1px solid var(--line); background: #091318; }
.fp.is-w .r8-fwrap { padding: 10px 24px; }
.r8-field { display: block; width: 100%; height: 106px; }
.fp.is-m .r8-field { height: 96px; }
.r8-tabs {
  flex: none; display: flex; align-items: center; gap: 16px; padding: 0 14px; height: 34px;
  border-bottom: 1px solid var(--line);
}
.fp.is-w .r8-tabs { padding: 0 24px; }
.r8-sw { margin-left: auto; font-size: 10.5px; color: var(--muted); }
.r8-list { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: space-evenly; padding: 6px 14px; }
.fp.is-w .r8-list { padding: 8px 24px; }
.r8-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; padding: 6px 0; border-bottom: 1px solid var(--line); }
.fp.is-w .r8-row { gap: 28px; padding: 8px 0; }
.r8-row:last-child { border-bottom: 0; }
.r8-ctop { display: flex; justify-content: space-between; align-items: baseline; font-size: 12.5px; }
.fp.is-w .r8-ctop { font-size: 14px; }
.r8-c.is-r .r8-ctop { flex-direction: row-reverse; }
.r8-ybar { height: 6px; border-radius: 3px; background: #162a33; margin: 5px 0 4px; overflow: hidden; }
.r8-ybar span { display: block; height: 100%; border-radius: 3px; }
.r8-ybar span.is-dash { border: 1.2px dashed; background: transparent !important; }
.r8-c.is-r .r8-ybar span { margin-left: auto; }
.r8-cbot { display: flex; justify-content: space-between; font-size: 10px; color: var(--muted); }
.r8-c.is-r .r8-cbot { flex-direction: row-reverse; }
.r8-foot {
  flex: none; padding: 8px 14px; background: var(--head); border-top: 1px solid var(--line);
  font-size: 10px; color: var(--muted);
}
.fp.is-w .r8-foot { padding: 9px 24px; font-size: 11px; }

/* =========================================================================
   N = 9 · FINISH-LINE PROPORTIONAL WATERFALL RACE
   ========================================================================= */
.r9-wrap { flex: 1; min-height: 0; display: flex; flex-direction: column; background: var(--bg); overflow: hidden; }
.fp.is-w .r9-wrap { border: 1px solid var(--line); border-radius: 12px; }
.r9-top {
  flex: none; display: flex; justify-content: space-between; align-items: center; gap: 8px;
  padding: 8px 14px; background: var(--head); border-bottom: 1px solid var(--line); font-size: 10.5px;
}
.fp.is-w .r9-top { padding: 9px 22px; font-size: 11.5px; }
.r9-t-l { display: flex; align-items: center; gap: 8px; }
.r9-t-sub { color: var(--muted); }
.fp.is-m .r9-t-sub { display: none; }
.r9-t-r b { color: var(--green); }
.r9-stage {
  flex: none; padding: 10px 14px 8px; border-bottom: 1px solid var(--line);
  background: linear-gradient(180deg, #111c2d, #0c1420);
}
.fp.is-w .r9-stage { padding: 12px 22px 10px; }
.r9-scores { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; margin-bottom: 8px; }
.r9-sbox { display: flex; align-items: center; gap: 8px; }
.r9-sbox.is-r { flex-direction: row-reverse; text-align: right; }
.r9-sbox strong { display: block; font: 700 32px/.92 var(--disp); }
.fp.is-w .r9-sbox strong { font-size: 44px; }
.r9-sbox small { display: block; font-size: 10.5px; color: var(--muted); }
.r9-sverdict { text-align: center; }
.r9-sverdict span { display: block; font-size: 10px; font-weight: 700; color: var(--home); letter-spacing: .04em; }
.r9-sverdict b { display: block; font-size: 12px; font-weight: 800; letter-spacing: .02em; margin-top: 2px; }
.r9-svg { display: block; width: 100%; height: 146px; }
.fp.is-m .r9-svg { height: 114px; }

.r9-inspector {
  flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
  padding: 10px 12px; overflow: hidden;
}
.fp.is-w .r9-inspector { gap: 18px; padding: 12px 22px; }
.r9-tcol { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.r9-tch { display: flex; align-items: center; gap: 6px; font-size: 12px; margin-bottom: 2px; }
.r9-tch span { font-size: 10px; color: var(--muted); margin-left: auto; }
.r9-chip {
  display: flex; align-items: center; gap: 7px; padding: 6px 8px; border-radius: 8px;
  background: var(--surf); border: 1px solid var(--line); min-width: 0;
}
.r9-chip.is-lv { border-color: rgba(195,249,106,.45); background: #142330; }
.r9-idx {
  width: 18px; height: 18px; border-radius: 5px; background: #1e2d42; color: #b5c6dc;
  font-size: 10px; font-weight: 760; display: grid; place-items: center; flex: none;
}
.r9-ci { min-width: 0; flex: 1; }
.r9-ci b { display: block; font-size: 12px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r9-ci small { display: block; font-size: 9.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r9-cv { text-align: right; flex: none; }
.r9-cv b { display: block; font-size: 13.5px; font-weight: 780; }
.r9-cv small { display: block; font-size: 9px; color: var(--muted); }
.r9-foot {
  flex: none; display: flex; justify-content: space-between; align-items: center;
  padding: 8px 14px; background: var(--head); border-top: 1px solid var(--line); font-size: 10px; color: var(--muted);
}
.fp.is-w .r9-foot { padding: 9px 22px; font-size: 11px; }

/* =========================================================================
   N = 10 · LIVE SUNDAY SWING COCKPIT
   ========================================================================= */
.r10-cockpit { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; overflow: hidden; }
.fp.is-m .r10-cockpit { gap: 0; }
.r10-verdict {
  flex: none; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 10px;
  padding: 10px 18px; border-radius: 12px; border: 1px solid var(--line);
  background: linear-gradient(108deg, rgba(132,182,255,.16), #0f1928 45%, #0f1928 55%, rgba(98,223,198,.16));
}
.fp.is-m .r10-verdict { border-radius: 0; border-inline: 0; border-top: 0; padding: 9px 12px; gap: 6px; }
.r10-v-side { display: flex; align-items: center; gap: 10px; min-width: 0; }
.r10-v-side.is-r { flex-direction: row-reverse; text-align: right; }
.r10-v-name { display: block; font-size: 15px; font-weight: 780; }
.r10-v-side small { display: block; font-size: 11px; color: var(--muted); }
.fp.is-m .r10-v-side { flex-direction: column; gap: 2px; text-align: center; }
.fp.is-m .r10-v-side.is-r { flex-direction: column; text-align: center; }
.fp.is-m .r10-v-side small { display: none; }
.fp.is-m .r10-v-name { font-size: 11px; }
.fp.is-m .r10-v-num { margin: 0; font-size: 32px; }
.r10-v-num { font: 700 44px/.9 var(--disp); margin-left: auto; }
.r10-v-side.is-r .r10-v-num { margin-left: 0; margin-right: auto; }
.fp.is-w .r10-v-num { font-size: 56px; }
.r10-gauge { display: block; width: 174px; height: 64px; }
.r10-v-mid-m { text-align: center; font-size: 10px; font-weight: 760; }
.r10-v-mid-m span { display: block; }
.r10-v-mid-m b { color: var(--muted); font-size: 12px; }

.r10-body { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr; gap: 8px; padding: 8px 12px; overflow: hidden; }
.fp.is-w .r10-body { grid-template-columns: minmax(0, 1.55fr) 290px; gap: 14px; padding: 0; }
.r10-window {
  background: var(--surf); border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px;
  display: flex; flex-direction: column; gap: 8px; min-height: 0;
}
.fp.is-w .r10-window { padding: 14px 16px; gap: 12px; }
.r10-win-hd { display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 10px; font-weight: 760; letter-spacing: .05em; color: var(--muted); }
.fp.is-m .r10-win-hd > span:last-child { display: none; }
.r10-cards { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.fp.is-w .r10-cards { gap: 12px; }
.r10-card {
  background: #0e1725; border: 1px solid #293c54; border-radius: 10px; padding: 8px 10px;
  display: flex; flex-direction: column; justify-content: space-between; gap: 5px;
}
.fp.is-w .r10-card { padding: 12px 14px; }
.r10-card.is-home { border-top: 3px solid var(--home); }
.r10-card.is-away { border-top: 3px solid var(--away); }
.r10-card.is-pre { border-style: dashed; background: #0c1420; }
.r10-ctop { display: flex; justify-content: space-between; align-items: center; gap: 4px; }
.r10-badge { font-size: 9px; font-weight: 800; letter-spacing: .05em; padding: 2px 6px; border-radius: 4px; background: #1b2a3e; color: #b7c7de; }
.r10-badge.is-lv { background: rgba(195,249,106,.18); color: var(--green); }
.r10-g { font-size: 10px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.r10-cmid { display: flex; justify-content: space-between; align-items: flex-end; gap: 6px; }
.r10-cmid strong { display: block; font-size: 13px; font-weight: 740; }
.fp.is-w .r10-cmid strong { font-size: 15.5px; }
.r10-cmid small { display: block; font-size: 9.8px; color: var(--muted); margin-top: 2px; }
.r10-cpts { text-align: right; flex: none; }
.r10-cpts b { display: block; font: 700 24px/.92 var(--disp); }
.fp.is-w .r10-cpts b { font-size: 32px; }
.r10-cpts span { display: block; font-size: 9.8px; color: var(--muted); }
.r10-arc { display: block; width: 100%; height: 24px; }

.r10-rail { display: flex; flex-direction: column; gap: 8px; min-height: 0; }
.r10-rsec {
  background: var(--surf); border: 1px solid var(--line); border-radius: 10px; padding: 9px 11px;
}
.fp.is-w .r10-rsec { padding: 12px 14px; border-radius: 12px; }
.r10-rhd { display: flex; justify-content: space-between; align-items: center; font-size: 9.8px; font-weight: 780; letter-spacing: .06em; color: var(--muted); margin-bottom: 7px; }
.r10-bgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.r10-brow {
  display: flex; align-items: center; gap: 5px; padding: 5px 7px; border-radius: 7px;
  background: #0d1624; font-size: 11px;
}
.r10-brow small { color: var(--muted); font-size: 9.5px; }
.r10-brow em { font-style: normal; font-weight: 760; margin-left: auto; }
.r10-feed {
  display: flex; align-items: center; gap: 6px; padding: 5px 0; border-top: 1px solid var(--line); font-size: 10.5px;
}
.r10-feed:first-of-type { border-top: 0; padding-top: 0; }
.r10-feed span { color: #cbd7e8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; }
.r10-feed em { font-style: normal; font-weight: 760; flex: none; }
.r10-feed em.is-neg { color: #ff9c92; }
.r10-bench {
  margin-top: auto; padding: 7px 10px; border-radius: 8px; background: var(--head);
  border: 1px solid var(--line); font-size: 10px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
`;

  return {
    css,
    items,
    pick: 6,
    render
  };
})();
