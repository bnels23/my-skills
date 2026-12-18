const groups=[
  {app:'LineMint',mode:'Mockup',id:'linemint-mockup',...window.LMNEW},
  {app:'LineMint',mode:'Improve',id:'linemint-improve',...window.LMIMPROVE},
  {app:'FantasyPunting',mode:'Mockup',id:'fantasypunting-mockup',...window.FPNEW},
  {app:'FantasyPunting',mode:'Improve',id:'fantasypunting-improve',...window.FPIMPROVE}
]
const number=n=>String(n).padStart(2,'0')
const level=n=>!n?'Original':n<3?'Simple':n<6?'Substantial':n<9?'Distinctive':'Incredible'
function mount(host,g,n,wide){
  const width=wide?1140:390
  const group=groups[g]
  const shadow=host.shadowRoot||host.attachShadow({mode:'open'})
  shadow.innerHTML='<style>:host{display:block;overflow:hidden;position:relative}*,:before,:after{box-sizing:border-box}h1,h2,h3,h4,p{margin:0}.shot{position:absolute;inset:0;overflow:hidden;transform-origin:top left;width:'+width+'px;height:740px;font:14px Inter,Arial,sans-serif;line-height:1.3;text-align:left;letter-spacing:normal;color:#182321}'+group.css+'</style><div class="shot" inert>'+group.render(n,wide)+'</div>'
  host.style.aspectRatio=width+'/740'
  host.setAttribute('aria-label',group.app+' '+(n?group.items[n-1].title:'Original')+' '+(wide?'desktop':'phone')+' mockup')
  host.setAttribute('role','img')
  host.dataset.width=width
  fit(host)
  observer.observe(host)
}
const fit=host=>{host.shadowRoot.querySelector('.shot').style.transform='scale('+(host.getBoundingClientRect().width/Number(host.dataset.width))+')'}
const observer=new ResizeObserver(entries=>entries.forEach(e=>fit(e.target)))
