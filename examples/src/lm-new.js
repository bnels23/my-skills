window.LMNEW = (() => {
  const LOGO = `<svg class="lm-mark" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" fill="#f44e2c" rx="10"/><path d="M5 26L14 9h6l-9 17zm10 0 9-17h6l-9 17z" fill="#fff8ef"/></svg>`;

  const SPORT_BG = {
    bball: '#f7bc73',
    base: '#f1b6a2',
    foot: '#9ec5e6',
    hock: '#c6c2ec',
    socc: '#9fd8b5',
    tenn: '#cde07b',
  };

  function sportArt(kind) {
    const s = {
      bball: `<svg viewBox="0 0 72 96" class="lm-sart" aria-hidden="true"><circle cx="42" cy="54" r="30" fill="#18211f" fill-opacity=".11"/><circle cx="38" cy="54" r="24" fill="none" stroke="#18211f" stroke-width="2.4"/><path d="M14 54h48M38 30v48M21 37c9 7 9 27 0 34M55 37c-9 7-9 27 0 34" fill="none" stroke="#18211f" stroke-width="2" stroke-linecap="round"/><path d="M8 24h18" stroke="#18211f" stroke-width="1.6" stroke-opacity=".35"/></svg>`,
      hock: `<svg viewBox="0 0 72 96" class="lm-sart" aria-hidden="true"><ellipse cx="38" cy="64" rx="22" ry="9" fill="#18211f" fill-opacity=".14"/><path d="M18 28l28 38c3 4 8 4 13 2M54 28L26 66c-3 4-8 4-13 2" fill="none" stroke="#18211f" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="36" cy="74" rx="11" ry="4.5" fill="#18211f"/></svg>`,
      base: `<svg viewBox="0 0 72 96" class="lm-sart" aria-hidden="true"><rect x="20" y="36" width="32" height="32" transform="rotate(45 36 52)" fill="#18211f" fill-opacity=".11" stroke="#18211f" stroke-width="2.2"/><circle cx="36" cy="52" r="14" fill="#f1b6a2" stroke="#18211f" stroke-width="2.2"/><path d="M27 42c4 5 4 15 0 20M45 42c-4 5-4 15 0 20" fill="none" stroke="#18211f" stroke-width="1.8" stroke-dasharray="2.5 2.5"/></svg>`,
      foot: `<svg viewBox="0 0 72 96" class="lm-sart" aria-hidden="true"><path d="M12 64C18 38 42 28 60 36c-6 26-30 36-48 28z" fill="#18211f" fill-opacity=".12" stroke="#18211f" stroke-width="2.4" stroke-linejoin="round"/><path d="M27 55l18-10M31 48l4 6M36 45l4 6M41 42l4 6" stroke="#18211f" stroke-width="2" stroke-linecap="round"/></svg>`,
      tenn: `<svg viewBox="0 0 72 96" class="lm-sart" aria-hidden="true"><rect x="12" y="30" width="48" height="44" rx="4" fill="none" stroke="#18211f" stroke-width="1.8" stroke-opacity=".35"/><line x1="12" y1="52" x2="60" y2="52" stroke="#18211f" stroke-width="1.8" stroke-opacity=".4"/><circle cx="38" cy="54" r="17" fill="#cde07b" stroke="#18211f" stroke-width="2.4"/><path d="M25 43c7 6 7 16 0 22M51 43c-7 6-7 16 0 22" fill="none" stroke="#18211f" stroke-width="2"/></svg>`,
      socc: `<svg viewBox="0 0 72 96" class="lm-sart" aria-hidden="true"><circle cx="36" cy="54" r="22" fill="#18211f" fill-opacity=".1" stroke="#18211f" stroke-width="2.4"/><polygon points="36,44 45,50 42,60 30,60 27,50" fill="#18211f"/><path d="M36 44V32M45 50l11-4M42 60l7 10M30 60l-7 10M27 50l-11-4" stroke="#18211f" stroke-width="1.8"/></svg>`,
    };
    return s[kind] || s.bball;
  }

  function topbar(wide, activeTab, statusText = '14s ago', placedCount = 12) {
    const tabs = wide
      ? `<nav class="lm-nav" aria-label="Primary">
          <span class="lm-tab${activeTab === 'board' ? ' on' : ''}">Odds board</span>
          <span class="lm-tab${activeTab === 'wallet' ? ' on' : ''}">Promo wallet</span>
          <span class="lm-tab${activeTab === 'ledger' ? ' on' : ''}">CLV ledger</span>
          <span class="lm-tab${activeTab === 'shield' ? ' on' : ''}">Risk &amp; books</span>
          <span class="lm-tab${activeTab === 'lab' ? ' on' : ''}">Replay lab</span>
        </nav>`
      : '';
    return `<header class="lm-top">
      <div class="lm-brand">${LOGO}<span>LineMint</span></div>
      <span class="lm-state">${wide ? 'Iowa <em>Books</em>' : 'IA'}</span>
      ${tabs}
      <div class="lm-sp"></div>
      <span class="lm-live"><i class="lm-dot"></i>${statusText}</span>
      <span class="lm-placed">${wide ? 'Placed' : 'Log'}<b>${placedCount}</b></span>
    </header>`;
  }

  function stub({ sport, rank, league, time, team, bet, matchup, ev, book, odds, badge, extraMid = '', extraRight = '', warn = false }) {
    const bg = SPORT_BG[sport] || '#d5dfd8';
    return `<article class="lm-stub${warn ? ' is-warn' : ''}">
      <div class="lm-cap" style="background:${bg}">
        <span class="lm-rank">${rank}</span>
        ${sportArt(sport)}
      </div>
      <div class="lm-mid">
        <div class="lm-meta"><b>${league}</b> · ${time}${badge ? ` <span class="lm-pill">${badge}</span>` : ''}</div>
        <div class="lm-sel">${team}</div>
        <div class="lm-bet">${bet}</div>
        ${extraMid}
        <div class="lm-match">${matchup}</div>
      </div>
      <div class="lm-tear">
        <div class="lm-metric">
          <small>EV</small>
          <strong class="lm-pine">${ev}</strong>
        </div>
        <div class="lm-metric">
          <small>${book}</small>
          <strong>${odds}</strong>
        </div>
        ${extraRight}
      </div>
    </article>`;
  }

  // 1. Kelly stake stamp
  function render1(wide) {
    const s1 = stub({
      sport: 'bball', rank: '#1', league: 'NBA', time: '7:30 PM',
      team: 'Northport Owls +4.5', bet: 'Point spread · Fair -114 (Pin)',
      matchup: 'Northport Owls at Redriver Pines', ev: '+5.4%', book: 'DraftKings', odds: '-102',
      extraRight: `<div class="lm-stamp"><b>$35</b><small>1.5% · ¼K</small></div>`,
    });
    const s2 = stub({
      sport: 'hock', rank: '#2', league: 'NHL', time: '8:00 PM',
      team: 'Silver Lake Wolves ML', bet: 'Moneyline · Fair +128 (Pin)',
      matchup: 'Silver Lake Wolves at Copper Hawks', ev: '+4.2%', book: 'FanDuel', odds: '+138',
      extraRight: `<div class="lm-stamp"><b>$20</b><small>0.8% · ¼K</small></div>`,
    });
    const s3 = stub({
      sport: 'base', rank: '#3', league: 'MLB', time: '8:10 PM',
      team: 'Clearwater Jays O 8.5', bet: 'Game total · Fair -102 (Circa)',
      matchup: 'Clearwater Jays vs Milltown Oaks', ev: '+3.8%', book: 'BetMGM', odds: '+106',
      extraRight: `<div class="lm-stamp"><b>$20</b><small>0.8% · ¼K</small></div>`,
    });
    const s4 = stub({
      sport: 'tenn', rank: '#4', league: 'ATP', time: '9:15 PM',
      team: 'T. Kováč -2.5 Games', bet: 'Game spread · Fair +105 (Pin)',
      matchup: 'T. Kováč vs L. Marchetti', ev: '+3.5%', book: 'Caesars', odds: '+112',
      extraRight: `<div class="lm-stamp"><b>$20</b><small>0.8% · ¼K</small></div>`,
    });

    const kellyCurve = `<svg viewBox="0 0 340 108" class="lm-svg lm-svg-kelly" aria-label="Kelly growth vs drawdown">
      <rect width="340" height="108" rx="8" fill="#faf7ee"/>
      <g stroke="#e4e0d4" stroke-width="1">
        <line x1="34" y1="20" x2="324" y2="20"/><line x1="34" y1="50" x2="324" y2="50"/><line x1="34" y1="80" x2="324" y2="80"/>
      </g>
      <path d="M34 80 C92 28, 158 20, 210 31 C260 42, 294 68, 324 88" fill="none" stroke="#006d50" stroke-width="2.6"/>
      <path d="M34 80 C92 28, 158 20, 210 31 L210 80 L34 80 Z" fill="#006d50" fill-opacity=".12"/>
      <line x1="100" y1="14" x2="100" y2="86" stroke="#f44e2c" stroke-width="1.8" stroke-dasharray="3 3"/>
      <circle cx="100" cy="41" r="5" fill="#f44e2c" stroke="#fffefb" stroke-width="2"/>
      <rect x="110" y="13" width="112" height="21" rx="5" fill="#181d1d"/>
      <text x="166" y="27" text-anchor="middle" fill="#fff8ef" font-size="10" font-weight="720">Active: ¼ Kelly ($35)</text>
      <text x="34" y="99" fill="#56635e" font-size="9.5">0×</text>
      <text x="100" y="99" text-anchor="middle" fill="#f44e2c" font-size="9.5" font-weight="740">¼ Kelly</text>
      <text x="174" y="99" text-anchor="middle" fill="#56635e" font-size="9.5">½K</text>
      <text x="248" y="99" text-anchor="middle" fill="#56635e" font-size="9.5">Full K</text>
      <text x="322" y="99" text-anchor="end" fill="#ae433a" font-size="9.5">Overbet</text>
      <text x="12" y="24" fill="#56635e" font-size="9">ROI</text>
    </svg>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'board', '12s ago', 12)}
        <main class="lm-main lm-col">
          <div class="lm-head">
            <div><h1>Odds board</h1><p class="lm-sub">Bankroll-scaled stakes stamped on every stub</p></div>
            <span class="lm-chip-dark">EV · Straight</span>
          </div>
          <div class="lm-kbar">
            <div class="lm-kb-item"><small>Bankroll</small><b>$2,400</b></div>
            <div class="lm-kb-item"><small>Multiplier</small><b class="lm-pine">¼ Kelly</b></div>
            <div class="lm-kb-item"><small>Rounding</small><b>Nearest $5</b></div>
            <div class="lm-kb-item"><small>Shown</small><b>$75</b></div>
          </div>
          <div class="lm-stack">${s1}${s2}${s3}</div>
          <section class="lm-card lm-pad-sm lm-grow">
            <div class="lm-row-sb"><b class="lm-lbl">Rounded stake · Stub #1</b><span class="lm-tag-mint">$33.05 → $35</span></div>
            ${kellyCurve}
            <div class="lm-mini-3">
              <div><small>Flat ($25)</small><b>+$1.35 EV</b></div>
              <div class="on"><small>¼K ($35)</small><b>+$1.89 EV</b></div>
              <div><small>½K ($65)</small><b>+$3.51 EV</b></div>
            </div>
          </section>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'board', '12s ago', 12)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Odds board · Kelly stake stamps</h1><p class="lm-sub">Every ticket calculates its fractional Kelly unit and rounds cleanly to sportsbook-friendly increments</p></div>
          <div class="lm-kbar lm-kbar-w">
            <div class="lm-kb-item"><small>Bankroll</small><b>$2,400</b></div>
            <div class="lm-kb-item"><small>Sizing</small><b class="lm-pine">¼ Kelly (0.25×)</b></div>
            <div class="lm-kb-item"><small>Rounding</small><b>Nearest $5</b></div>
            <div class="lm-kb-item"><small>Max stub cap</small><b>3.0% ($72)</b></div>
          </div>
        </div>
        <div class="lm-grid-w lm-g-64">
          <div class="lm-stack-w">${s1}${s2}${s3}${s4}</div>
          <aside class="lm-col lm-gap-12">
            <section class="lm-card lm-pad">
              <div class="lm-row-sb"><h2>Sizing profile · #1 Owls +4.5</h2><span class="lm-tag-mint">Nearest $5</span></div>
              <p class="lm-muted">Exact ¼ Kelly is <b>$33.05</b> (1.38% of bankroll). Rounded to <b>$35</b> using the nearest $5. The example will change with the fair price.</p>
              ${kellyCurve}
              <div class="lm-mini-3">
                <div><small>Flat unit ($25)</small><b>+$1.35 EV</b><em>1.0% roll</em></div>
                <div class="on"><small>¼ Kelly ($35)</small><b>+$1.89 EV</b><em>1.5% roll</em></div>
                <div><small>½ Kelly ($65)</small><b>+$3.51 EV</b><em>2.7% roll</em></div>
              </div>
            </section>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>Tonight’s stake budget</h2><span class="lm-muted">4 queued stubs</span></div>
              <div class="lm-bar-list">
                <div class="lm-bl"><span>DraftKings · Owls +4.5</span><b>$35</b><i style="width:70%"></i></div>
                <div class="lm-bl"><span>FanDuel · Wolves ML</span><b>$20</b><i style="width:40%"></i></div>
                <div class="lm-bl"><span>BetMGM · Jays O 8.5</span><b>$20</b><i style="width:40%"></i></div>
                <div class="lm-bl"><span>Caesars · Kováč -2.5</span><b>$20</b><i style="width:40%"></i></div>
              </div>
              <div class="lm-foot-note">Total deployment: <b>$95 (3.96% of bankroll)</b> · Est. slate EV <b>+$4.19</b>. LineMint never sends wagers.</div>
            </section>
          </aside>
        </div>
      </main>
    </div>`;
  }

  // 2. Edge history
  function render2(wide) {
    const sparkFast = `<div class="lm-hl-row">
      <svg viewBox="0 0 112 22" class="lm-spark" aria-hidden="true">
        <path d="M2 4 L34 6 L68 9 L108 13 L108 17 L68 16 L34 18 L2 20 Z" fill="#f44e2c" fill-opacity=".15"/>
        <path d="M2 4 L34 6 L68 9 L108 13" fill="none" stroke="#182321" stroke-width="1.7"/>
        <path d="M2 20 L34 18 L68 16 L108 17" fill="none" stroke="#f44e2c" stroke-width="1.9"/>
        <circle cx="108" cy="13" r="2.3" fill="#182321"/><circle cx="108" cy="17" r="2.3" fill="#f44e2c"/>
      </svg>
      <span class="lm-hl-tag fast">Closing · ~6m left</span>
    </div>`;
    const sparkSteady = `<div class="lm-hl-row">
      <svg viewBox="0 0 112 22" class="lm-spark" aria-hidden="true">
        <path d="M2 5 L108 5 L108 18 L2 17 Z" fill="#006d50" fill-opacity=".12"/>
        <path d="M2 5 L40 5 L78 6 L108 5" fill="none" stroke="#182321" stroke-width="1.7"/>
        <path d="M2 17 L40 18 L78 17 L108 18" fill="none" stroke="#006d50" stroke-width="1.9"/>
        <circle cx="108" cy="5" r="2.3" fill="#182321"/><circle cx="108" cy="18" r="2.3" fill="#006d50"/>
      </svg>
      <span class="lm-hl-tag steady">Holding · 42m</span>
    </div>`;
    const sparkWide = `<div class="lm-hl-row">
      <svg viewBox="0 0 112 22" class="lm-spark" aria-hidden="true">
        <path d="M2 12 L42 9 L76 5 L108 3 L108 19 L76 18 L42 18 L2 17 Z" fill="#006d50" fill-opacity=".16"/>
        <path d="M2 12 L42 9 L76 5 L108 3" fill="none" stroke="#006d50" stroke-width="1.9"/>
        <path d="M2 17 L42 18 L76 18 L108 19" fill="none" stroke="#182321" stroke-width="1.7"/>
        <circle cx="108" cy="3" r="2.3" fill="#006d50"/><circle cx="108" cy="19" r="2.3" fill="#182321"/>
      </svg>
      <span class="lm-hl-tag wide">Widening +2.3%</span>
    </div>`;
    const sparkMid = `<div class="lm-hl-row">
      <svg viewBox="0 0 112 22" class="lm-spark" aria-hidden="true">
        <path d="M2 5 L45 7 L80 8 L108 10 L108 18 L80 18 L45 19 L2 19 Z" fill="#006d50" fill-opacity=".12"/>
        <path d="M2 5 L45 7 L80 8 L108 10" fill="none" stroke="#182321" stroke-width="1.7"/>
        <path d="M2 19 L45 19 L80 18 L108 18" fill="none" stroke="#006d50" stroke-width="1.9"/>
        <circle cx="108" cy="10" r="2.3" fill="#182321"/><circle cx="108" cy="18" r="2.3" fill="#006d50"/>
      </svg>
      <span class="lm-hl-tag steady">Drift · ~24m left</span>
    </div>`;

    const s1 = stub({
      sport: 'bball', rank: '#1', league: 'NBA', time: '7:00 PM',
      team: 'Harbor Kings U 221.5', bet: 'Game total · Pin -122 → -117',
      matchup: 'Harbor Kings vs Summit Elk', ev: '+3.4%', book: 'FanDuel', odds: '-104',
      extraMid: sparkFast, warn: true,
      extraRight: `<span class="lm-vel-pill fast">↓ 1.5% / 15m</span>`,
    });
    const s2 = stub({
      sport: 'hock', rank: '#2', league: 'NHL', time: '8:00 PM',
      team: 'Copper Hawks -1.5', bet: 'Puck line · Pin +156 → +150',
      matchup: 'Copper Hawks vs Bayside Gulls', ev: '+4.4%', book: 'BetMGM', odds: '+168',
      extraMid: sparkWide,
      extraRight: `<span class="lm-vel-pill wide">↑ 2.3% / 12m</span>`,
    });
    const s3 = stub({
      sport: 'foot', rank: '#3', league: 'NFL', time: 'Sun 1:00 PM',
      team: 'Heartland Stags +3.5', bet: 'Point spread · Circa -115 flat',
      matchup: 'Heartland Stags at Granite Bulls', ev: '+3.1%', book: 'Caesars', odds: '-105',
      extraMid: sparkSteady,
      extraRight: `<span class="lm-vel-pill steady">Stable 42m</span>`,
    });
    const s4 = stub({
      sport: 'base', rank: '#4', league: 'MLB', time: '8:10 PM',
      team: 'Clearwater Jays O 8.5', bet: 'Game total · Circa -100 → -104',
      matchup: 'Clearwater Jays vs Milltown Oaks', ev: '+3.8%', book: 'DraftKings', odds: '+106',
      extraMid: sparkMid,
      extraRight: `<span class="lm-vel-pill steady">~24m left</span>`,
    });

    const histSvg = `<svg viewBox="0 0 340 124" class="lm-svg lm-svg-hist" aria-label="Edge half-life distribution">
      <rect width="340" height="124" rx="8" fill="#faf7ee"/>
      <g stroke="#e5e1d6" stroke-width="1">
        <line x1="24" y1="22" x2="318" y2="22"/><line x1="24" y1="54" x2="318" y2="54"/><line x1="24" y1="86" x2="318" y2="86"/>
      </g>
      <rect x="40" y="54" width="48" height="42" rx="5" fill="#f44e2c"/>
      <rect x="110" y="28" width="48" height="68" rx="5" fill="#e59a42"/>
      <rect x="180" y="42" width="48" height="54" rx="5" fill="#006d50"/>
      <rect x="250" y="68" width="48" height="28" rx="5" fill="#2c9c78"/>
      <text x="64" y="47" text-anchor="middle" font-size="11.5" font-weight="780" fill="#182321">5</text>
      <text x="134" y="21" text-anchor="middle" font-size="11.5" font-weight="780" fill="#182321">11</text>
      <text x="204" y="35" text-anchor="middle" font-size="11.5" font-weight="780" fill="#182321">9</text>
      <text x="274" y="61" text-anchor="middle" font-size="11.5" font-weight="780" fill="#182321">3</text>
      <text x="64" y="112" text-anchor="middle" font-size="10" font-weight="600" fill="#56635e">&lt;10m left</text>
      <text x="134" y="112" text-anchor="middle" font-size="10" font-weight="600" fill="#56635e">10–30m</text>
      <text x="204" y="112" text-anchor="middle" font-size="10" font-weight="600" fill="#56635e">Steady</text>
      <text x="274" y="112" text-anchor="middle" font-size="10" font-weight="600" fill="#56635e">Widening</text>
    </svg>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'board', '9s ago', 12)}
        <main class="lm-main lm-col">
          <div class="lm-head">
            <div><h1>Edge half-life</h1><p class="lm-sub">20-min sharp vs soft convergence on every stub</p></div>
            <span class="lm-pill-warn">5 closing fast</span>
          </div>
          <div class="lm-legend-strip">
            <span><i class="lm-sw ink"></i>Soft book</span>
            <span><i class="lm-sw verm"></i>Sharp closing in</span>
            <span><i class="lm-sw pine"></i>Holding / widening</span>
          </div>
          <div class="lm-stack">${s1}${s2}${s3}</div>
          <section class="lm-card lm-pad-sm lm-grow">
            <div class="lm-row-sb"><b class="lm-lbl">Slate velocity pulse</b><span class="lm-muted">28 active edges</span></div>
            ${histSvg}
          </section>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'board', '9s ago', 12)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Odds board · Edge half-life strip</h1><p class="lm-sub">Tracks how fast soft books are catching up to Pinnacle and Circa across recent 3-minute scans</p></div>
          <div class="lm-seg">
            <span class="on">All 28</span><span>Closing fast (5)</span><span>Widening (3)</span><span>Steady (9)</span>
          </div>
        </div>
        <div class="lm-grid-w lm-g-64">
          <div class="lm-stack-w">${s1}${s2}${s3}${s4}</div>
          <aside class="lm-col lm-gap-12">
            <section class="lm-card lm-pad">
              <div class="lm-row-sb"><h2>Slate convergence speed</h2><span class="lm-muted">28 active EV lines</span></div>
              ${histSvg}
              <p class="lm-muted">Median NBA mispricing holds for <b>14 minutes</b> tonight; NHL puck lines average <b>29 minutes</b>.</p>
            </section>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>Recent sharp steam feed</h2><span class="lm-tag-warn">Live delta</span></div>
              <div class="lm-feed-list">
                <div class="lm-fi"><span class="lm-t">6:52 PM</span><b>Copper Hawks -1.5</b><em class="lm-pine">Pin +156 → +150</em></div>
                <div class="lm-fi"><span class="lm-t">6:49 PM</span><b>Harbor Kings U 221.5</b><em class="lm-red">FD -102 → -104</em></div>
                <div class="lm-fi"><span class="lm-t">6:43 PM</span><b>Ironwood Lynx +5.5</b><em class="lm-red">Edge gone (0.1%)</em></div>
                <div class="lm-fi"><span class="lm-t">6:37 PM</span><b>Clearwater Jays O 8.5</b><em class="lm-pine">Circa -100 → -104</em></div>
                <div class="lm-fi"><span class="lm-t">6:29 PM</span><b>Heartland Stags +3.5</b><em class="lm-muted">Flat 42m</em></div>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>`;
  }

  // 3. Promo wallet
  function render3(wide) {
    const ring = (pct, col, txt) => `<svg viewBox="0 0 42 42" class="lm-ring" aria-hidden="true">
      <circle cx="21" cy="21" r="17" fill="none" stroke="#e5e1d5" stroke-width="3.6"/>
      <circle cx="21" cy="21" r="17" fill="none" stroke="${col}" stroke-width="3.6" stroke-dasharray="${pct} 107" stroke-linecap="round" transform="rotate(-90 21 21)"/>
      <text x="21" y="24.5" text-anchor="middle" font-size="10" font-weight="780" fill="#182321">${txt}</text>
    </svg>`;

    const v1 = `<article class="lm-voucher urgent">
      <div class="lm-v-top">
        ${ring(24, '#f44e2c', '4h')}
        <div class="lm-v-info">
          <div class="lm-v-eyebrow"><b>FanDuel</b> · Bonus Bet · Expires 11:59 PM</div>
          <div class="lm-v-title">$25 Free Bet Token</div>
        </div>
        <div class="lm-v-val"><small>Best yield</small><b>$18.55</b></div>
      </div>
      <div class="lm-v-match">
        <span class="lm-v-badge">74.2% conv</span>
        <span><b>Summit Elk ML +410</b> · Hedge DK -475 ($87.75)</span>
      </div>
    </article>`;

    const v2 = `<article class="lm-voucher">
      <div class="lm-v-top">
        ${ring(62, '#006d50', '2d')}
        <div class="lm-v-info">
          <div class="lm-v-eyebrow"><b>DraftKings</b> · Profit Boost · Max $50 · Min -200</div>
          <div class="lm-v-title">30% NBA Boost</div>
        </div>
        <div class="lm-v-val"><small>Boosted EV</small><b>+$6.40</b></div>
      </div>
      <div class="lm-v-match">
        <span class="lm-v-badge">+12.8% EV</span>
        <span><b>M. Holloway O 24.5 Pts</b> · +115 → +150</span>
      </div>
    </article>`;

    const v3 = `<article class="lm-voucher">
      <div class="lm-v-top">
        ${ring(82, '#2d7a9e', '4d')}
        <div class="lm-v-info">
          <div class="lm-v-eyebrow"><b>BetMGM</b> · Risk-Free · 70% refund model</div>
          <div class="lm-v-title">$50 No-Sweat Token</div>
        </div>
        <div class="lm-v-val"><small>Est. EV</small><b>+$10.70</b></div>
      </div>
      <div class="lm-v-match">
        <span class="lm-v-badge">+21.4% EV</span>
        <span><b>Bayside Gulls +1.5</b> · +185 vs Pin +174</span>
      </div>
    </article>`;

    const v4 = `<article class="lm-voucher">
      <div class="lm-v-top">
        ${ring(92, '#62736e', '5d')}
        <div class="lm-v-info">
          <div class="lm-v-eyebrow"><b>Caesars</b> · Qualifying Bet · Bet $25 Get $10</div>
          <div class="lm-v-title">$25 Promo Qualifier</div>
        </div>
        <div class="lm-v-val"><small>Net EV</small><b>+$6.15</b></div>
      </div>
      <div class="lm-v-match">
        <span class="lm-v-badge">-0.9% hold</span>
        <span><b>Redriver Pines -3.5 (-108)</b> · Hedge FD +3.5 (+106)</span>
      </div>
    </article>`;

    const yieldChart = `<svg viewBox="0 0 340 104" class="lm-svg lm-svg-yield" aria-label="Promo yield rescue">
      <rect width="340" height="104" rx="8" fill="#faf7ee"/>
      <text x="14" y="21" font-size="11" font-weight="680" fill="#56635e">Optimal LineMint match</text>
      <rect x="14" y="28" width="252" height="22" rx="5" fill="#006d50"/>
      <text x="274" y="43" font-size="12" font-weight="800" fill="#006d50">$41.80</text>
      <text x="14" y="68" font-size="11" font-weight="680" fill="#56635e">Casual -110 usage</text>
      <rect x="14" y="74" width="150" height="22" rx="5" fill="#c9c5b8"/>
      <text x="172" y="89" font-size="12" font-weight="740" fill="#56635e">$24.60</text>
      <rect x="158" y="31" width="100" height="16" rx="4" fill="#fffefb" fill-opacity=".22"/>
      <text x="208" y="42.5" text-anchor="middle" font-size="10" font-weight="740" fill="#fffefb">+$17.20 rescued</text>
    </svg>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'wallet', '18s ago', 12)}
        <main class="lm-main lm-col">
          <div class="lm-head">
            <div><h1>Promo wallet</h1><p class="lm-sub">Active vouchers paired to live board matches</p></div>
            <span class="lm-btn-sm">+ Add promo</span>
          </div>
          <div class="lm-kpi-3">
            <div><small>Face value</small><b>$130</b></div>
            <div class="hi"><small>Est. cash yield</small><b>$41.80</b></div>
            <div><small>Expiring tonight</small><b class="lm-red">1 ($25)</b></div>
          </div>
          <div class="lm-stack">${v1}${v2}${v3}</div>
          <section class="lm-card lm-pad-sm lm-grow">
            <div class="lm-row-sb"><b class="lm-lbl">Yield rescued vs casual play</b><span class="lm-tag-mint">+$17.20</span></div>
            ${yieldChart}
          </section>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'wallet', '18s ago', 12)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Promo wallet &amp; expiry rail</h1><p class="lm-sub">Tracks active boosts, bonus bets, and caps across Iowa books with their highest-yield live ticket match</p></div>
          <span class="lm-btn-dark">+ Add voucher</span>
        </div>
        <div class="lm-grid-w lm-g-60">
          <div class="lm-stack-w">${v1}${v2}${v3}${v4}</div>
          <aside class="lm-col lm-gap-12">
            <section class="lm-card lm-pad">
              <div class="lm-row-sb"><h2>Wallet yield summary</h2><span class="lm-tag-mint">+$17.20 rescued</span></div>
              <div class="lm-kpi-3">
                <div><small>Active tokens</small><b>4</b></div>
                <div class="hi"><small>Expected cash</small><b>$41.80</b></div>
                <div><small>Urgent (&lt;12h)</small><b class="lm-red">$25 FD</b></div>
              </div>
              ${yieldChart}
            </section>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>Selected match · FD $25 Bonus</h2><span class="lm-tag-warn">4h left</span></div>
              <div class="lm-kv-list">
                <div><span>Bonus leg</span><b>Summit Elk ML +410 (FanDuel)</b></div>
                <div><span>Hedge leg</span><b>Harbor Kings ML -475 (DraftKings)</b></div>
                <div><span>Hedge stake</span><b>$87.75 cash</b></div>
                <div><span>Locked profit</span><b class="lm-pine">+$18.55 either outcome (74.2%)</b></div>
              </div>
              <div class="lm-foot-note">Tap match to open full two-leg ticket calculator and log after placing externally.</div>
            </section>
          </aside>
        </div>
      </main>
    </div>`;
  }

  // 4. Closing Line Value (CLV) Ledger
  function render4(wide) {
    const clvSvg = `<svg viewBox="0 0 430 164" class="lm-svg lm-svg-clv" aria-label="Cumulative CLV chart">
      <rect width="430" height="164" rx="10" fill="#faf7ee"/>
      <g stroke="#e5e1d6" stroke-width="1">
        <line x1="44" y1="22" x2="414" y2="22"/>
        <line x1="44" y1="58" x2="414" y2="58"/>
        <line x1="44" y1="94" x2="414" y2="94"/>
        <line x1="44" y1="130" x2="414" y2="130" stroke="#cbc7ba"/>
      </g>
      <path d="M44 130 L102 115 L160 98 L220 84 L282 65 L348 48 L412 24 L412 74 L348 90 L282 103 L220 114 L160 122 L102 127 L44 130 Z" fill="#006d50" fill-opacity=".13"/>
      <path d="M44 130 L102 123 L160 105 L220 113 L282 86 L348 80 L412 64" fill="none" stroke="#808d87" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M44 130 L102 119 L160 108 L220 96 L282 80 L348 64 L412 46" fill="none" stroke="#006d50" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="412" cy="46" r="4.5" fill="#006d50" stroke="#fffefb" stroke-width="2"/>
      <circle cx="412" cy="64" r="3.8" fill="#56635e" stroke="#fffefb" stroke-width="1.5"/>
      <g>
        <circle cx="68" cy="138" r="2.7" fill="#006d50"/><circle cx="88" cy="138" r="2.7" fill="#006d50"/><circle cx="110" cy="138" r="2.7" fill="#ae433a"/>
        <circle cx="134" cy="138" r="2.7" fill="#006d50"/><circle cx="158" cy="138" r="2.7" fill="#006d50"/><circle cx="182" cy="138" r="2.7" fill="#006d50"/>
        <circle cx="206" cy="138" r="2.7" fill="#ae433a"/><circle cx="230" cy="138" r="2.7" fill="#006d50"/><circle cx="256" cy="138" r="2.7" fill="#006d50"/>
        <circle cx="282" cy="138" r="2.7" fill="#006d50"/><circle cx="308" cy="138" r="2.7" fill="#ae433a"/><circle cx="334" cy="138" r="2.7" fill="#006d50"/>
        <circle cx="360" cy="138" r="2.7" fill="#006d50"/><circle cx="386" cy="138" r="2.7" fill="#006d50"/><circle cx="406" cy="138" r="2.7" fill="#006d50"/>
      </g>
      <text x="38" y="26" text-anchor="end" font-size="10.5" fill="#56635e">+$200</text>
      <text x="38" y="62" text-anchor="end" font-size="10.5" fill="#56635e">+$120</text>
      <text x="38" y="98" text-anchor="end" font-size="10.5" fill="#56635e">+$60</text>
      <text x="38" y="133" text-anchor="end" font-size="10.5" fill="#56635e">$0</text>
      <rect x="288" y="22" width="118" height="20" rx="5" fill="#006d50"/>
      <text x="347" y="35.5" text-anchor="middle" font-size="10.5" font-weight="740" fill="#fffefb">CLV Edge +$142.60</text>
      <text x="408" y="81" text-anchor="end" font-size="10" font-weight="680" fill="#56635e">Cash +$118.40</text>
      <text x="44" y="155" font-size="10" fill="#56635e">Nov 19</text>
      <text x="228" y="155" text-anchor="middle" font-size="10" fill="#56635e">Beat close (pine) · Missed (red)</text>
      <text x="412" y="155" text-anchor="end" font-size="10" fill="#56635e">Dec 18</text>
    </svg>`;

    const rows = [
      { pick: 'Redriver Pines -4.5', meta: 'NBA · DraftKings', taken: '-104', close: '-118', clv: '+3.9%', ok: true },
      { pick: 'Milltown Oaks ML', meta: 'MLB · FanDuel', taken: '+142', close: '+129', clv: '+3.4%', ok: true },
      { pick: 'Riverbend Volts O 46.5', meta: 'NFL · Caesars', taken: '-108', close: '-104', clv: '-1.1%', ok: false },
      { pick: 'Frostline Bears U 5.5', meta: 'NHL · BetMGM', taken: '+104', close: '-108', clv: '+4.1%', ok: true },
    ];
    const rowHtml = (r) => `<div class="lm-clv-row">
      <div><b>${r.pick}</b><small>${r.meta}</small></div>
      <div class="lm-clv-move"><span>${r.taken}</span><em>→</em><b>${r.close}</b></div>
      <span class="lm-clv-pill ${r.ok ? 'ok' : 'bad'}">${r.clv}</span>
    </div>`;

    const bookBars = `<div class="lm-bar-list">
      <div class="lm-bl"><span>FanDuel (22 bets)</span><b class="lm-pine">+3.2%</b><i style="width:84%"></i></div>
      <div class="lm-bl"><span>DraftKings (19 bets)</span><b class="lm-pine">+2.9%</b><i style="width:76%"></i></div>
      <div class="lm-bl"><span>BetMGM (13 bets)</span><b class="lm-pine">+2.4%</b><i style="width:63%"></i></div>
      <div class="lm-bl"><span>Caesars (10 bets)</span><b class="lm-pine">+1.8%</b><i style="width:48%"></i></div>
    </div>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'ledger', '21s ago', 64)}
        <main class="lm-main lm-col">
          <div class="lm-head">
            <div><h1>CLV ledger</h1><p class="lm-sub">Auto-audited vs Pinnacle closing no-vig line</p></div>
            <span class="lm-chip-light">30 days</span>
          </div>
          <div class="lm-kpi-3">
            <div class="hi"><small>Avg CLV</small><b>+2.84%</b></div>
            <div><small>Beat close</small><b>70.3%</b></div>
            <div><small>Expected $</small><b>+$142.60</b></div>
          </div>
          <section class="lm-card lm-pad-sm">${clvSvg}</section>
          <section class="lm-card lm-pad-sm">
            <div class="lm-row-sb"><b class="lm-lbl">Recent closing audits</b><span class="lm-muted">Taken → Close</span></div>
            <div class="lm-clv-list">${rows.map(rowHtml).join('')}</div>
          </section>
          <section class="lm-card lm-pad-sm lm-grow">
            <div class="lm-row-sb"><b class="lm-lbl">Avg CLV by sportsbook</b><span class="lm-muted">64 audited</span></div>
            <div class="lm-book-pills">
              <span><b>FD</b> +3.2%</span><span><b>DK</b> +2.9%</span><span><b>MGM</b> +2.4%</span><span><b>CZR</b> +1.8%</span>
            </div>
          </section>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'ledger', '21s ago', 64)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Closing line value (CLV) ledger</h1><p class="lm-sub">Captures Pinnacle’s closing no-vig price at tipoff for every logged ticket—proving edge independent of short-term luck</p></div>
          <div class="lm-seg"><span class="on">30 days (64)</span><span>90 days</span><span>All time</span></div>
        </div>
        <div class="lm-grid-w lm-g-62">
          <div class="lm-col lm-gap-12">
            <div class="lm-kpi-4">
              <div class="hi"><small>Average CLV</small><b>+2.84%</b><em>Top decile</em></div>
              <div><small>Beat sharp close</small><b>70.3%</b><em>45 of 64 bets</em></div>
              <div><small>Modeled CLV edge</small><b class="lm-pine">+$142.60</b><em>±$48 1σ band</em></div>
              <div><small>Settled cash</small><b>+$118.40</b><em>Within variance</em></div>
            </div>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>Expected CLV growth vs actual settled cash</h2><span class="lm-muted">Shaded ±1σ variance envelope</span></div>
              ${clvSvg}
              <div class="lm-foot-note"><b>Sample comparison</b> &nbsp; 45 of 64 tickets beat the close. Settled cash finished $24.20 below the modeled result.</div>
            </section>
          </div>
          <aside class="lm-col lm-gap-12">
            <section class="lm-card lm-pad">
              <div class="lm-row-sb"><h2>Recent closing audits</h2><span class="lm-muted">Entry → Pin close</span></div>
              <div class="lm-clv-list">${rows.map(rowHtml).join('')}</div>
            </section>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>Beat-close rate by book</h2><span class="lm-muted">30-day avg CLV</span></div>
              ${bookBars}
            </section>
          </aside>
        </div>
      </main>
    </div>`;
  }

  // 5. Book balances
  function render5(wide) {
    const flowSvg = `<svg viewBox="0 0 360 138" class="lm-svg lm-svg-flow" aria-label="Cross-book liquidity rebalance flow">
      <rect width="360" height="138" rx="10" fill="#faf7ee"/>
      <text x="14" y="18" font-size="9.5" font-weight="740" fill="#56635e" letter-spacing=".3">OVERWEIGHT BOOKS</text>
      <text x="346" y="18" text-anchor="end" font-size="9.5" font-weight="740" fill="#006d50" letter-spacing=".3">REFILL TARGETS</text>
      <path d="M126 49 C182 49, 178 46, 234 46" fill="none" stroke="#006d50" stroke-width="16" stroke-opacity=".22"/>
      <path d="M126 49 C182 49, 178 46, 234 46" fill="none" stroke="#006d50" stroke-width="2.2" stroke-dasharray="5 4"/>
      <path d="M126 65 C184 65, 178 102, 234 102" fill="none" stroke="#2f7a62" stroke-width="8" stroke-opacity=".18"/>
      <rect x="14" y="28" width="112" height="45" rx="8" fill="#fffefb" stroke="#d9a066" stroke-width="1.4"/>
      <text x="24" y="46" font-size="11.5" font-weight="740" fill="#182321">DraftKings</text>
      <text x="24" y="63" font-size="12.5" font-weight="800" fill="#905216">$1,140</text>
      <text x="116" y="63" text-anchor="end" font-size="9.5" font-weight="680" fill="#905216">+$540</text>
      <rect x="14" y="83" width="112" height="42" rx="8" fill="#fffefb" stroke="#d8d4c8"/>
      <text x="24" y="101" font-size="11" font-weight="700" fill="#182321">BetMGM</text>
      <text x="24" y="116" font-size="11.5" font-weight="750" fill="#56635e">$680 · OK</text>
      <rect x="234" y="28" width="112" height="45" rx="8" fill="#edf8f2" stroke="#006d50" stroke-width="1.4"/>
      <text x="244" y="46" font-size="11.5" font-weight="740" fill="#055940">FanDuel</text>
      <text x="244" y="63" font-size="12.5" font-weight="800" fill="#006d50">$210</text>
      <text x="336" y="63" text-anchor="end" font-size="9.5" font-weight="720" fill="#006d50">Low</text>
      <rect x="234" y="83" width="112" height="42" rx="8" fill="#fffefb" stroke="#d8d4c8"/>
      <text x="244" y="101" font-size="11" font-weight="700" fill="#182321">Caesars</text>
      <text x="244" y="116" font-size="11.5" font-weight="750" fill="#56635e">$370 · Low</text>
      <rect x="147" y="36" width="66" height="20" rx="10" fill="#181d1d"/>
      <text x="180" y="49" text-anchor="middle" font-size="9.5" font-weight="720" fill="#fff8ef">$199 shift</text>
    </svg>`;

    const balBars = `<div class="lm-bal-bars">
      <div class="lm-bb"><span><b>DraftKings</b><em>47.5%</em></span><div class="lm-track"><i class="warn" style="width:95%"></i><b class="lm-tgt"></b></div><strong>$1,140</strong></div>
      <div class="lm-bb"><span><b>BetMGM</b><em>28.3%</em></span><div class="lm-track"><i style="width:57%"></i><b class="lm-tgt"></b></div><strong>$680</strong></div>
      <div class="lm-bb"><span><b>Caesars</b><em>15.4%</em></span><div class="lm-track"><i style="width:31%"></i><b class="lm-tgt"></b></div><strong>$370</strong></div>
      <div class="lm-bb"><span><b>FanDuel</b><em>8.8%</em></span><div class="lm-track"><i class="low" style="width:18%"></i><b class="lm-tgt"></b></div><strong>$210</strong></div>
    </div>`;

    const arb1 = `<article class="lm-arb-card best">
      <div class="lm-row-sb">
        <span class="lm-tag-mint">If FD wins</span>
        <b class="lm-pine">+$0.92 min (+0.2%)</b>
      </div>
      <div class="lm-arb-title">Cedar City Rams +6.5 / Ironwood Lynx -6.5</div>
      <div class="lm-arb-legs">
        <div class="lm-leg refill"><small>Refill · FanDuel</small><b>Rams +6.5 (+102)</b><span>$196 → Pays $395.92</span></div>
        <div class="lm-leg drain"><small>Drain · DraftKings</small><b>Lynx -6.5 (-101)</b><span>$199 → Pays $396.03</span></div>
      </div>
    </article>`;

    const arb2 = `<article class="lm-arb-card">
      <div class="lm-row-sb">
        <span class="lm-chip-light">If Caesars wins</span>
        <b class="lm-pine">+$2.34 min (+0.7%)</b>
      </div>
      <div class="lm-arb-title">Driftwood Pelicans O 8.5 / U 8.5</div>
      <div class="lm-arb-legs">
        <div class="lm-leg refill"><small>Refill · Caesars</small><b>Over 8.5 (+108)</b><span>$160.75 → $334.36</span></div>
        <div class="lm-leg drain"><small>Drain · DraftKings</small><b>Under 8.5 (-105)</b><span>$171.25 → $334.34</span></div>
      </div>
    </article>`;

    const arb3 = `<article class="lm-arb-card">
      <div class="lm-row-sb">
        <span class="lm-chip-light">If FD wins</span>
        <b class="lm-pine">+$2.40 min (+0.8%)</b>
      </div>
      <div class="lm-arb-title">Bayside Gulls ML / Frostline Bears ML</div>
      <div class="lm-arb-legs">
        <div class="lm-leg refill"><small>Refill · FanDuel</small><b>Gulls ML (+124)</b><span>$135 → Pays $302.40</span></div>
        <div class="lm-leg drain"><small>Drain · BetMGM</small><b>Bears ML (-120)</b><span>$165 → Pays $302.50</span></div>
      </div>
    </article>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'shield', '16s ago', 12)}
        <main class="lm-main lm-col">
          <div class="lm-head">
            <div><h1>Book balances</h1><p class="lm-sub">Model each result across four books</p></div>
            <span class="lm-chip-dark">$2,400</span>
          </div>
          <section class="lm-card lm-pad-sm">
            ${flowSvg}
            ${balBars}
          </section>
          <div class="lm-stack lm-grow">${arb1}${arb2}</div>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'shield', '16s ago', 12)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Book balances</h1><p class="lm-sub">A paired ticket can move funds in either direction. Preview one possible outcome across four books.</p></div>
          <span class="lm-chip-dark">Total Roll: $2,400 · Target 25% / book</span>
        </div>
        <div class="lm-grid-w lm-g-48">
          <section class="lm-card lm-pad lm-col lm-gap-12">
            <div class="lm-row-sb"><h2>Live liquidity distribution</h2><span class="lm-tag-warn">DK overweight</span></div>
            ${flowSvg}
            ${balBars}
            <div class="lm-foot-note">Vertical tick marks ideal <b>$600 (25%)</b> balance per book. Balances shown are a simulated outcome.</div>
          </section>
          <div class="lm-col lm-gap-10">
            <div class="lm-row-sb"><h2>Sample positions</h2><span class="lm-muted">Ranked by shift + profit</span></div>
            ${arb1}
            ${arb2}
            ${arb3}
          </div>
        </div>
      </main>
    </div>`;
  }

  // 6. Market consensus (PICK)
  function render6(wide) {
    const rulerSvg = `<svg viewBox="0 0 430 162" class="lm-svg lm-svg-ruler" aria-label="Market consensus probability ruler">
      <rect width="430" height="162" rx="10" fill="#faf7ee"/>
      <!-- Soft book market cluster -->
      <rect x="164" y="68" width="106" height="32" rx="8" fill="#e5e2d6" stroke="#c8c4b6"/>
      <text x="217" y="114" text-anchor="middle" font-size="10" font-weight="680" fill="#56635e">Market pack (-114..-110)</text>
      <!-- Illustrative ruler line -->
      <line x1="22" y1="84" x2="408" y2="84" stroke="#182321" stroke-width="2.2"/>
      <g stroke="#788580" stroke-width="1.2">
        <line x1="36" y1="79" x2="36" y2="89"/><line x1="106" y1="79" x2="106" y2="89"/>
        <line x1="176" y1="79" x2="176" y2="89"/><line x1="246" y1="79" x2="246" y2="89"/>
        <line x1="316" y1="79" x2="316" y2="89"/><line x1="386" y1="79" x2="386" y2="89"/>
      </g>
      <g font-size="10" fill="#56635e" text-anchor="middle" font-weight="560">
        <text x="36" y="102">-124</text><text x="106" y="102">-118</text>
        <text x="176" y="102">-114</text><text x="246" y="102">-110</text>
        <text x="316" y="102">-105</text><text x="386" y="102">-100</text>
      </g>
      <!-- Sharp pins -->
      <line x1="106" y1="32" x2="106" y2="84" stroke="#181d1d" stroke-width="2"/>
      <rect x="64" y="13" width="84" height="21" rx="5" fill="#181d1d"/>
      <text x="106" y="27" text-anchor="middle" font-size="10" font-weight="740" fill="#fff8ef">Pinnacle -118</text>
      <line x1="138" y1="50" x2="138" y2="84" stroke="#f44e2c" stroke-width="2"/>
      <rect x="104" y="38" width="70" height="20" rx="5" fill="#f44e2c"/>
      <text x="139" y="51.5" text-anchor="middle" font-size="10" font-weight="740" fill="#fff8ef">Circa -116</text>
      <!-- Fair no-vig plumb line -->
      <line x1="210" y1="18" x2="210" y2="140" stroke="#006d50" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="160" y="130" width="102" height="21" rx="10" fill="#def3e8" stroke="#9fd6bc"/>
      <text x="211" y="144" text-anchor="middle" font-size="10" font-weight="760" fill="#055940">Fair -112 (52.8%)</text>
      <!-- Soft book cluster dots -->
      <circle cx="178" cy="84" r="4.5" fill="#56635e" stroke="#fffefb" stroke-width="1.5"/>
      <circle cx="212" cy="84" r="4.5" fill="#56635e" stroke="#fffefb" stroke-width="1.5"/>
      <circle cx="246" cy="84" r="4.5" fill="#56635e" stroke="#fffefb" stroke-width="1.5"/>
      <circle cx="258" cy="84" r="4.5" fill="#56635e" stroke="#fffefb" stroke-width="1.5"/>
      <!-- Outlier caliper & pin -->
      <path d="M210 60 L210 52 L360 52 L360 60" fill="none" stroke="#006d50" stroke-width="2"/>
      <rect x="234" y="39" width="108" height="21" rx="10" fill="#006d50"/>
      <text x="288" y="53" text-anchor="middle" font-size="10" font-weight="780" fill="#fffefb">+4.6% OUTLIER</text>
      <circle cx="360" cy="84" r="7" fill="#006d50" stroke="#fffefb" stroke-width="2.4"/>
      <line x1="360" y1="91" x2="360" y2="128" stroke="#006d50" stroke-width="2"/>
      <rect x="314" y="128" width="92" height="23" rx="6" fill="#006d50"/>
      <text x="360" y="143" text-anchor="middle" font-size="10.5" font-weight="780" fill="#fff8ef">FanDuel -102</text>
    </svg>`;

    const quoteTape = `<div class="lm-tape">
      <div class="sharp"><small>Pinnacle</small><b>-118</b></div>
      <div class="sharp"><small>Circa</small><b>-116</b></div>
      <div><small>Caesars</small><b>-114</b></div>
      <div><small>BetMGM</small><b>-112</b></div>
      <div><small>DraftKings</small><b>-110</b></div>
      <div class="best"><small>FanDuel</small><b>-102</b></div>
    </div>`;

    const miniXray = (name, ev, status, cls, dots) => `<div class="lm-mx">
      <div class="lm-row-sb"><b>${name}</b><span class="lm-mx-st ${cls}">${status}</span></div>
      <div class="lm-mx-bar">
        <svg viewBox="0 0 210 18" class="lm-mx-svg" aria-hidden="true">
          <line x1="8" y1="9" x2="202" y2="9" stroke="#d5d1c4" stroke-width="2"/>
          ${dots}
        </svg>
        <strong class="${cls === 'warn' ? 'lm-warn-tx' : 'lm-pine'}">${ev}</strong>
      </div>
    </div>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'board', '11s ago', 12)}
        <main class="lm-main lm-col">
          <div class="lm-hero-strip">
            <div class="lm-hcap" style="background:${SPORT_BG.bball}"><span>#1</span>${sportArt('bball')}</div>
            <div class="lm-hinfo">
              <div class="lm-meta"><b>NBA</b> · Tonight 7:30 PM · <span class="lm-tag-mint">Clean Outlier</span></div>
              <h1>Northport Owls -3.5</h1>
              <div class="lm-sub">Point spread · FanDuel <b>-102</b> · <b class="lm-pine">+4.6% EV</b></div>
            </div>
          </div>
          <section class="lm-card lm-pad-sm">
            <div class="lm-row-sb"><b class="lm-lbl">Consensus X-Ray · 6 books</b><span class="lm-tag-mint">6 quotes</span></div>
            ${rulerSvg}
            ${quoteTape}
          </section>
          <div class="lm-kpi-3">
            <div class="hi"><small>Sharp gap</small><b>2¢ tight</b></div>
            <div><small>Pack agrees</small><b>4 books</b></div>
            <div><small>Feed age</small><b>11s fresh</b></div>
          </div>
          <section class="lm-card lm-pad-sm lm-grow">
            <div class="lm-row-sb"><b class="lm-lbl">Nearby board X-Rays</b><span class="lm-muted">Outlier vs trap</span></div>
            ${miniXray('Silver Lake Wolves ML · FD +138', '+4.2%', 'Clean outlier', 'ok', '<rect x="50" y="5" width="44" height="8" rx="4" fill="#d9d6ca"/><circle cx="38" cy="9" r="3.5" fill="#181d1d"/><circle cx="46" cy="9" r="3.5" fill="#f44e2c"/><circle cx="172" cy="9" r="4.5" fill="#006d50"/>')}
            ${miniXray('Prairie Falcons O 44.5 · MGM -102', '+4.9%', 'Split sharps!', 'warn', '<rect x="86" y="5" width="60" height="8" rx="4" fill="#faead8"/><circle cx="36" cy="9" r="3.5" fill="#181d1d"/><circle cx="136" cy="9" r="3.5" fill="#f44e2c"/><circle cx="164" cy="9" r="4.5" fill="#905216"/>')}
            ${miniXray('Clearwater Jays O 8.5 · MGM +106', '+3.8%', 'Clean outlier', 'ok', '<rect x="64" y="5" width="48" height="8" rx="4" fill="#d9d6ca"/><circle cx="44" cy="9" r="3.5" fill="#181d1d"/><circle cx="56" cy="9" r="3.5" fill="#f44e2c"/><circle cx="166" cy="9" r="4.5" fill="#006d50"/>')}
          </section>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'board', '11s ago', 12)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Market consensus X-Ray</h1><p class="lm-sub">Plots every book on a calibrated probability ruler to separate genuine single-book outliers from split-sharp traps</p></div>
          <span class="lm-tag-mint">Confidence 6 quotes · Clean Outlier</span>
        </div>
        <div class="lm-grid-w lm-g-64">
          <div class="lm-col lm-gap-12">
            <div class="lm-hero-strip">
              <div class="lm-hcap" style="background:${SPORT_BG.bball}"><span>#1</span>${sportArt('bball')}</div>
              <div class="lm-hinfo">
                <div class="lm-meta"><b>NBA</b> · Tonight 7:30 PM · Northport Owls at Redriver Pines</div>
                <div class="lm-hero-row">
                  <h2>Northport Owls -3.5</h2>
                  <div class="lm-hero-nums"><b class="lm-pine">+4.6% EV</b><span>FanDuel -102</span></div>
                </div>
              </div>
            </div>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>All-book probability &amp; odds ruler</h2><span class="lm-muted">Pinnacle, Circa &amp; 4 IA books</span></div>
              ${rulerSvg}
              ${quoteTape}
              <div class="lm-kpi-3">
                <div class="hi"><small>Sharp agreement</small><b>Pin -118 / Circa -116</b><em>0.4% spread</em></div>
                <div><small>Soft-book cluster</small><b>DK, MGM, CZR, ESPN</b><em>All -110 to -114</em></div>
                <div><small>Outlier distance</small><b class="lm-pine">+10¢ past pack</b><em>Verified 11s ago</em></div>
              </div>
            </section>
          </div>
          <aside class="lm-col lm-gap-12">
            <section class="lm-card lm-pad">
              <div class="lm-row-sb"><h2>Why this ticket passes X-Ray</h2><span class="lm-tag-mint">Green light</span></div>
              <div class="lm-kv-list">
                <div><span>1. Sharp consensus</span><b class="lm-pine">Tight (2¢ gap)</b></div>
                <div><span>2. Outlier isolation</span><b class="lm-pine">FanDuel lone -102</b></div>
                <div><span>3. Opposite-side hold</span><b>4.1% normal market</b></div>
                <div><span>4. Stale quote risk</span><b>Low (both &lt;20s)</b></div>
              </div>
            </section>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>Board X-Ray scanner</h2><span class="lm-muted">Spot traps fast</span></div>
              ${miniXray('Silver Lake Wolves ML · FD +138', '+4.2%', 'Clean outlier', 'ok', '<rect x="52" y="5" width="44" height="8" rx="4" fill="#d9d6ca"/><circle cx="38" cy="9" r="3.5" fill="#181d1d"/><circle cx="48" cy="9" r="3.5" fill="#f44e2c"/><circle cx="174" cy="9" r="4.5" fill="#006d50"/>')}
              ${miniXray('Prairie Falcons O 44.5 · MGM -102', '+4.9%', 'Split sharps', 'warn', '<rect x="86" y="5" width="60" height="8" rx="4" fill="#faead8"/><circle cx="34" cy="9" r="3.5" fill="#181d1d"/><circle cx="136" cy="9" r="3.5" fill="#f44e2c"/><circle cx="166" cy="9" r="4.5" fill="#905216"/>')}
              ${miniXray('Clearwater Jays O 8.5 · MGM +106', '+3.8%', 'Clean outlier', 'ok', '<rect x="64" y="5" width="48" height="8" rx="4" fill="#d9d6ca"/><circle cx="44" cy="9" r="3.5" fill="#181d1d"/><circle cx="56" cy="9" r="3.5" fill="#f44e2c"/><circle cx="166" cy="9" r="4.5" fill="#006d50"/>')}
              <div class="lm-foot-note">Red vs Ink pins apart on Falcons O 44.5 warn that Pinnacle and Circa disagree by 18¢.</div>
            </section>
          </aside>
        </div>
      </main>
    </div>`;
  }

  // 7. Game exposure
  function render7(wide) {
    const clusterSvg = `<svg viewBox="0 0 360 162" class="lm-svg lm-svg-cluster" aria-label="Game correlation cluster">
      <rect width="360" height="162" rx="10" fill="#faf7ee"/>
      <line x1="114" y1="81" x2="198" y2="34" stroke="#182321" stroke-width="2"/>
      <line x1="114" y1="81" x2="198" y2="81" stroke="#182321" stroke-width="2"/>
      <line x1="114" y1="81" x2="198" y2="128" stroke="#f44e2c" stroke-width="2.4" stroke-dasharray="5 3"/>
      <path d="M294 44 C320 62, 320 100, 294 118" fill="none" stroke="#c78031" stroke-width="1.8" stroke-dasharray="3 3"/>
      <rect x="292" y="72" width="58" height="18" rx="9" fill="#fff5df" stroke="#e4c38e"/>
      <text x="321" y="84" text-anchor="middle" font-size="9" font-weight="760" fill="#905216">r = +0.68</text>
      <circle cx="70" cy="81" r="44" fill="#f7bc73" stroke="#182321" stroke-width="2"/>
      <text x="70" y="75" text-anchor="middle" font-size="11" font-weight="820" fill="#182321">OWLS vs</text>
      <text x="70" y="89" text-anchor="middle" font-size="11" font-weight="820" fill="#182321">RAMS</text>
      <text x="70" y="103" text-anchor="middle" font-size="9.5" font-weight="720" fill="#7a4412">7.7% roll</text>
      <rect x="184" y="16" width="114" height="34" rx="7" fill="#fffefb" stroke="#d6d3c7"/>
      <text x="194" y="30" font-size="10" font-weight="740" fill="#182321">Owls -3.5</text>
      <text x="194" y="43" font-size="9.5" fill="#56635e">Logged · $65</text>
      <rect x="184" y="64" width="114" height="34" rx="7" fill="#fffefb" stroke="#d6d3c7"/>
      <text x="194" y="78" font-size="10" font-weight="740" fill="#182321">Owls TT O 112.5</text>
      <text x="194" y="91" font-size="9.5" fill="#56635e">Logged · $55</text>
      <rect x="184" y="112" width="114" height="36" rx="7" fill="#fff5df" stroke="#f44e2c" stroke-width="1.6"/>
      <text x="194" y="127" font-size="10" font-weight="760" fill="#905216">Holloway O 24.5</text>
      <text x="194" y="140" font-size="9.5" font-weight="680" fill="#b83b21">Candidate · $65</text>
    </svg>`;

    const gaugeSvg = `<svg viewBox="0 0 156 90" class="lm-gauge" aria-label="Single-game exposure gauge">
      <path d="M18 76 A60 60 0 0 1 138 76" fill="none" stroke="#e4e0d5" stroke-width="11" stroke-linecap="round"/>
      <path d="M18 76 A60 60 0 0 1 88 17" fill="none" stroke="#006d50" stroke-width="11" stroke-linecap="round"/>
      <path d="M88 17 A60 60 0 0 1 124 42" fill="none" stroke="#f44e2c" stroke-width="11" stroke-linecap="round"/>
      <line x1="88" y1="9" x2="88" y2="26" stroke="#182321" stroke-width="2"/>
      <text x="78" y="62" text-anchor="middle" font-size="18" font-weight="800" fill="#905216">7.7%</text>
      <text x="78" y="77" text-anchor="middle" font-size="9.5" font-weight="620" fill="#56635e">vs 5.0% game cap</text>
    </svg>`;

    const actions = `<div class="lm-act-grid">
      <div class="lm-act-box hi">
        <span class="lm-tag-mint">Option A · Trim</span>
        <b>Cut Holloway $65 → $20</b>
        <small>Keeps Owls cluster at 5.8% variance</small>
      </div>
      <div class="lm-act-box">
        <span class="lm-chip-light">Option B · Diversify</span>
        <b>Swap to Wolves U 6.0 (+3.9%)</b>
        <small>0% overlap · Independent NHL game</small>
      </div>
    </div>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'shield', '15s ago', 12)}
        <main class="lm-main lm-col">
          <div class="lm-head">
            <div><h1>Exposure shield</h1><p class="lm-sub">Detects stacked same-game risk across logged tickets</p></div>
            <span class="lm-pill-warn">Cap exceeded</span>
          </div>
          <div class="lm-alert"><b>Correlated cluster:</b> Adding Holloway O 24.5 puts <b>$185 (7.7%)</b> on Northport Owls offense tonight.</div>
          <section class="lm-card lm-pad-sm">${clusterSvg}</section>
          ${actions}
          <section class="lm-card lm-pad-sm lm-grow">
            <div class="lm-row-sb"><b class="lm-lbl">Tonight’s game exposure</b><span class="lm-muted">$265 open · 5 legs</span></div>
            <div class="lm-bar-list">
              <div class="lm-bl"><span>Owls at Rams (3 correlated legs)</span><b class="lm-warn-tx">$185 · 7.7%</b><i class="warn" style="width:92%"></i></div>
              <div class="lm-bl"><span>Wolves at Hawks (1 leg)</span><b>$45 · 1.9%</b><i style="width:24%"></i></div>
              <div class="lm-bl"><span>Jays vs Oaks (1 leg)</span><b>$35 · 1.4%</b><i style="width:18%"></i></div>
            </div>
            <div class="lm-foot-note">Worst-case single-game downside: <b class="lm-red">-$185</b> if Owls stall.</div>
          </section>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'shield', '15s ago', 12)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Correlation &amp; exposure shield</h1><p class="lm-sub">Audits open logged tickets by matchup and outcome cluster before you double-expose a single team or injury</p></div>
          <span class="lm-pill-warn">1 Game Over 5.0% Cap</span>
        </div>
        <div class="lm-alert"><b>Same-game risk alert:</b> You already logged <b>Owls -3.5 ($65)</b> and <b>Owls Team Total O 112.5 ($55)</b>. Adding <b>M. Holloway O 24.5 Pts ($65)</b> stacks <b>$185 (7.7% of bankroll)</b> on one high-scoring Owls script.</div>
        <div class="lm-grid-w lm-g-56">
          <section class="lm-card lm-pad lm-col lm-gap-10">
            <div class="lm-row-sb"><h2>Matchup correlation graph</h2><span class="lm-muted">Owls at Rams · NBA</span></div>
            ${clusterSvg}
            ${actions}
          </section>
          <aside class="lm-col lm-gap-12">
            <section class="lm-card lm-pad">
              <div class="lm-row-sb"><h2>Cluster risk meter</h2><span class="lm-muted">Effective variance</span></div>
              <div class="lm-row-c">
                ${gaugeSvg}
                <div class="lm-kv-mini">
                  <div><span>Raw game stake</span><b>$185 (7.7%)</b></div>
                  <div><span>Single-game cap</span><b>$120 (5.0%)</b></div>
                  <div><span>Worst-case script</span><b class="lm-red">-$185 (Owls cold)</b></div>
                </div>
              </div>
            </section>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>Full slate exposure map</h2><span class="lm-muted">5 open tickets · $265</span></div>
              <div class="lm-bar-list">
                <div class="lm-bl"><span>Owls at Rams (3 correlated)</span><b class="lm-warn-tx">$185 · 7.7%</b><i class="warn" style="width:94%"></i></div>
                <div class="lm-bl"><span>Wolves at Hawks (1 leg)</span><b>$45 · 1.9%</b><i style="width:24%"></i></div>
                <div class="lm-bl"><span>Jays vs Oaks (1 leg)</span><b>$35 · 1.4%</b><i style="width:18%"></i></div>
                <div class="lm-bl"><span>Remaining slate headroom</span><b class="lm-pine">$135 left</b><i style="width:45%"></i></div>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>`;
  }

  // 8. Snapshot audit
  function render8(wide) {
    const radarSvg = `<svg viewBox="0 0 280 184" class="lm-svg lm-svg-radar" aria-label="Coverage by field">
      <rect width="280" height="184" rx="10" fill="#faf7ee"/>
      <g fill="none" stroke="#dfdace" stroke-width="1">
        <polygon points="140,28 206,92 140,156 74,92"/>
        <polygon points="140,50 184,92 140,134 96,92"/>
        <polygon points="140,71 162,92 140,113 118,92"/>
        <line x1="140" y1="28" x2="140" y2="156"/><line x1="74" y1="92" x2="206" y2="92"/>
      </g>
      <polygon points="140,40 192,92 140,144 88,92" fill="#006d50" fill-opacity=".11" stroke="#006d50" stroke-width="1.6" stroke-dasharray="4 3"/>
      <polygon points="140,75 166,92 140,115 112,92" fill="#f44e2c" fill-opacity=".22" stroke="#f44e2c" stroke-width="2.2"/>
      <circle cx="140" cy="75" r="3.5" fill="#f44e2c"/><circle cx="166" cy="92" r="3.5" fill="#f44e2c"/>
      <circle cx="140" cy="115" r="3.5" fill="#f44e2c"/><circle cx="112" cy="92" r="3.5" fill="#f44e2c"/>
      <text x="140" y="18" text-anchor="middle" font-size="10" font-weight="740" fill="#182321">Close price · 27%</text>
      <text x="213" y="95" font-size="10" font-weight="740" fill="#182321">Result</text>
      <text x="140" y="174" text-anchor="middle" font-size="10" font-weight="740" fill="#182321">Time · 36%</text>
      <text x="67" y="95" text-anchor="end" font-size="10" font-weight="740" fill="#182321">Price</text>
    </svg>`;

    const books = [
      { name:'BetMGM', score:'11', tag:'Gaps', cls:'hot', note:'11 records to check', sel:true },
      { name:'DraftKings', score:'2', tag:'Gaps', cls:'warm', note:'2 of 17 need review' },
      { name:'FanDuel', score:'18', tag:'Full', cls:'cool', note:'All fields recorded' },
      { name:'Caesars', score:'14', tag:'Full', cls:'cool', note:'All fields recorded' }
    ];
    const passCard = (b) => `<div class="lm-pass ${b.cls}${b.sel ? ' sel' : ''}">
      <div class="lm-row-sb"><b>${b.name}</b><span class="lm-heat ${b.cls}">${b.tag} · ${b.score}</span></div>
      <small>${b.note}</small>
    </div>`;

    const rx = `<div class="lm-rx-list">
      <div class="lm-rx"><span>01</span><div><b>8 closing prices unavailable</b><small>Only 3 of 11 have a quote from the closing scan.</small></div></div>
      <div class="lm-rx"><span>02</span><div><b>7 records lack a start time</b><small>Check imported dates before sorting by kickoff.</small></div></div>
      <div class="lm-rx"><span>03</span><div><b>7 results still unknown</b><small>Keep these out of the settled total.</small></div></div>
    </div>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'shield', '24s ago', 60)}
        <main class="lm-main lm-col">
          <div class="lm-head">
            <div><h1>Snapshot audit</h1><p class="lm-sub">Check gaps in your last 60 records</p></div>
            <span class="lm-heat hot">13 incomplete</span>
          </div>
          <div class="lm-pass-grid">${books.map(passCard).join('')}</div>
          <section class="lm-card lm-pad-sm">
            <div class="lm-row-sb"><b class="lm-lbl">BetMGM · field coverage</b><span class="lm-muted">Goal 80%</span></div>
            ${radarSvg}
          </section>
          <section class="lm-card lm-pad-sm lm-grow">
            <b class="lm-lbl">Missing fields</b>
            ${rx}
          </section>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'shield', '24s ago', 60)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Snapshot audit</h1><p class="lm-sub">Find incomplete records before comparing settled cash with expected value.</p></div>
          <span class="lm-chip-light">60 snapshots · 13 incomplete</span>
        </div>
        <div class="lm-pass-row">${books.map(passCard).join('')}</div>
        <div class="lm-grid-w lm-g-48">
          <section class="lm-card lm-pad lm-col lm-gap-10">
            <div class="lm-row-sb"><h2>BetMGM · field coverage</h2><span class="lm-heat hot">11 tickets</span></div>
            ${radarSvg}
            <div class="lm-legend-strip">
              <span><i class="lm-sw pine"></i>80% goal</span>
              <span><i class="lm-sw verm"></i>Recorded fields</span>
            </div>
          </section>
          <section class="lm-card lm-pad lm-col lm-gap-12">
            <div class="lm-row-sb"><h2>Missing fields</h2><span class="lm-tag-mint">11 to review</span></div>
            ${rx}
            <div class="lm-kv-list">
              <div><span>Most recent gap</span><b class="lm-red">Hockey total · no closing quote</b></div>
              <div><span>Audit rule</span><b class="lm-pine">Keep unknown values blank</b></div>
            </div>
            <div class="lm-tip-bar"><b>Filtered report</b> &nbsp; 47 complete records across four books. Incomplete tickets stay in your history.</div>
          </section>
        </div>
      </main>
    </div>`;
  }

  // 9. Outcome map (INCREDIBLE 1)
  function render9(wide) {
    const bridgeSvg = `<svg viewBox="0 0 430 156" class="lm-svg lm-svg-bridge" aria-label="Live middle bridge window">
      <rect width="430" height="156" rx="10" fill="#faf7ee"/>
      <!-- Glowing middle window -->
      <rect x="164" y="38" width="102" height="66" rx="8" fill="#def3e8" stroke="#006d50" stroke-width="1.8"/>
      <path d="M170 104 L186 38 M188 104 L204 38 M206 104 L222 38 M224 104 L240 38 M242 104 L258 38" stroke="#006d50" stroke-opacity=".14" stroke-width="2"/>
      <!-- Banner -->
      <rect x="142" y="11" width="146" height="21" rx="10.5" fill="#006d50"/>
      <text x="215" y="25" text-anchor="middle" font-size="10" font-weight="780" fill="#fff8ef">BOTH WIN · +$190.48</text>
      <!-- Spread axis -->
      <line x1="20" y1="78" x2="410" y2="78" stroke="#182321" stroke-width="2.2"/>
      <g font-size="10" fill="#56635e" text-anchor="middle" font-weight="620">
        <line x1="42" y1="72" x2="42" y2="84" stroke="#8b9691" stroke-width="1.5"/><text x="42" y="97">0</text>
        <line x1="92" y1="72" x2="92" y2="84" stroke="#8b9691" stroke-width="1.5"/><text x="92" y="97">+1</text>
        <line x1="142" y1="72" x2="142" y2="84" stroke="#8b9691" stroke-width="1.5"/><text x="142" y="97">+2</text>
        <line x1="192" y1="70" x2="192" y2="86" stroke="#006d50" stroke-width="2.2"/><text x="192" y="98" fill="#055940" font-weight="820">+3</text>
        <line x1="242" y1="70" x2="242" y2="86" stroke="#006d50" stroke-width="2.2"/><text x="242" y="98" fill="#055940" font-weight="820">+4</text>
        <line x1="292" y1="72" x2="292" y2="84" stroke="#8b9691" stroke-width="1.5"/><text x="292" y="97">+5</text>
        <line x1="342" y1="72" x2="342" y2="84" stroke="#8b9691" stroke-width="1.5"/><text x="342" y="97">+6</text>
        <line x1="392" y1="72" x2="392" y2="84" stroke="#8b9691" stroke-width="1.5"/><text x="392" y="97">+7</text>
      </g>
      <!-- Leg 1 pin -->
      <line x1="164" y1="38" x2="164" y2="114" stroke="#181d1d" stroke-width="2.2"/>
      <circle cx="164" cy="78" r="5.5" fill="#181d1d" stroke="#fffefb" stroke-width="2"/>
      <rect x="18" y="116" width="184" height="29" rx="6" fill="#181d1d"/>
      <text x="110" y="129.5" text-anchor="middle" font-size="9.5" font-weight="740" fill="#fff8ef">LOCKED · Owls -2.5 (DK -105)</text>
      <text x="110" y="140.5" text-anchor="middle" font-size="8.5" fill="#c3ccc7">Wins if Owls win by 3+ →</text>
      <!-- Leg 2 pin -->
      <line x1="266" y1="38" x2="266" y2="114" stroke="#f44e2c" stroke-width="2.2"/>
      <circle cx="266" cy="78" r="5.5" fill="#f44e2c" stroke="#fffefb" stroke-width="2"/>
      <rect x="228" y="116" width="184" height="29" rx="6" fill="#f44e2c"/>
      <text x="320" y="129.5" text-anchor="middle" font-size="9.5" font-weight="740" fill="#fff8ef">LIVE · Rams +4.5 (FD -105)</text>
      <text x="320" y="140.5" text-anchor="middle" font-size="8.5" fill="#ffece6">← Wins if Owls margin ≤ 4</text>
    </svg>`;

    const payoffs = `<div class="lm-pay-3">
      <div><small>Owls by 5+</small><b>-$4.76</b><em>Leg 1 covers</em></div>
      <div class="jackpot"><small>Owls by 3 or 4</small><b>+$190.48</b><em>BOTH WIN (9.6%)</em></div>
      <div><small>Rams or ≤ 2</small><b>-$4.76</b><em>Leg 2 covers</em></div>
    </div>`;

    const legsHtml = `<div class="lm-pair-row">
      <div class="lm-half locked"><small>Locked Leg 1 · Yest 4:10 PM</small><b>Northport Owls -2.5 (-105)</b><span>DraftKings · $100 staked</span></div>
      <div class="lm-half live"><small>Counter Leg 2 · Live 6s ago</small><b>Cedar City Rams +4.5 (-105)</b><span>FanDuel · $100 suggested</span></div>
    </div>`;

    const watchList = `<div class="lm-watch-list">
      <div class="lm-wl on">
        <div><b>Northport Owls -2.5</b><small>Logged Yest 4:10 PM · Live opp Rams +4.5</small></div>
        <span class="lm-tag-mint">2-pt Middle!</span>
      </div>
      <div class="lm-wl">
        <div><b>Quarry Bats ML +145</b><small>Logged 11:20 AM · Live opp Oaks -128</small></div>
        <span class="lm-tag-mint">Free-roll +$8.20</span>
      </div>
      <div class="lm-wl">
        <div><b>Prairie Falcons O 43.5</b><small>Logged Tue · Live opp U 44.5</small></div>
        <span class="lm-chip-light">0.5 pt away</span>
      </div>
    </div>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'ledger', 'Live 6s', 6)}
        <main class="lm-main lm-col">
          <div class="lm-head">
            <div><h1>Outcome map</h1><p class="lm-sub">See how both sides settle at each margin</p></div>
            <span class="lm-tag-mint">+7.0% EV</span>
          </div>
          <section class="lm-card lm-pad-sm">
            <div class="lm-row-sb"><b class="lm-lbl">Owls vs Rams · Margin bridge</b><span class="lm-tag-warn">Steam +2.0 pts</span></div>
            ${bridgeSvg}
            ${payoffs}
          </section>
          ${legsHtml}
          <section class="lm-card lm-pad-sm lm-grow">
            <div class="lm-row-sb"><b class="lm-lbl">Open tickets monitored (6)</b><span class="lm-muted">2 actionable</span></div>
            ${watchList}
          </section>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'ledger', 'Live 6s', 6)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Outcome map</h1><p class="lm-sub">Compare the possible results for both positions across the final score margins.</p></div>
          <span class="lm-tag-mint">1 Middle + 1 Free-Roll Open</span>
        </div>
        <div class="lm-grid-w lm-g-64">
          <section class="lm-card lm-pad lm-col lm-gap-12">
            <div class="lm-row-sb">
              <div><h2>Two-window middle bridge · NBA</h2><p class="lm-sub">Northport Owls at Cedar City Rams · Tipoff 7:30 PM</p></div>
              <span class="lm-tag-mint">Net Middle EV: +$13.98 (+7.0%)</span>
            </div>
            ${bridgeSvg}
            ${payoffs}
            ${legsHtml}
          </section>
          <aside class="lm-col lm-gap-12">
            <section class="lm-card lm-pad">
              <div class="lm-row-sb"><h2>Active position monitor</h2><span class="lm-muted">6 open tickets</span></div>
              ${watchList}
            </section>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>Middle math check</h2><span class="lm-muted">NBA spread model</span></div>
              <div class="lm-kv-list">
                <div><span>Risk if middle misses</span><b>$4.76 (2.4% of legs)</b></div>
                <div><span>Win on 3 or 4 margin</span><b class="lm-pine">+$190.48 (40× risk)</b></div>
                <div><span>Break-even hit rate</span><b>2.44%</b></div>
                <div><span>Historical 3–4 margin</span><b class="lm-pine">9.6% (3.9× breakeven)</b></div>
              </div>
              <div class="lm-foot-note">Verify FanDuel +4.5 before placing externally, then tap Log Counter-Leg.</div>
            </section>
          </aside>
        </div>
      </main>
    </div>`;
  }

  // 10. Replay studio (INCREDIBLE 2)
  function render10(wide) {
    const fanSvg = `<svg viewBox="0 0 430 174" class="lm-svg lm-svg-fan" aria-label="Monte Carlo bankroll replay">
      <rect width="430" height="174" rx="10" fill="#faf7ee"/>
      <g stroke="#e5e1d6" stroke-width="1">
        <line x1="44" y1="20" x2="416" y2="20"/>
        <line x1="44" y1="54" x2="416" y2="54"/>
        <line x1="44" y1="88" x2="416" y2="88"/>
        <line x1="44" y1="120" x2="416" y2="120" stroke="#cbc7ba"/>
      </g>
      <!-- 10th-90th percentile fan -->
      <path d="M44 92 L106 76 L168 58 L230 44 L292 32 L354 22 L414 15 L414 100 L354 98 L292 96 L230 95 L168 97 L106 98 L44 92 Z" fill="#006d50" fill-opacity=".12"/>
      <!-- Median -->
      <path d="M44 92 L106 85 L168 76 L230 68 L292 59 L354 50 L414 42" fill="none" stroke="#006d50" stroke-width="1.6" stroke-dasharray="4 3"/>
      <!-- Actual replay -->
      <path d="M44 92 L82 85 L118 90 L154 101 L190 82 L228 74 L268 68 L308 71 L348 56 L382 50 L414 45" fill="none" stroke="#006d50" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="414" cy="45" r="4.5" fill="#006d50" stroke="#fffefb" stroke-width="2"/>
      <!-- Drawdown mini-strip -->
      <rect x="44" y="128" width="372" height="28" rx="5" fill="#f3efe3"/>
      <path d="M44 132 L82 132 L118 139 L154 151 L190 135 L228 132 L268 132 L308 137 L348 132 L414 132 Z" fill="#f44e2c" fill-opacity=".28"/>
      <path d="M44 132 L82 132 L118 139 L154 151 L190 135 L228 132 L268 132 L308 137 L348 132 L414 132" fill="none" stroke="#f44e2c" stroke-width="1.6"/>
      <text x="38" y="24" text-anchor="end" font-size="10" fill="#56635e">$3.1k</text>
      <text x="38" y="58" text-anchor="end" font-size="10" fill="#56635e">$2.8k</text>
      <text x="38" y="92" text-anchor="end" font-size="10" fill="#56635e">$2.4k</text>
      <text x="38" y="146" text-anchor="end" font-size="9.5" fill="#ae433a">DD</text>
      <rect x="284" y="18" width="124" height="20" rx="5" fill="#181d1d"/>
      <text x="346" y="31.5" text-anchor="middle" font-size="10" font-weight="740" fill="#fff8ef">Replay $2,768 (+$368)</text>
      <text x="154" y="167" text-anchor="middle" font-size="9.5" font-weight="720" fill="#ae433a">Max DD -6.4% (Day 11)</text>
      <text x="414" y="167" text-anchor="end" font-size="9.5" fill="#56635e">Day 30 · 84 stubs</text>
      <text x="44" y="167" font-size="9.5" fill="#56635e">Day 1</text>
    </svg>`;

    const ghosts = [
      { day: 'Day 28', pick: 'Northport Owls +4.5', meta: 'DK -102 · Alive 14m', clv: '+3.6% CLV' },
      { day: 'Day 26', pick: 'Silver Lake Wolves ML', meta: 'FD +138 · Alive 6m', clv: '+2.8% CLV' },
      { day: 'Day 23', pick: 'Clearwater Jays O 8.5', meta: 'MGM +106 · Alive 22m', clv: '+3.1% CLV' },
    ];
    const ghostHtml = (g) => `<div class="lm-ghost">
      <span class="lm-gd">${g.day}</span>
      <div><b>${g.pick}</b><small>${g.meta}</small></div>
      <em class="lm-pine">${g.clv}</em>
    </div>`;

    if (!wide) {
      return `<div class="lm lm-p">${topbar(false, 'lab', 'Archive 30d', 84)}
        <main class="lm-main lm-col">
          <div class="lm-head">
            <div><h1>Edge replay studio</h1><p class="lm-sub">Backtest filter recipes on 14,280 local scans</p></div>
            <span class="lm-btn-sm">Save preset</span>
          </div>
          <div class="lm-recipe">
            <span>EV ≥ 3%</span><span>Gap ≤ 12¢</span><span>≤ 4h tip</span><span>¼ Kelly</span>
          </div>
          <section class="lm-card lm-pad-sm">${fanSvg}</section>
          <div class="lm-kpi-4 compact">
            <div><small>Stubs</small><b>84</b></div>
            <div class="hi"><small>Sim ROI</small><b>+4.1%</b></div>
            <div><small>Avg life</small><b>11m</b></div>
            <div><small>Avg CLV</small><b>+2.9%</b></div>
          </div>
          <section class="lm-card lm-pad-sm">
            <div class="lm-row-sb"><b class="lm-lbl">Replayed ghost stubs</b><span class="lm-muted">Survival &amp; close</span></div>
            <div class="lm-ghost-list">${ghosts.map(ghostHtml).join('')}</div>
          </section>
          <div class="lm-tip-bar"><b>Sensitivity:</b> Tightening sharp gap to ≤ 8¢ lifts ROI to <b>+4.7%</b> (52 stubs).</div>
        </main>
      </div>`;
    }

    return `<div class="lm lm-w">${topbar(true, 'lab', 'Archive 30d', 84)}
      <main class="lm-main lm-col">
        <div class="lm-head">
          <div><h1>Personal edge replay studio</h1><p class="lm-sub">Replays candidate filter recipes against 30 days of archived LineMint scans before you trade them live</p></div>
          <span class="lm-btn-dark">Promote to Saved Filter</span>
        </div>
        <div class="lm-recipe-w">
          <b>Active recipe:</b>
          <span>EV ≥ +3.0%</span><span>Sharp gap ≤ 12¢</span><span>Tipoff ≤ 4h</span><span>¼ Kelly ($2,400)</span><span>NBA · NHL · MLB</span>
          <em class="lm-muted">14,280 snapshots · 42,600 lines scanned</em>
        </div>
        <div class="lm-grid-w lm-g-64">
          <section class="lm-card lm-pad lm-col lm-gap-10">
            <div class="lm-row-sb"><h2>30-day Monte Carlo equity fan &amp; drawdown</h2><span class="lm-tag-mint">Sharpe 2.1 · +$368</span></div>
            ${fanSvg}
            <div class="lm-kpi-4">
              <div><small>Qualifying stubs</small><b>84 bets</b><em>2.8 / day</em></div>
              <div class="hi"><small>Simulated ROI</small><b>+4.1%</b><em>10–90%: +$110..+$720</em></div>
              <div><small>Median survival</small><b>11 min</b><em>78% reachable</em></div>
              <div><small>Simulated CLV</small><b class="lm-pine">+2.9%</b><em>Beat close 71%</em></div>
            </div>
            <div class="lm-foot-note"><b>Execution reality check:</b> Assumes a 3-minute human placement delay; edges surviving &lt;3m are excluded from replay return.</div>
          </section>
          <aside class="lm-col lm-gap-12">
            <section class="lm-card lm-pad">
              <div class="lm-row-sb"><h2>Replayed ghost feed</h2><span class="lm-muted">Actual past scans</span></div>
              <div class="lm-ghost-list">${ghosts.map(ghostHtml).join('')}</div>
            </section>
            <section class="lm-card lm-pad lm-grow">
              <div class="lm-row-sb"><h2>Recipe sensitivity</h2><span class="lm-muted">What moves ROI</span></div>
              <div class="lm-kv-list">
                <div><span>Tighten gap to ≤ 8¢</span><b class="lm-pine">+4.7% ROI (52 bets)</b></div>
                <div><span>Remove 4h tipoff cap</span><b class="lm-warn-tx">+2.6% ROI (139 bets)</b></div>
                <div><span>Switch to ½ Kelly</span><b>+$695 (Max DD -12.6%)</b></div>
              </div>
              <div class="lm-foot-note">100% local replay using retained LineMint scans—zero live bets placed.</div>
            </section>
          </aside>
        </div>
      </main>
    </div>`;
  }

  const renderers = [null, render1, render2, render3, render4, render5, render6, render7, render8, render9, render10];

  const css = `
.lm {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f5f3ec;
  color: #182321;
  font-family: Inter, system-ui, sans-serif;
  font-size: 13px;
  line-height: 1.32;
  font-variant-numeric: tabular-nums;
  overflow: hidden;
}
.lm * { box-sizing: border-box; }
.lm h1, .lm h2, .lm p { margin: 0; }

/* Topbar brand chrome */
.lm-top {
  flex: none;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #181d1d;
  color: #fffefb;
  border-bottom: 1px solid #2b3230;
}
.lm-p .lm-top { height: 46px; padding: 0 12px; gap: 8px; }
.lm-w .lm-top { height: 50px; padding: 0 22px; gap: 14px; }
.lm-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-style: italic;
  font-weight: 830;
  letter-spacing: -0.9px;
  font-size: 18px;
  color: #fffefb;
}
.lm-w .lm-brand { font-size: 20px; }
.lm-mark { width: 26px; height: 26px; border-radius: 7px; flex: none; display: block; }
.lm-w .lm-mark { width: 28px; height: 28px; }
.lm-state {
  font-size: 11.5px;
  font-weight: 600;
  color: #ebe9e1;
  border-left: 1px solid #ffffff2b;
  padding-left: 10px;
}
.lm-state em { font-style: normal; color: #b7beb9; font-weight: 450; }
.lm-nav { display: flex; align-items: center; gap: 4px; margin-left: 10px; }
.lm-tab {
  font-size: 12px;
  font-weight: 560;
  color: #b7c0bc;
  padding: 6px 10px;
  border-radius: 7px;
}
.lm-tab.on { background: #ffffff1d; color: #fffefb; font-weight: 650; }
.lm-sp { flex: 1; }
.lm-live {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #cbd3ce;
  font-weight: 520;
  white-space: nowrap;
}
.lm-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #14a776;
  box-shadow: 0 0 0 3px #14a77633;
  display: inline-block;
}
.lm-placed {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  color: #eef5f2;
  background: #ffffff14;
  padding: 4px 8px;
  border-radius: 7px;
  white-space: nowrap;
}
.lm-placed b {
  background: #ffffff24;
  font-size: 10.5px;
  padding: 1px 5px;
  border-radius: 4px;
}

/* Main workspace */
.lm-main { flex: 1 1 auto; min-height: 0; overflow: hidden; }
.lm-p .lm-main { padding: 10px 12px 11px; gap: 8px; }
.lm-w .lm-main { padding: 14px 22px 16px; gap: 12px; }
.lm-col { display: flex; flex-direction: column; min-height: 0; }
.lm-grow { flex: 1 1 auto; min-height: 0; }
.lm-gap-10 { gap: 10px; }
.lm-gap-12 { gap: 12px; }

/* Grids on wide */
.lm-grid-w { display: grid; gap: 16px; flex: 1 1 auto; min-height: 0; align-items: stretch; }
.lm-g-64 { grid-template-columns: 1.48fr 1fr; }
.lm-g-62 { grid-template-columns: 1.42fr 1fr; }
.lm-g-60 { grid-template-columns: 1.32fr 1fr; }
.lm-g-56 { grid-template-columns: 1.24fr 1fr; }
.lm-g-48 { grid-template-columns: 1fr 1.06fr; }

/* Headers & chips */
.lm-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex: none; }
.lm-p .lm-head h1 { font-size: 17.5px; font-weight: 760; letter-spacing: -0.5px; line-height: 1.15; }
.lm-w .lm-head h1 { font-size: 20.5px; font-weight: 760; letter-spacing: -0.65px; line-height: 1.15; }
.lm-sub { font-size: 11px; color: #56635e; margin-top: 2px; }
.lm-w .lm-sub { font-size: 12.5px; }
.lm-card h2 { font-size: 14px; font-weight: 720; letter-spacing: -0.3px; color: #182321; }
.lm-lbl { font-size: 11.5px; font-weight: 720; color: #182321; letter-spacing: -0.15px; }
.lm-muted { font-size: 11px; color: #56635e; }
.lm-pine { color: #006d50; }
.lm-red { color: #ae433a; }
.lm-warn-tx { color: #905216; }

.lm-row-sb { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.lm-row-c { display: flex; align-items: center; gap: 14px; }

.lm-chip-dark {
  flex: none; background: #181d1d; color: #fffefb;
  font-size: 11px; font-weight: 660; padding: 5px 10px; border-radius: 8px; white-space: nowrap;
}
.lm-chip-light {
  flex: none; background: #fffefb; color: #3d4d48; border: 1px solid #d6d4c9;
  font-size: 11px; font-weight: 620; padding: 4px 9px; border-radius: 7px; white-space: nowrap;
}
.lm-btn-sm {
  flex: none; background: #006d50; color: #fffefb;
  font-size: 11px; font-weight: 680; padding: 5px 10px; border-radius: 8px; white-space: nowrap;
}
.lm-btn-dark {
  flex: none; background: #181d1d; color: #fffefb;
  font-size: 12px; font-weight: 660; padding: 8px 14px; border-radius: 9px; white-space: nowrap;
}
.lm-tag-mint {
  flex: none; display: inline-flex; align-items: center;
  background: #def3e8; border: 1px solid #b5dec9; color: #055940;
  font-size: 10.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; white-space: nowrap;
}
.lm-tag-warn, .lm-pill-warn {
  flex: none; display: inline-flex; align-items: center;
  background: #fff5df; border: 1px solid #e7cca0; color: #905216;
  font-size: 10.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; white-space: nowrap;
}
.lm-seg {
  display: inline-flex; background: #e6e4db; border: 1px solid #d9d6cb;
  border-radius: 9px; padding: 3px; gap: 2px; flex: none;
}
.lm-seg span { font-size: 11.5px; font-weight: 580; color: #4f5e59; padding: 4px 10px; border-radius: 6px; }
.lm-seg span.on { background: #181d1d; color: #fffefb; font-weight: 660; }

/* Card container */
.lm-card {
  background: linear-gradient(180deg, #fffefb 0%, #fcfaf3 100%);
  border: 1px solid #dcdad0;
  border-radius: 13px;
  box-shadow: 0 2px 5px rgba(31, 36, 25, 0.05);
}
.lm-pad { padding: 12px 15px; display: flex; flex-direction: column; gap: 9px; }
.lm-pad-sm { padding: 8px 10px; display: flex; flex-direction: column; gap: 6px; }
.lm-svg { width: 100%; height: auto; display: block; }
.lm-p .lm-svg-kelly { max-height: 98px; }
.lm-p .lm-svg-hist { max-height: 118px; }
.lm-p .lm-svg-yield { max-height: 96px; }
.lm-p .lm-svg-clv { max-height: 132px; }
.lm-w .lm-svg-clv { max-height: 290px; }
.lm-p .lm-svg-flow { max-height: 126px; }
.lm-w .lm-svg-flow { max-height: 225px; }
.lm-p .lm-svg-ruler { max-height: 136px; }
.lm-w .lm-svg-ruler { max-height: 240px; }
.lm-p .lm-svg-cluster { max-height: 152px; }
.lm-w .lm-svg-cluster { max-height: 256px; }
.lm-p .lm-svg-radar { max-height: 162px; }
.lm-w .lm-svg-radar { max-height: 275px; }
.lm-p .lm-svg-bridge { max-height: 128px; }
.lm-w .lm-svg-bridge { max-height: 230px; }
.lm-p .lm-svg-fan { max-height: 142px; }
.lm-w .lm-svg-fan { max-height: 252px; }

/* Printmaker Ticket Stub */
.lm-stack { display: flex; flex-direction: column; gap: 7px; }
.lm-stack-w { display: flex; flex-direction: column; gap: 10px; justify-content: space-between; }
.lm-stub {
  position: relative;
  display: flex;
  align-items: stretch;
  overflow: hidden;
  border: 1px solid #dcdad0;
  border-radius: 12px;
  background: linear-gradient(180deg, #fffefb 0%, #fcfaf3 100%);
  box-shadow: 0 2px 5px rgba(31, 36, 25, 0.05);
}
.lm-stub.is-warn { border-color: #e4c69a; }
.lm-cap {
  position: relative;
  flex: none;
  width: 58px;
  overflow: hidden;
}
.lm-w .lm-cap { width: 76px; }
.lm-cap:after {
  content: '';
  position: absolute; top: 0; right: 0; bottom: 0; width: 4px;
  background: radial-gradient(circle at 100% 50%, #fdfbf5 2.1px, transparent 2.4px) 0 3px / 4px 8px repeat-y;
}
.lm-rank {
  position: absolute; top: 6px; left: 6px; z-index: 2;
  font-weight: 830; font-style: italic; font-size: 11.5px; letter-spacing: -0.4px;
  color: #17211f; text-shadow: 0 1px 0 #ffffff94;
}
.lm-sart { position: absolute; inset: 0; width: 100%; height: 100%; }
.lm-mid {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  padding: 8px 9px 8px 11px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.lm-w .lm-mid { padding: 10px 14px 10px 15px; }
.lm-mid:before {
  content: ''; position: absolute; inset: 4px 3px 4px 5px;
  border: 1px solid #ebe7dc; border-right: 0; border-radius: 6px 0 0 6px;
}
.lm-meta { font-size: 10px; color: #56635e; line-height: 1.2; position: relative; z-index: 1; }
.lm-meta b { color: #182321; font-weight: 740; }
.lm-sel {
  font-size: 14px; font-weight: 760; letter-spacing: -0.45px; color: #151f1d;
  margin-top: 2px; line-height: 1.15; position: relative; z-index: 1;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.lm-w .lm-sel { font-size: 16px; }
.lm-bet { font-size: 11px; color: #32433e; font-weight: 520; margin-top: 2px; position: relative; z-index: 1; }
.lm-match {
  font-size: 10px; color: #5e6b66; margin-top: 4px; padding-top: 4px;
  border-top: 1px solid #efece3; position: relative; z-index: 1;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.lm-tear {
  position: relative;
  flex: none;
  width: 92px;
  padding: 7px 7px 7px 9px;
  border-left: 1.5px dashed #c8cac0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 3px;
}
.lm-w .lm-tear { width: 116px; padding: 9px 10px 9px 12px; gap: 4px; }
.lm-tear:before, .lm-tear:after {
  content: ''; position: absolute; left: -8px; width: 14px; height: 14px;
  border-radius: 50%; background: #f5f3ec; border: 1px solid #dcdad0;
}
.lm-tear:before { top: -8px; }
.lm-tear:after { bottom: -8px; }
.lm-metric small { display: block; font-size: 9px; color: #56635e; font-weight: 560; line-height: 1.1; }
.lm-metric strong { display: block; font-size: 15px; font-weight: 780; letter-spacing: -0.45px; line-height: 1.1; }
.lm-w .lm-metric strong { font-size: 17px; }

/* #1 Kelly stamp & bar */
.lm-kbar {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px;
  background: #fffefb; border: 1px solid #dcdad0; border-radius: 10px; padding: 6px 9px; flex: none;
}
.lm-kbar-w { min-width: 470px; padding: 7px 12px; gap: 12px; }
.lm-kb-item small { display: block; font-size: 9.5px; color: #56635e; font-weight: 560; }
.lm-kb-item b { display: block; font-size: 12.5px; font-weight: 760; letter-spacing: -0.3px; }
.lm-stamp {
  margin-top: 2px;
  background: #def3e8;
  border: 1.4px solid #006d50;
  border-radius: 7px;
  padding: 2px 6px;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  transform: rotate(-1.5deg);
}
.lm-stamp b { font-size: 12.5px; font-weight: 820; color: #055940; line-height: 1.05; }
.lm-stamp small { font-size: 8px; font-weight: 680; color: #165e48; line-height: 1.05; }
.lm-mini-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.lm-mini-3 > div {
  background: #faf7ee; border: 1px solid #e2ded2; border-radius: 8px; padding: 5px 7px; text-align: center;
}
.lm-mini-3 > div.on { background: #edf8f2; border-color: #84c5a8; }
.lm-mini-3 small { display: block; font-size: 9.5px; color: #56635e; }
.lm-mini-3 b { display: block; font-size: 12px; font-weight: 760; margin-top: 1px; color: #182321; }
.lm-mini-3 > div.on b { color: #006d50; }
.lm-mini-3 em { display: block; font-style: normal; font-size: 9.5px; color: #56635e; }

/* #2 Half-life sparklines */
.lm-legend-strip { display: flex; align-items: center; gap: 12px; font-size: 10.5px; color: #56635e; flex: none; }
.lm-sw { display: inline-block; width: 10px; height: 3px; border-radius: 2px; margin-right: 4px; vertical-align: middle; }
.lm-sw.ink { background: #182321; }
.lm-sw.verm { background: #f44e2c; }
.lm-sw.pine { background: #006d50; }
.lm-hl-row { display: flex; align-items: center; gap: 6px; margin-top: 4px; position: relative; z-index: 1; }
.lm-spark { width: 82px; height: 18px; flex: none; }
.lm-w .lm-spark { width: 108px; height: 22px; }
.lm-hl-tag { font-size: 9.5px; font-weight: 720; padding: 2px 6px; border-radius: 5px; white-space: nowrap; }
.lm-hl-tag.fast { background: #fde9e4; color: #b23319; }
.lm-hl-tag.steady { background: #edf8f2; color: #055940; }
.lm-hl-tag.wide { background: #def3e8; color: #006d50; }
.lm-vel-pill { font-size: 9px; font-weight: 720; padding: 2px 6px; border-radius: 999px; white-space: nowrap; }
.lm-vel-pill.fast { background: #fff5df; color: #905216; border: 1px solid #e6c695; }
.lm-vel-pill.wide { background: #def3e8; color: #055940; border: 1px solid #b2dcc6; }
.lm-vel-pill.steady { background: #f1efe6; color: #4f5d58; border: 1px solid #dad7cb; }
.lm-feed-list { display: flex; flex-direction: column; gap: 7px; }
.lm-fi {
  display: flex; align-items: center; gap: 8px; font-size: 11.5px;
  padding-bottom: 6px; border-bottom: 1px solid #efece2;
}
.lm-fi:last-child { border-bottom: 0; padding-bottom: 0; }
.lm-fi .lm-t { font-size: 10px; color: #67746f; width: 48px; flex: none; }
.lm-fi b { flex: 1; font-weight: 650; }
.lm-fi em { font-style: normal; font-weight: 700; font-size: 11px; }

/* #3 Promo wallet vouchers */
.lm-kpi-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; flex: none; }
.lm-kpi-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; flex: none; }
.lm-kpi-3 > div, .lm-kpi-4 > div {
  background: #fffefb; border: 1px solid #dcdad0; border-radius: 10px; padding: 6px 8px;
}
.lm-kpi-3 > div.hi, .lm-kpi-4 > div.hi { background: #edf8f2; border-color: #b7decb; }
.lm-kpi-3 small, .lm-kpi-4 small { display: block; font-size: 9.5px; color: #56635e; font-weight: 560; }
.lm-kpi-3 b, .lm-kpi-4 b { display: block; font-size: 15.5px; font-weight: 780; letter-spacing: -0.45px; margin-top: 1px; }
.lm-kpi-4.compact b { font-size: 13.5px; }
.lm-kpi-3 > div.hi b, .lm-kpi-4 > div.hi b { color: #006d50; }
.lm-kpi-3 em, .lm-kpi-4 em { display: block; font-style: normal; font-size: 9.5px; color: #5c6a65; margin-top: 1px; }

.lm-voucher {
  position: relative;
  background: linear-gradient(180deg, #fffefb 0%, #fcfaf3 100%);
  border: 1px solid #dcdad0;
  border-left: 4px solid #006d50;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(31, 36, 25, 0.05);
}
.lm-voucher.urgent { border-left-color: #f44e2c; border-color: #e6c6b8; border-left-width: 4px; }
.lm-v-top { display: flex; align-items: center; gap: 10px; padding: 8px 11px; }
.lm-ring { width: 36px; height: 36px; flex: none; }
.lm-v-info { flex: 1; min-width: 0; }
.lm-v-eyebrow { font-size: 10px; color: #56635e; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lm-v-eyebrow b { color: #182321; }
.lm-v-title { font-size: 14.5px; font-weight: 760; letter-spacing: -0.4px; margin-top: 1px; }
.lm-v-val { text-align: right; flex: none; }
.lm-v-val small { display: block; font-size: 9px; color: #56635e; }
.lm-v-val b { font-size: 15.5px; font-weight: 800; color: #006d50; letter-spacing: -0.4px; }
.lm-v-match {
  display: flex; align-items: center; gap: 7px;
  padding: 6px 11px;
  background: #faf7ee;
  border-top: 1.5px dashed #d3cfc2;
  font-size: 10.5px; color: #364742;
}
.lm-v-badge {
  flex: none; background: #def3e8; color: #055940;
  font-size: 9.5px; font-weight: 740; padding: 2px 6px; border-radius: 5px;
}

/* #4 CLV ledger */
.lm-clv-list { display: flex; flex-direction: column; gap: 6px; }
.lm-clv-row {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding-bottom: 5px; border-bottom: 1px solid #efece2;
}
.lm-clv-row:last-child { border-bottom: 0; padding-bottom: 0; }
.lm-clv-row > div:first-child b { display: block; font-size: 11.5px; font-weight: 700; }
.lm-clv-row > div:first-child small { display: block; font-size: 9.5px; color: #5e6b66; }
.lm-clv-move { font-size: 11px; color: #56635e; white-space: nowrap; }
.lm-clv-move em { font-style: normal; margin: 0 3px; color: #95a09b; }
.lm-clv-move b { color: #182321; }
.lm-clv-pill { font-size: 10px; font-weight: 760; padding: 3px 7px; border-radius: 6px; min-width: 50px; text-align: center; }
.lm-clv-pill.ok { background: #def3e8; color: #055940; }
.lm-clv-pill.bad { background: #fce9e7; color: #ae433a; }
.lm-book-pills { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; }
.lm-book-pills span {
  background: #edf8f2; border: 1px solid #c2e2d2; border-radius: 7px;
  padding: 5px 4px; text-align: center; font-size: 10.5px; font-weight: 700; color: #055940;
}
.lm-book-pills b { color: #182321; margin-right: 2px; }

/* Bars & KV lists */
.lm-bar-list { display: flex; flex-direction: column; gap: 7px; }
.lm-bl { display: grid; grid-template-columns: 1fr auto; gap: 3px 8px; align-items: center; font-size: 11px; }
.lm-bl b { font-weight: 740; }
.lm-bl i {
  grid-column: 1 / -1; display: block; height: 5px; border-radius: 99px;
  background: #006d50;
}
.lm-bl i.warn { background: #d97a29; }
.lm-kv-list { display: flex; flex-direction: column; gap: 6px; }
.lm-kv-list > div {
  display: flex; justify-content: space-between; align-items: center; gap: 10px;
  font-size: 11.5px; padding-bottom: 5px; border-bottom: 1px solid #efece2;
}
.lm-kv-list > div:last-child { border-bottom: 0; padding-bottom: 0; }
.lm-kv-list span { color: #56635e; }
.lm-kv-list b { font-weight: 680; text-align: right; }

/* #5 Rebalancer */
.lm-arb-card {
  background: #fffefb; border: 1px solid #dcdad0; border-radius: 12px;
  padding: 9px 11px; display: flex; flex-direction: column; gap: 6px;
}
.lm-arb-card.best { border-color: #9ed2b9; background: linear-gradient(180deg, #fffefb 0%, #f7fcf9 100%); }
.lm-arb-title { font-size: 13px; font-weight: 740; letter-spacing: -0.3px; }
.lm-arb-legs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.lm-leg { background: #faf7ee; border: 1px solid #e5e1d5; border-radius: 8px; padding: 6px 8px; }
.lm-leg.refill { background: #edf8f2; border-color: #bce2cf; }
.lm-leg small { display: block; font-size: 9px; color: #56635e; font-weight: 600; }
.lm-leg b { display: block; font-size: 11.5px; font-weight: 740; margin-top: 1px; }
.lm-leg span { display: block; font-size: 9.5px; color: #465752; margin-top: 1px; }
.lm-bal-bars { display: flex; flex-direction: column; gap: 6px; }
.lm-bb { display: grid; grid-template-columns: 108px 1fr 50px; align-items: center; gap: 7px; font-size: 11px; }
.lm-bb span b { font-weight: 700; margin-right: 4px; }
.lm-bb span em { font-style: normal; font-size: 9.5px; color: #5e6b66; }
.lm-bb strong { text-align: right; font-weight: 750; }
.lm-track { position: relative; height: 7px; background: #eae7dc; border-radius: 99px; overflow: hidden; }
.lm-track i { display: block; height: 100%; background: #006d50; border-radius: 99px; }
.lm-track i.warn { background: #d97a29; }
.lm-track i.low { background: #f44e2c; }
.lm-tgt { position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: #182321; }

/* #6 Consensus X-Ray */
.lm-hero-strip {
  display: flex; align-items: stretch; overflow: hidden; flex: none;
  background: linear-gradient(180deg, #fffefb 0%, #fcfaf3 100%);
  border: 1px solid #dcdad0; border-radius: 13px;
}
.lm-hcap { position: relative; width: 58px; flex: none; overflow: hidden; }
.lm-hcap span {
  position: absolute; top: 6px; left: 7px; z-index: 2;
  font-style: italic; font-weight: 840; font-size: 12.5px; color: #17211f;
}
.lm-hinfo { flex: 1; min-width: 0; padding: 8px 12px; display: flex; flex-direction: column; justify-content: center; gap: 2px; }
.lm-hero-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.lm-hero-row h2 { font-size: 19px; font-weight: 780; letter-spacing: -0.5px; }
.lm-hero-nums { display: flex; align-items: baseline; gap: 10px; }
.lm-hero-nums b { font-size: 18px; font-weight: 800; }
.lm-hero-nums span { font-size: 13px; font-weight: 700; color: #182321; }
.lm-tape { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px; }
.lm-tape > div {
  background: #faf7ee; border: 1px solid #e4e0d4; border-radius: 7px;
  padding: 4px 3px; text-align: center;
}
.lm-tape > div.sharp { background: #f1efe7; border-color: #cbc7ba; }
.lm-tape > div.best { background: #def3e8; border-color: #006d50; }
.lm-tape small { display: block; font-size: 8.5px; color: #56635e; font-weight: 600; }
.lm-tape b { display: block; font-size: 11px; font-weight: 780; color: #182321; }
.lm-tape > div.best b { color: #055940; }
.lm-mx { padding: 6px 0; border-bottom: 1px solid #efece2; }
.lm-mx:last-of-type { border-bottom: 0; padding-bottom: 0; }
.lm-mx b { font-size: 11px; font-weight: 700; }
.lm-mx-st { font-size: 9.5px; font-weight: 720; padding: 1px 6px; border-radius: 99px; }
.lm-mx-st.ok { background: #def3e8; color: #055940; }
.lm-mx-st.warn { background: #fff5df; color: #905216; }
.lm-mx-bar { display: flex; align-items: center; gap: 8px; margin-top: 2px; }
.lm-mx-svg { flex: 1; height: 16px; }
.lm-mx-bar strong { font-size: 11.5px; font-weight: 780; width: 42px; text-align: right; }

/* #7 Exposure Shield */
.lm-alert {
  flex: none; background: #fff5df; border: 1px solid #e6c695; color: #784611;
  border-radius: 10px; padding: 7px 10px; font-size: 11px; line-height: 1.35;
}
.lm-gauge { width: 150px; height: 88px; flex: none; }
.lm-kv-mini { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.lm-kv-mini > div { display: flex; justify-content: space-between; font-size: 11.5px; }
.lm-kv-mini span { color: #56635e; }
.lm-act-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
.lm-act-box {
  background: #fffefb; border: 1px solid #dcdad0; border-radius: 10px;
  padding: 7px 9px; display: flex; flex-direction: column; gap: 2px;
}
.lm-act-box.hi { background: #edf8f2; border-color: #a9d6c0; }
.lm-act-box b { font-size: 11.5px; font-weight: 740; margin-top: 2px; }
.lm-act-box small { font-size: 9.5px; color: #56635e; line-height: 1.25; }

/* #8 Snapshot audit */
.lm-pass-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; flex: none; }
.lm-pass-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; flex: none; }
.lm-pass {
  background: #fffefb; border: 1px solid #dcdad0; border-radius: 10px; padding: 6px 8px;
}
.lm-pass.sel { border-color: #f44e2c; background: #fffaf7; box-shadow: 0 0 0 1px #f44e2c33; }
.lm-pass b { font-size: 12px; font-weight: 740; }
.lm-pass small { display: block; font-size: 9.5px; color: #5e6b66; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lm-heat { font-size: 9.5px; font-weight: 740; padding: 2px 6px; border-radius: 999px; white-space: nowrap; }
.lm-heat.hot { background: #fde9e4; color: #b23319; }
.lm-heat.warm { background: #fff5df; color: #905216; }
.lm-heat.cool { background: #def3e8; color: #055940; }
.lm-rx-list { display: flex; flex-direction: column; gap: 7px; }
.lm-rx { display: flex; align-items: flex-start; gap: 8px; }
.lm-rx span {
  flex: none; width: 20px; height: 20px; border-radius: 6px; background: #181d1d; color: #fffefb;
  display: grid; place-items: center; font-size: 9.5px; font-weight: 760;
}
.lm-rx b { display: block; font-size: 11.5px; font-weight: 720; }
.lm-rx small { display: block; font-size: 10px; color: #56635e; margin-top: 1px; }

/* #9 Middle radar */
.lm-pay-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.lm-pay-3 > div {
  background: #faf7ee; border: 1px solid #e2ded2; border-radius: 9px; padding: 6px 6px; text-align: center;
}
.lm-pay-3 > div.jackpot { background: #def3e8; border: 1.5px solid #006d50; }
.lm-pay-3 small { display: block; font-size: 9px; color: #56635e; font-weight: 600; }
.lm-pay-3 b { display: block; font-size: 14px; font-weight: 820; letter-spacing: -0.4px; margin-top: 1px; }
.lm-pay-3 > div.jackpot b { color: #006d50; }
.lm-pay-3 em { display: block; font-style: normal; font-size: 9px; color: #4f5e59; }
.lm-pair-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; flex: none; }
.lm-half { border-radius: 10px; padding: 7px 9px; border: 1px solid #dcdad0; background: #fffefb; }
.lm-half.locked { border-left: 4px solid #181d1d; }
.lm-half.live { border-left: 4px solid #f44e2c; background: #fffbf9; }
.lm-half small { display: block; font-size: 9px; color: #56635e; }
.lm-half b { display: block; font-size: 11.5px; font-weight: 760; margin-top: 1px; }
.lm-w .lm-half b { font-size: 13px; }
.lm-half span { display: block; font-size: 10px; color: #364742; margin-top: 1px; }
.lm-watch-list { display: flex; flex-direction: column; gap: 6px; }
.lm-wl {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 6px 8px; border-radius: 9px; border: 1px solid #e5e1d5; background: #faf7ee;
}
.lm-wl.on { background: #edf8f2; border-color: #9dd0b8; }
.lm-wl b { display: block; font-size: 11px; font-weight: 720; }
.lm-wl small { display: block; font-size: 9.5px; color: #56635e; }

/* #10 Replay studio */
.lm-recipe, .lm-recipe-w {
  display: flex; align-items: center; flex-wrap: wrap; gap: 5px; flex: none;
}
.lm-recipe span, .lm-recipe-w span {
  background: #fffefb; border: 1px solid #d4d1c5; border-radius: 999px;
  padding: 3px 8px; font-size: 10px; font-weight: 660; color: #182321;
}
.lm-recipe-w b { font-size: 11.5px; color: #56635e; }
.lm-recipe-w em { margin-left: auto; font-style: normal; }
.lm-ghost-list { display: flex; flex-direction: column; gap: 6px; }
.lm-ghost {
  display: flex; align-items: center; gap: 8px;
  padding: 6px 8px; border-radius: 9px;
  background: #faf7ee; border: 1px dashed #ccc8bb;
}
.lm-gd {
  flex: none; font-size: 9.5px; font-weight: 720; color: #56635e;
  background: #ece8dc; padding: 3px 6px; border-radius: 5px;
}
.lm-ghost > div { flex: 1; min-width: 0; }
.lm-ghost b { display: block; font-size: 11px; font-weight: 700; }
.lm-ghost small { display: block; font-size: 9.5px; color: #5e6b66; }
.lm-ghost em { font-style: normal; font-size: 10.5px; font-weight: 760; white-space: nowrap; }

/* Shared footer/tip strip */
.lm-tip-bar, .lm-foot-note {
  flex: none;
  background: #edf8f2;
  border: 1px solid #c3e3d3;
  color: #164b3b;
  border-radius: 9px;
  padding: 6px 9px;
  font-size: 10.5px;
  line-height: 1.32;
}
.lm-foot-note { background: #faf7ee; border-color: #e4e0d4; color: #4d5c57; margin-top: auto; }
`;

  const items = [
    {
      title: 'Kelly stake stamp',
      note: 'Show the rounded model amount beside the exact estimate on each sample ticket.',
    },
    {
      title: 'Edge history',
      note: 'See which lines have changed over the last 20 minutes. Prices can move between updates.',
    },
    {
      title: 'Promo wallet',
      note: 'Group expiring offers with matching tickets. The reader still needs to enter the terms.',
    },
    {
      title: 'Closing line ledger',
      note: 'Compare each saved price with the closing line, independently of the final score.',
    },
    {
      title: 'Book balances',
      note: 'Visualize how each possible result changes the balance at each book.',
    },
    {
      title: 'Market consensus',
      note: 'Place prices from different books on the same scale to see which ones disagree.',
    },
    {
      title: 'Game exposure',
      note: 'Show how multiple tickets depend on one game. This requires a complete log.',
    },
    {
      title: 'Snapshot audit',
      note: 'Check which fields are missing from saved tickets before relying on a historical comparison.',
    },
    {
      title: 'Outcome map',
      note: 'Show how the final margin changes the result of two opposing positions.',
      test: 'Poll 20 logged pre-game spread and total tickets hourly until tipoff for one week and count how many cross a 1.5+ point window.',
    },
    {
      title: 'Replay studio',
      note: 'Replay a saved filter against past snapshots and compare the simulated outcomes.',
      test: 'Archive 7 days of 3-minute scans locally and replay two saved presets offline to confirm simulated CLV matches manual logs within 0.3%.',
    },
  ];

  return {
    css,
    items,
    pick: 6,
    render: (n, wide) => {
      const fn = renderers[Number(n)] || render1;
      return fn(Boolean(wide));
    },
  };
})();
