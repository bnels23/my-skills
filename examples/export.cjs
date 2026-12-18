const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
;(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge'})
  try{
    const p=await browser.newPage({viewport:{width:1700,height:870},deviceScaleFactor:1})
    await p.goto(pathToFileURL(resolve('docs/index.html')).href)
    await p.evaluate(async()=>{
      await document.fonts.ready
      document.body.innerHTML='<main style="display:flex;gap:26px;padding:24px 30px"></main>'
      const chosen=[6,10,6,6]
      groups.forEach((group,g)=>{
        const section=document.createElement('section')
        section.innerHTML=`<div style="font-size:18px;letter-spacing:.035em;color:#61636a;font-weight:550">${group.app} &nbsp; / &nbsp; ${group.mode}</div><h2 style="font-size:24px;letter-spacing:-.035em;margin:4px 0 16px">${number(chosen[g])} · ${group.items[chosen[g]-1].title}</h2><div class="view" style="width:390px"></div>`
        document.querySelector('main').append(section)
        mount(section.querySelector('.view'),g,chosen[g],false)
      })
      await document.fonts.ready
    })
    await p.screenshot({path:'examples/preview.png'})
    await p.setViewportSize({width:1400,height:900})
    for(let g=0;g<4;g++)for(const wide of [false,true]){
      const name=await p.evaluate(async({g,wide})=>{
        document.body.innerHTML='<div style="padding:22px 26px;font-size:25px;font-weight:700;letter-spacing:-.04em">'+groups[g].app+' &nbsp; / &nbsp; Gradient '+groups[g].mode+' &nbsp; · &nbsp; '+(wide?'Desktop':'Phone')+'</div><main style="display:grid;align-items:start;gap:22px;padding:0 26px 24px;grid-template-columns:repeat('+(wide?2:5)+',1fr)"></main>'
        groups[g].items.forEach((t,i)=>{
          const card=document.createElement('section')
          card.innerHTML=`<div class="view"></div><div style="margin-top:9px;font-size:17px;font-weight:640;letter-spacing:-.03em">${number(i+1)} · ${t.title}</div>`
          document.querySelector('main').append(card)
          mount(card.firstChild,g,i+1,wide)
        })
        await document.fonts.ready
        return groups[g].id+(wide?'-desktop':'-phone')
      },{g,wide})
      await p.screenshot({path:'docs/'+name+'.png',fullPage:true})
    }
  }finally{await browser.close()}
})()
