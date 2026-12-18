window.FPNEW=(()=>{
  const items=[
    ['Sideline notes','Pin a private reminder to a roster slot. The note stays with the punter through the next lineup decision.'],
    ['The pin club','Celebrate the first punt inside the five with a small team patch. The patch has no effect on points.'],
    ['Kickoff overlap','See the four starters on a shared clock so you know when to follow two games at once.'],
    ['Rivalry ledger','Give the recurring four-team schedule a memory of its own with a head-to-head series history.'],
    ['The bench test','Try a swap against the completed scores to separate a costly lineup decision from a close loss.'],
    ['Landing atlas','Plot each punt by its final field position so a cluster of close pins is easy to spot.'],
    ['Fourth-down radar','See which starter might be called next. A fourth down can still turn into a field goal or a conversion.'],
    ['Lead tracker','Follow the margin across scoring plays. A reversal stands out even if you missed the live feed.'],
    ['Call the spot','Let managers mark the next landing zone on one shared field before the kick. No stakes or points.','Run one delayed game with four managers. Check that guesses close before the result appears.'],
    ['The Sunday print','Turn the week into a collectible illustrated sports front page that a league can keep.','Make one issue from a settled matchup and verify every headline and number against the scoring log.']
  ].map(([title,note,test])=>({title,note,test}))
  const players=[['Theo Banks','GB','8.70','vs CHI','7.40'],['Arlo Reyes','BUF','7.90','at MIA','6.90'],['Jules Ward','DEN','6.50','vs LV','6.20'],['Kit Ross','SEA','3.30','at LAR','5.90']]
  const icon=i=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${[
    'M8 3l-6 4 3 5 2-1v10h10V11l2 1 3-5-6-4q-4 5-8 0z',
    'M3 20q-3-21 18-17Q24 23 3 20zM8 16l8-8m-6 3 3 3m0-6 3 3M7 14l3 3',
    'M6 3h12v6a6 6 0 1 1-12 0zM6 5H2q0 8 5 7m11-7h4q0 8-5 7m5-7M12 15v6M7 21h10',
    'M4 20v-2q0-5 6-5t6 5v2M6 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0M18 9h5m-2.5-2.5v5',
    'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
  ][i]}"/></svg>`
  const nav=['My team','Matchups','Standings','Players','More']
  const team=(s,title)=>`<div class="team">${helmet(s)}<div><small>${title||'WEEK 8'}</small><h2>${s?'Wind Riders':'Boom Club'}</h2></div></div>`
  const row=(p,i=0,score=p[2])=>`<div class="row"><mark>${p[1]}</mark><div><b>${p[0]}</b><small>${p[1]} ${p[3]} · ${i?'Starter':'Week 8'}</small></div><strong>${score}</strong></div>`
  const board=(a='26.40',b='24.10',status='FINAL')=>`<div class="board"><div>${helmet(0)}Boom Club</div><strong>${a}</strong><small>${status}</small><strong>${b}</strong><div>${helmet(1)}Wind Riders</div></div>`
  const tag=(a,b)=>`<div class="tag"><b>${a}</b><span>${b}</span></div>`
  const stats=(...list)=>`<div class="stats">${list.map(([val,name])=>`<div><strong>${val}</strong><small>${name}</small></div>`).join('')}</div>`
  const field=(call=false)=>`<svg class="field" viewBox="0 0 350 194" width="100%">
    <rect width="350" height="194" fill="#104f48"/>${Array.from({length:10},(_,i)=>`<rect x="${i*32}" width="32" height="194" fill="${i%2?'#195e54':'#14554d'}"/><path stroke="#d9fff777" d="M${i*32} 0v194"/>${[0,1].map(s=>`<text x="${i*32+2}" y="${s?178:23}" text-anchor="middle" font-size="12" font-weight="900" font-family="Barlow Condensed" fill="#d6ffedb0">${i&&i%2===0?Math.min(i,10-i)*10:''}</text>`).join('')}`).join('')}
    <rect x="320" width="30" height="194" fill="#235bc0"/><text transform="translate(329 97) rotate(90)" font-weight="900" letter-spacing="3" text-anchor="middle" font-size="16" fill="white">BOOM CLUB</text>
    <path stroke="white" stroke-dasharray="1 5.4" stroke-width="5" opacity=".64" d="M0 60H320M0 134H320"/>
    ${call?`<rect x="288" width="32" height="194" fill="#dbff5c44" stroke="#d7fd86" stroke-dasharray="4 4"/><path d="M160 82Q240 -1 296 105" fill="none" stroke="#fff9" stroke-dasharray="3 4" stroke-width="2"/>${[[298,108,'B','#c3f96a'],[265,59,'W','#62dfc6'],[308,42,'S','#ffce72'],[248,130,'J','#ff9485']].map(([x,y,s,c])=>`<circle cx="${x}" cy="${y}" r="12" fill="${c}" stroke="#081928" stroke-width="2"/><text x="${x}" y="${y+4}" font-weight="900" font-size="12" text-anchor="middle" fill="#0b2031">${s}</text>`).join('')}`:
    `<rect x="256" width="64" height="194" fill="#c3f96a28"/>${[[168,311,82],[112,275,115],[127,225,138],[107,298,60],[91,241,152]].map(([x,y,h],i)=>`<path d="M${x} ${h} Q${(x+y)/2} ${h-83} ${y} ${h}" fill="none" stroke="${i?'#c9f6ff99':'#d6ff7f'}" stroke-width="${i?1.5:3}" stroke-dasharray="${i?'3 3':'0'}"/><circle cx="${y}" cy="${h}" r="${i?4:6}" fill="${i?'white':'#d6ff7f'}" stroke="#103634" stroke-width="1.5"/>`).join('')}`}
    <path d="M1 1H349V193H1Z" fill="none" stroke="#fff9" stroke-width="2"/></svg>`
  function story(n){
    switch(n){
    case 1:return `${team(0,'STARTERS · WEEK 8')}${row(players[0])}<div class="note"><small>✎ &nbsp; PRIVATE NOTE &nbsp; · &nbsp; THEO BANKS</small>Check the wind at Lambeau before noon. Keep Theo in if it stays under 15 mph.<div class="line">Saved just now <b>Edit note</b></div></div>${players.slice(1).map(p=>row(p,1)).join('')}`
    case 2:return `<div class="award"><svg viewBox="0 0 210 188" width="194"><path d="M49 105L19 173l41-10 21 22 34-70m44-10 30 68-41-10-21 22-34-70" fill="#3265b6" stroke="#a3ccff" stroke-width="3"/><path d="M105 7 123 14 143 14 155 30 172 40 175 60 184 78 175 96 172 116 151 128 140 142 119 144 105 151 87 144 68 144 55 128 36 116 35 96 26 78 35 60 38 40 55 30 67 14 87 14Z" fill="#ffce70" stroke="#fff2c3" stroke-width="3"/><circle cx="105" cy="79" r="59" fill="#142c4c" stroke="#d9943d" stroke-width="4"/><circle cx="105" cy="79" r="51" fill="none" stroke="#ffd77b" stroke-width="2" stroke-dasharray="2 3"/><text x="105" y="97" font-family="Barlow Condensed" font-weight="700" font-size="73" text-anchor="middle" fill="#ffdf92">05</text><text x="105" y="114" font-size="10" letter-spacing="2" font-weight="900" text-anchor="middle" fill="white">PIN CLUB</text></svg>
      <small>WEEK 8 &nbsp; / &nbsp; NEW TEAM PATCH</small><h1>Inside the five</h1><p>Theo Banks pinned Chicago at the 3.<br>First one this season for Boom Club.</p></div>${row(players[0])}${tag('Season collection','3 of 12 patches')}`
    case 3:return `${team(0,'WEEK 8 · SUNDAY')}<h1>Two at noon</h1><p>Both early games kick off at the same time. The late window starts at 3:25.</p>
      <div class="time"><div class="line">${['Noon','3 PM','6 PM','9 PM','12 AM'].map(t=>`<span>${t}</span>`).join('')}</div>${players.map((p,i)=>`<div class="lane"><span style="margin-left:${[0,0,28.47,61.11][i]}%;width:27%;background:${['#84b6ff','#62dfc6','#ffce72','#dbaafe'][i]}">${p[1]} &nbsp; ${['12:00','12:00','3:25','7:20'][i]}</span></div>`).join('')}</div>${tag('Sunday windows','Central time')}${stats(['2','Noon'],['1','Late'],['1','Night'])}`
    case 4:return `${board('2','1','SERIES')}<h1>A one-win edge</h1><p>Boom Club takes the series lead with its narrowest win against Wind Riders.</p>${[['02','24.20','28.60','−4.40'],['05','31.70','25.60','+6.10'],['08','26.40','24.10','+2.30']].map(a=>`<div class="line game"><small>WK ${a[0]}</small><b>${a[1]} &nbsp;—&nbsp; ${a[2]}</b><em>${a[3]}</em></div>`).join('')}${tag('Next meeting','Week 11')}`
    case 5:return `${tag('WEEK 8 · REHEARSAL','Scores unchanged')}${team(0,'BOOM CLUB · FINAL')}<div class="swap"><small>STARTED</small>${row(players[3])}<b>⇅</b><small>FROM THE BENCH</small>${row(['Milo King','DET','7.60','vs MIN'])}</div>
      ${stats(['26.40','Actual'],['30.70','What if'],['+4.30','Difference'])}<p>King would have widened the win. The result stays the same.</p>`
    case 6:return `${tag('PUNT CHART','Week 8 · GB vs CHI')}<h1>Theo Banks</h1><p>Five kicks. Three drives started inside the 20.</p>${field()}<div class="line"><span>● &nbsp; Drive start</span><b>● &nbsp; Closest pin · 3 yd</b></div>${stats(['5','Punts'],['3','Inside 20'],['1','Inside 5'])}${tag('Q4 · 2:14','Downed at CHI 3')}`
    case 7:return `${tag('● &nbsp; LIVE · TWO GAMES','Week 8')}<h1>Watch Green Bay</h1><p>Fourth and long on their own 32. Theo Banks could be up next.</p><div class="radar"><div><strong>4th & 9</strong><small>GB 32 · Q4 · 2:22</small></div></div>${row(players[0])}${tag('Also watching','BUF · 3rd & 6')}`
    case 8:return `${board()}<h1>The lead changed twice</h1><p>The last pin moved Boom Club ahead for good.</p>
      <svg width="100%" class="graph" viewBox="0 0 330 158"><path d="M10 32H320M10 126H320" stroke="#394b66" stroke-dasharray="4 4"/><path d="M10 79H320" stroke="#a6b3c7"/><path d="M10 79V37H64V51H96V79H223V45H260V31H310V79Z" fill="#84b6ff26"/><path d="M96 79V102H160V126H223V79Z" fill="#62dfc626"/><path d="M10 79V37H64V51H96V79M223 79V45H260V31H310" stroke="#84b6ff" fill="none" stroke-width="3"/><path d="M96 79V102H160V126H223V79" stroke="#62dfc6" fill="none" stroke-width="3"/><circle cx="310" cy="31" r="5" fill="#c3f96a"/><g fill="#cad9ec" font-size="11" font-weight="700"><text x="10" y="22">BOOM CLUB</text><text x="268" y="20">+2.30</text><text x="104" y="146">WIND RIDERS</text></g></svg>${tag('Deciding play','Banks · Q4 · 2:14')}`
    case 9:return `${tag('LEAGUE GAME · 4 OF 4 IN','Picks locked')}<h1>Call the spot</h1><p>Where will Chicago start its drive? Closest guess earns bragging rights.</p>${field(true)}${stats(['7 yd','Your call'],['3 yd','Actual spot'],['4 yd','Miss'])}${tag('Closest · S','4 yd line · off by 1')}`
    case 10:return `<div class="print"><small>VOL. 01 &nbsp; · &nbsp; THE SUNDAY PRINT &nbsp; · &nbsp; WEEK 8</small><h1>PINNED AT<br>THE THREE.</h1><div class="poster">${helmet(0)}</div><h2>Boom Club wins by 2.30</h2><p>Theo Banks saves his best for last. A late kick to the three seals the season’s tightest win over Wind Riders.</p><div class="line"><b>BOOM CLUB &nbsp; 26.40</b><b>WIND RIDERS &nbsp; 24.10</b></div></div>`
    }
  }
  function render(n,wide){
    const labels=['Roster notes','Team patches','Game windows','Rivalries','Bench test','Landing atlas','Punt radar','Lead tracker','Call the spot','The Sunday print']
    const idx=[0,0,0,1,0,1,1,1,4,4][n-1]
    const menu=nav.map((a,i)=>`<div class="${i===idx?'on':''}">${icon(i)}${a}</div>`).join('')
    const linked=n===3||n===7||n===9
    const meta=linked?'Week 8 outlook':'Week 8 results'
    return `<div class="fp s${n}${wide?' wide':''}">
      <header><i>${icon(1)}</i><h2>${wide?'Fantasy Punting':labels[n-1]}</h2>${wide?'<span>North Division &nbsp; / &nbsp; '+labels[n-1]+'</span>':''}<b>Week 8 &nbsp;⌄ &nbsp; &nbsp; •••</b></header>
      <div class="layout"><nav>${menu}</nav><main><div class="kicker"><span>${wide?labels[n-1]:'NORTH DIVISION'}</span><span>2026 SEASON</span></div><section>${story(n)}</section></main>
      ${wide?`<aside>${team(0,meta)}${tag('Starting lineup',linked?'Projected':'Points')}${players.map(p=>row(p,1,linked?p[4]:p[2])).join('')}${tag('Total','26.40')}<div class="next">Week 9 &nbsp; → &nbsp; vs South Side</div></aside>`:''}</div></div>`
  }
  const css=`
.fp{font:14px/1.35 "DM Sans",sans-serif;letter-spacing:-.012em;font-variant-numeric:tabular-nums;background:#0c131e;color:#f3f6fe;height:740px;--lime:#c3f96a;--mint:#62dfc6;--blue:#84b6ff;--rule:#263449;--muted:#a6b3c7}
header,.team,.row,.line,.tag,.board,nav,nav div,.kicker,.stats{display:flex;align-items:center}
header{height:57px;background:#0e1622;padding:0 16px;gap:10px;border-bottom:1px solid var(--rule)}
i{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;background:var(--lime);color:#0c131e;transform:rotate(-7deg)}
h2{font-size:19px;letter-spacing:-.04em;font-weight:800}header b{font-size:13px;margin-left:auto}header span{margin-left:45px;color:var(--muted)}
.layout{display:flex;flex-direction:column-reverse;height:683px;justify-content:space-between}
nav{height:63px;background:#111c2c;color:var(--muted);border-top:1px solid var(--rule);font-size:11.5px;font-weight:650;justify-content:space-around}
nav div{flex-direction:column;width:20%;gap:5px}.on,.tag b,.line b{color:var(--lime)}
main{padding:0 16px}.kicker{height:46px;font-size:11px;letter-spacing:.12em;color:#a6b3c7;font-weight:700}
.kicker,.line,.tag{justify-content:space-between}section{border-radius:13px;border:1px solid var(--rule);padding:18px;background:linear-gradient(150deg,#17263b,#101b2c 60%);height:554px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.team{gap:11px}.team svg{width:64px}.team h2{font-size:21px}.team small{letter-spacing:.09em;font-weight:700;text-transform:uppercase}
.tag,.line{font-size:12px;min-height:32px;font-weight:600;color:#c0cde0}
.row{border-top:1px solid var(--rule);min-height:60px;gap:12px}
mark{background:#223349;border:1px solid #38526f;color:#d2e4fb;border-radius:6px;min-width:35px;padding:7px 0;text-align:center;font-size:11px;font-weight:800}
small{display:block;font-size:11.5px;color:var(--muted);font-weight:550}
.row strong{margin-left:auto;font-size:19px;color:var(--blue)}.row b{font-size:15px}.row small{margin-top:2px}
h1{font:700 38px/1 "Barlow Condensed";letter-spacing:-.015em;text-transform:uppercase}
p{color:#bfcde1;font-size:15px;line-height:1.45}
.note,.swap{background:#1b314c;padding:16px;border-radius:10px;font-size:15px;line-height:1.45}.note small,.swap>small{font-weight:800;font-size:11px;color:#9dc8ff;margin-bottom:9px}.note .line{margin-top:8px}
.award{text-align:center;background:repeating-conic-gradient(from 8deg at 50% 35%,#ffcf7410 0deg 9deg,transparent 9deg 18deg);padding:12px 0 23px;border-radius:12px}.award small{color:#ffda93;letter-spacing:.08em;font-weight:750}.award h1{margin:10px 0}.award svg{filter:drop-shadow(0 5px 15px #0007)}
.stats{gap:6px}.stats>div{background:#1b2b40;border-radius:9px;flex:1;text-align:center;padding:10px 0}
.stats strong,.board strong,.game b,.radar strong{font:700 28px/1.05 "Barlow Condensed";letter-spacing:-.015em}.stats small{margin-top:6px}
.time{background:repeating-linear-gradient(90deg,#809ace24 0 1px,transparent 1px 25%);display:grid;gap:8px}.time .line{font-size:11px}.lane span{display:block;padding:9px 6px;text-align:center;font-weight:800;background:var(--blue);color:#0c131e;border-radius:5px;font-size:12px}
.board{justify-content:center;gap:7px;text-align:center}.board div{flex:1;max-width:112px;font-weight:700;font-size:11px}.board small{font-weight:750;font-size:10px}.board strong{font-size:34px}.s4 .board{gap:13px}.s4 .board strong{font-size:57px}.game{border-top:1px solid var(--rule);padding:10px 0}.game b{font-size:23px;color:white}em{font-style:normal;color:var(--mint);font-size:16px}
.swap>b{font-size:25px;display:block;text-align:center;color:var(--lime)}
.field,.graph{display:block;max-height:236px;border-radius:9px}.graph{max-height:168px}
.radar{height:193px;display:grid;place-items:center;text-align:center;background:conic-gradient(from 20deg,#b4fe6538,transparent 24%),repeating-radial-gradient(circle,#27423f 0 1px,transparent 2px 28px),#10262b;border-radius:12px}.radar strong{font-size:58px;color:var(--lime)}.radar small{font-size:13px;color:white}
.s10 section{padding:0}.print{height:100%;padding:18px;color:#0d233d;background:#f6e8c9;display:flex;flex-direction:column;justify-content:space-between}.print>small{border-block:2px solid;padding:6px 0;font-size:11px;font-weight:850;text-align:center;letter-spacing:.1em;color:inherit}.print h1{font-size:56px;line-height:.86;letter-spacing:-.03em}.poster{height:176px;position:relative;overflow:hidden;background:radial-gradient(circle at 65% 75%,#ffdb8a 0 32%,transparent 32.4%),repeating-linear-gradient(115deg,transparent 0 5px,#ffffff21 5px 7px),#f57448}.poster svg{height:99%;transform:rotate(-12deg);filter:drop-shadow(-6px 7px #112c4a)}.print h2{font-size:22px}.print p{font-size:14px;color:inherit}.print .line{border-top:2px solid #112c4a}.print b{color:#112c4a}
.wide .layout{flex-direction:row;justify-content:normal;gap:28px}.wide header{padding:0 24px}.wide nav{padding:34px 14px;width:190px;align-self:stretch;height:auto;flex-direction:column;justify-content:start;gap:6px;border-right:1px solid var(--rule);font-size:14px}.wide nav div{padding:14px 13px;width:100%;flex-direction:row;gap:12px}.wide .on{background:#26352d;border-radius:8px}.wide main{width:547px;padding:0}.wide .kicker{height:77px}.wide .kicker span:first-child{font-size:25px;letter-spacing:-.04em;font-weight:800;color:white}.wide section{padding:24px 30px;height:575px}.wide aside{padding:20px;margin:77px 28px 31px 0;flex:1;border:1px solid var(--rule);border-radius:12px;background:#121d2c}.wide aside .tag{height:62px}.wide aside .row{height:73px}.next{border-top:1px solid var(--rule);color:var(--muted);padding-top:21px}.wide.s10 section{padding:0}.wide .print{padding:18px 26px}.wide .poster{height:205px}.wide h1{font-size:43px}.wide .print h1{font-size:63px}
`
  return {render,css,pick:6,items}
})()
