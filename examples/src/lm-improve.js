window.LMIMPROVE = (() => {
  const items=[
    ['Put the book beside the price','Read the book and its quote together, even when the EV figure gets most of the attention.'],
    ['Move the clock','Print start time on the colored stub, leaving the ticket body for the market and matchup.'],
    ['Lead with the matchup','Bring the matchup above the selection so a reader can check the event before reading the line.'],
    ['Separate the two prices','A solid seam splits the selection from a paired column for offered odds and modeled value.'],
    ['The short list','Compress each ticket into two lines. The board shows more choices at the cost of smaller artwork.'],
    ['Box office','A numbered counterfoil and punched edge help keep your place while moving between tickets.'],
    ['A ruler for EV','Align the percentages to a shared 12% scale, keeping the exact number and book price in view.'],
    ['Night edition','Use a dark surface and a bright price column so the values stay aligned in low light.'],
    ['Trading floor','Replace cards with a continuous ranked plot. Scan relative EV down a single axis without losing the selection.','Ask a reader to find the closest pair of EVs and name both books.'],
    ['The Sunday edition','Turn the board into a sports page with a lead ticket and a compact ranked index. The top choice gets more space.','Check whether a reader can identify both the top offer and number four without mistaking emphasis for certainty.']
  ].map(([title,note,test])=>({title,note,test}))
  const tickets=[
    ['NBA','Jalen Cole','Over 6.5 rebounds','Portland @ Austin','7:00','FanDuel','+120',10.0],
    ['NFL','Bay City','Spread −3.5','Bay City @ Denver','7:15','DraftKings','+110',8.2],
    ['NHL','Evan Park','Over 2.5 shots','Boston @ Chicago','7:30','FanDuel','+155',6.4],
    ['MLB','Noah Ortiz','Over 1.5 bases','Miami @ Oakland','8:05','Caesars','+165',5.1],
    ['NBA','Austin','Moneyline','Portland @ Austin','7:00','Caesars','−115',4.7],
    ['NHL','Boston','Puck line +1.5','Boston @ Chicago','7:30','FanDuel','−130',3.8],
    ['NFL','Theo Mills','Over 4.5 catches','Bay City @ Denver','7:15','DraftKings','−108',2.3],
    ['MLB','Oakland','Moneyline','Miami @ Oakland','8:05','FanDuel','+105',1.1]
  ]
  const colors={NBA:['#ffbf75','#f67526','#9a3618'],NFL:['#a8cdf0','#b96740','#733317'],NHL:['#c8c1ed','#52617b','#0c192e'],MLB:['#f4b7a7','#fff9e8','#ccac8f']}
  function gear(s,k){
    const [t,c,d]=colors[s]
    const obj={
      NBA:`<circle r="35" fill="url(#skin${k})"/><path d="M-35 0H35M0-35V35M-26-23C-6-21-6 21-26 23M26-23C6-21 6 21 26 23" fill="none" stroke-width="2.2"/>`,
      NFL:`<path d="M-45 0Q-6-48 45 0Q6 48-45 0" fill="url(#skin${k})"/><path d="M-27-15Q-20 0-27 15M27-15Q20 0 27 15" stroke="#fff4dc" stroke-width="6" fill="none"/><path d="M-14-7h28M-10-11v8m5-9v8m5-8v8m5-8v8m5-7v8" stroke="white" stroke-width="2.5"/>`,
      NHL:`<path d="M-38-8v17a38 24 0 0 0 76 0V-8" fill="url(#skin${k})"/><ellipse cy="-8" rx="38" ry="23" fill="#374156"/><ellipse cy="-9" rx="34" ry="20" stroke="#7e8aa3" stroke-width="1.2" fill="none"/><path d="M-28 16Q-13 27 5 26" stroke="#637086" fill="none"/>`,
      MLB:`<circle r="35" fill="url(#skin${k})"/><path d="M-21-28Q5 0-21 28M21-28Q-5 0 21 28" fill="none" stroke="#bd3528" stroke-width="5" stroke-dasharray="1.5 3.5"/>`
    }[s]
    return `<svg width="100%" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="skin${k}" cx="34%" cy="25%" r="74%"><stop stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient><pattern id="dots${k}" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".54" fill="#201b19" opacity=".48"/></pattern></defs>
    <ellipse fill="#201b19" opacity=".16" cx="52" cy="86" rx="35" ry="5"/><g transform="translate(50 48) rotate(${s==='NBA'?32:-32})" stroke="#362e2a" stroke-width="1.5">${obj}<ellipse rx="${s==='NFL'?36:32}" ry="${s==='NFL'?19:s==='NHL'?25:32}" stroke="none" fill="url(#dots${k})"/></g></svg>`
  }
  function render(n,wide){
    const length=wide?8:n===5?6:n===9?7:4
    const tiles=tickets.slice(0,length).map(([sport,name,line,match,time,book,odds,edge],i)=>{
      const rank=String(i+1).padStart(2,'0')
      const stub=`<div class="end"><strong>#${rank}</strong>${gear(sport,i)}${n===2?`<b>${time} PM</b>`:''}</div>`
      const when=`<span class="when"><b>${sport}</b> · ${n===2?'Oct 18':`Oct 18 · ${time} PM`}</span>`
      const body=`<div class="main">${when}<b>${name}</b><div>${line}</div><span class="teams">${match}</span></div>`
      const price=`<div class="price"><span class="profit"><small>Straight EV</small><b>+${edge.toFixed(1)}%</b></span><span class="quote"><small>${book}</small><b>${odds}</b></span></div>`
      const bar=`<div class="bar"><em style="width:${edge/12*100}%"></em></div>`
      if(n===9)return `<div class="plotrow"><b>${rank}</b><div><b>${name}</b><span>${line}${wide?` · ${sport} · ${match}`:''}</span></div><div>${bar}<b>+${edge.toFixed(1)}%</b></div><div><b>${odds}</b><span>${book}</span></div></div>`
      if(n===10&&i)return `<article class="compact" style="--s:${colors[sport][0]}"><b>${rank}</b><div class="art">${gear(sport,i)}</div><div><b>${name}</b><small>${line}</small></div><div><b>+${edge.toFixed(1)}%</b><small>${book} ${odds}</small></div></article>`
      return `<article style="--s:${colors[sport][0]}">${stub}${body}${price}${n===7?bar:''}${n===6?'<i></i>':''}</article>`
    })
    return `<div class="lm v${n}${wide?' wide':''}">
      <header><div class="logo">//</div><b>LineMint</b>${wide?'<span>Iowa · 8 books</span>':''}<u></u><span class="update">● &nbsp;${wide?'Updated ':''}4s ago</span>${icon(0)}${wide?'Placed':''}${icon(1)}${icon(2)}</header>
      <main>
      ${wide?'<div class="heading"><b>Expected value</b> 8 selections <u></u><span>↻ &nbsp; Refresh</span></div>':''}
      <div class="tabs"><b>${wide?icon(5):''} EV</b> <strong>Arbitrage</strong><u></u><span>ⓘ&nbsp; Help</span>${wide?'<span class="btn">Search</span>':''}<span class="btn">${icon(3)}${wide?'Saved filters':''}</span><span class="btn">${icon(4)} Filters</span></div>
      <div class="mode"><div class="switch"><b>Straight</b><span>Bonus</span><span>Risk-free</span><span>Qualifying</span><span>Boost</span></div>
      <div class="setup">${icon(4)}<div><b>EV settings</b>${wide?' · ':'<br>'}All 8 books · Pinnacle → Circa</div><u></u>❯</div></div>
      <div class="leagues"><b>All leagues</b>${Object.keys(colors).map((s,i)=>`<span><i style="background:${colors[s][0]}"></i>${s}</span>`).join('')}</div>
      ${n===9?`<div class="plotrow key"><b>#</b><b>Selection</b><b>EV 0 → 12%</b><b>Price</b></div>`:''}
      <div class="grid">${n===10?`${tiles[0]}<div class="rest">${tiles.slice(1).join('')}</div>`:tiles.join('')}</div>
      </main></div>`
  }
  const css=`
.lm{--bg:#f5f3ec;--ink:#182321;--muted:#56635e;--rule:#dcdad0;--ticket:#fffef9;--pine:#006d50;background:var(--bg);color:var(--ink);height:740px;font:13px/1.3 Inter,Arial,sans-serif;letter-spacing:-.018em;font-variant-numeric:tabular-nums}
header,.heading,.tabs,.mode,.leagues,.switch,.setup,.btn,.tabs>b,.leagues>*,.heading span{display:flex;align-items:center}
header{background:#181d1d;color:white;padding:0 11px;gap:14px;height:54px;font-size:12px}
header b,.logo{font-size:18px;font-style:italic;font-weight:950;transform:skewX(-10deg);letter-spacing:-.055em}
.logo{height:25px;width:25px;border-radius:7px;background:#f44e2c;text-align:center;letter-spacing:-.12em;margin-right:-7px;transform:none;font-style:normal}
u{flex:1}.update{font-size:11px;color:#d9fbc3}
main{padding:0 14px}.tabs{height:52px;gap:9px;border-bottom:1px solid var(--rule);font-size:12px}.tabs>b,.tabs>strong{font-size:14px}.tabs>b{height:100%;gap:6px;border-bottom:3px solid #f44e2c}.tabs>strong{color:var(--muted);font-weight:540}
.btn,.heading span,.setup,.leagues>*{padding:0 9px;gap:5px;font-weight:580;border-radius:8px;background:var(--ticket);border:1px solid var(--rule);height:36px}
.mode{flex-wrap:wrap;gap:8px;margin-top:10px}.switch{background:#88877720;padding:3px;height:42px;justify-content:space-between;width:100%;font-size:11.5px;font-weight:550;border-radius:9px}.switch>*{padding:10px 8px}.switch b,.leagues b{background:var(--ink);color:var(--bg);border-radius:7px}
.setup{height:43px;font-size:11px;width:100%;font-weight:470;gap:10px}.setup svg{color:var(--pine)}.setup b{font-size:12px}.leagues{gap:6px;margin:10px 0 12px}.leagues>*{border-radius:24px;height:33px;font-size:11.5px}.leagues i{width:11px;height:11px;border-radius:50%;box-shadow:inset 0 0 0 1px #0003}
.grid{display:grid;grid-template-columns:1fr;gap:10px}.wide header{height:62px;padding:0 42px;gap:18px}.wide .logo{height:31px;width:31px;font-size:22px}.wide header b{font-size:21px}
.wide main{padding:0 42px}.heading{gap:10px;height:61px;color:var(--muted)}.heading b{font-size:22px;color:var(--ink);letter-spacing:-.04em}.wide .tabs{height:48px}.wide .mode{justify-content:space-between}.wide .switch{width:452px;font-size:13px}.wide .switch>*{padding-inline:15px}.wide .setup{width:283px;font-size:12px}.wide .grid{grid-template-columns:1fr 1fr;gap:9px 17px}
article{display:flex;position:relative;height:106px;overflow:hidden;border:1px solid var(--rule);background:var(--ticket);border-radius:12px;box-shadow:0 2px 4px #291d1210}
.end{width:70px;position:relative;background:radial-gradient(ellipse at 100% 5%,transparent 0 46%,#fff8 46.4% 47%,transparent 47.5%),linear-gradient(30deg,#0001,transparent 48%,#fff4 48.5% 49%,transparent 49.5%),var(--s);border-right:2px dashed var(--ticket)}
.end strong{font-style:italic;position:absolute;top:6px;left:8px;font-size:12px;color:#142224}.end svg{position:absolute;bottom:1px;width:100%;left:0}
.main,.price{display:flex;flex-direction:column;justify-content:center}.main{flex:1;padding:0 12px;min-width:0;gap:2px}.main>b{font-size:16px;letter-spacing:-.04em}.when,.teams,small{font-size:11px;color:var(--muted)}.teams{border-top:1px solid var(--rule);margin-top:4px;padding-top:5px}.when b{color:var(--ink)}
.price{width:103px;text-align:center;border-left:1px dashed var(--rule);gap:4px;position:relative}.price:before,.price:after{content:"";position:absolute;width:15px;height:15px;background:var(--bg);border:1px solid var(--rule);border-radius:50%;top:-9px;left:-9px}.price:after{top:auto;bottom:-9px}
.price b,.price small,.compact small{display:block}.profit b{color:var(--pine);font-size:19px}.quote b{font-size:15px}.wide .price{width:122px}.wide .end{width:90px}.wide .end svg{width:83px}.wide .main{padding:0 17px}.wide .main>b{font-size:18px}.wide .main div{font-size:14px}
`
  function icon(i){
    const paths=['M4 5v5h5M4 10a8 8 0 1 1 2 8M12 7v5l4 2','M5 22v-2a7 5 0 0 1 14 0v2M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0','M10 3h4l1 3 3 1 2 4-2 2 1 3-4 4-3-1-3 1-4-4 1-3-2-2 2-4 3-1zM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0','M6 3h12v18l-6-4-6 4z','M2 7h5m4 0h11M7 5h4v4H7zM2 16h11m4 0h5m-9-2h4v4h-4z','M3 20l7-8 4 3 7-10m-5 0h5v5']
    return `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[i]}"/></svg>`
  }
  const variants=`
.v1 .quote{border-top:1px solid var(--rule);padding-top:5px}.v1 .quote small{font-weight:650;color:var(--ink)}.v1 .price{background:#edf6ef}
.v2 .end b{position:absolute;bottom:2px;text-align:center;width:100%;font-size:10px}.v2 .end svg{bottom:11px}.v2.wide .end svg{width:69px;left:9px}.v2 .main>b{font-size:18px}
.v3 .teams{order:-1;font-size:13px;font-weight:680;color:var(--pine);border:none;padding:0}.v3 .when{order:4}.v3 .main>b{margin-top:4px}
.v4 .price{flex-direction:row-reverse;width:151px;align-items:center;background:#edf6ef;border-left-style:solid}.v4 .price span{min-width:66px}.v4 .price b{font-size:16px}.v4 .end{width:46px}.v4 .main{padding:0 7px}.v4 .teams{font-size:10px}.v4.wide .price{width:190px;gap:12px}.v4.wide .end{width:88px}
.v5 .end{width:52px;border:none}.v5 .end svg{width:50px}.v5 article{height:68px;border-radius:6px}.v5 .main{gap:1px}.v5 .when,.v5 small:first-child{display:none}.v5 .main>b{font-size:14px}.v5 .main div,.v5 .teams{font-size:11px;border:none;margin:0;padding:0}.v5 .price{width:112px;gap:1px}.v5 .quote{display:flex;gap:5px;align-items:center;justify-content:center}.v5 .quote small{display:inline-block}.v5.wide .grid{grid-template-columns:1fr;gap:0}.v5.wide article{height:55px;align-items:center}.v5.wide .main,.v5.wide .price{flex-direction:row;align-items:center;gap:24px}.v5.wide .when,.v5.wide .price small{display:block}.v5.wide .main>*{flex:1;font-size:14px}.v5.wide .price{width:224px}.v5.wide .end{height:55px;width:86px}.v5.wide .end svg{right:0;left:auto}
.v6 article{border-radius:3px;border-color:#bcb7ac}.v6 .end{width:83px;border:none}.v6 .price{border-left:2px dashed #bcb7ac}.v6 .price:before,.v6 .price:after{width:22px;height:22px;left:-12px;top:-13px}.v6 .price:after{top:auto;bottom:-13px}.v6 .end strong{font:900 15px monospace;letter-spacing:1px}.v6 article>i{position:absolute;height:100%;width:7px;left:79px;background:radial-gradient(circle,var(--ticket) 3px,transparent 3.3px) 0 0/7px 10px}.v6 .price{background:linear-gradient(90deg,#0000 95%,var(--s) 95%)}.v6 .quote{font-family:monospace}
.bar{height:5px;background:#c8d9d2;border-radius:5px;overflow:hidden}.bar em{display:block;height:100%;background:var(--pine)}
.v7 article>.bar{position:absolute;right:14px;left:90px;bottom:9px}.v7 .price:before,.v7 .price:after{display:none}.v7 .main,.v7 .price{padding-bottom:11px}.v7 .price{border:0}.v7 .profit b{font-size:22px}.v7 .quote>*{display:inline;font-size:11px;margin-right:4px}.v7.wide article>.bar{left:108px}
.v8{--bg:#101d1d;--ink:#f9f8ee;--muted:#b5c8c8;--rule:#375151;--ticket:#1b3030;--pine:#75e5be}.v8 .price{background:#203d37;border:none}.v8 .price:before,.v8 .price:after{display:none}.v8 article{border-radius:5px}.v8 .end{border:none}.v8 .profit b{font-size:22px;letter-spacing:-.06em}.v8 .main>b{text-transform:uppercase;font-size:15px}
.v9 .grid{display:block}.plotrow{display:grid;grid-template-columns:22px 1.45fr 1fr 69px;gap:6px;align-items:center;height:59px;border-bottom:1px solid #d8d6ca;font-size:13px}.plotrow span{display:block;color:#58645f;font-size:11px;margin-top:3px}.plotrow>*:last-child{text-align:right}.plotrow>b:first-child{font-size:11px;color:#6c746e}.plotrow div:nth-child(3){color:var(--pine)}.plotrow .bar{height:7px;margin-bottom:4px}.plotrow.key{font-size:10px;text-transform:uppercase;color:#6a756f;height:32px}.wide .plotrow{height:52px;grid-template-columns:50px 3fr 3fr 120px;gap:20px;font-size:15px}.wide .plotrow.key{height:28px;font-size:12px}.wide .plotrow div:nth-child(3){display:flex;align-items:center;gap:20px}.wide .bar{flex:1}.wide .plotrow span{font-size:12px}
.v10 .grid>article:first-child{height:207px;background:radial-gradient(circle at 21% 95%,#ffe4a4 0 29%,transparent 29.4%),repeating-linear-gradient(117deg,#ffffff15 0 2px,transparent 2px 9px),#ee5c32;display:grid;grid-template-columns:39% 61%;border:none;border-radius:6px;color:#172820}.v10 .end{grid-row:1/3;width:100%;border:0;background:none}.v10 .end strong{font-size:24px;color:#fff}.v10 .end svg{width:100%;bottom:7px}.v10 .main{padding:12px 0 0}.v10 .main>b{font-size:31px;letter-spacing:-.06em;line-height:1.1}.v10 .main div{font-weight:650;font-size:16px}.v10 .teams,.v10 .when{color:inherit;font-weight:650;border:0}.v10 .price{background:#15231f;flex-direction:row;align-items:center;justify-content:space-around;width:100%;border:0;align-self:center;height:64px;color:white;border-radius:6px 0 0 6px}.v10 .price b{font-size:19px}.v10 .price .profit b{color:#9ff7da}.v10 .price small{color:#dbe2d7}.v10 .price:before,.v10 .price:after{display:none}
.compact{border:none;border-bottom:1px solid #dddacf;box-shadow:none;border-radius:0;background:none;height:74px;align-items:center;gap:12px;font-size:15px}.compact>b{font-style:italic;color:#6b726e}.compact .art{width:48px;background:var(--s);border-radius:6px;display:flex}.compact div:last-child{margin-left:auto;text-align:right;color:var(--pine)}.compact small{margin-top:4px;font-size:12px}
.v10.wide .compact{height:63px}.v10.wide .grid>article:first-child{height:441px;grid-template-columns:46% 54%}.v10.wide .main{padding-top:45px}.v10.wide .main>b{font-size:47px}.v10.wide .main div{font-size:23px}.v10.wide .teams,.v10.wide .when{font-size:15px}.v10.wide .end strong{font-size:48px;padding:12px}.v10.wide .price{height:90px}.v10.wide .price b{font-size:28px}.v10.wide .end svg{bottom:40px}
`
  return {items, pick:7, css:css+variants,render}
})()
