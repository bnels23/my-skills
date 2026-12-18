import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'
const root=dirname(fileURLToPath(import.meta.url))
const read=name=>readFileSync(join(root,'src',name),'utf8')
const encode=name=>readFileSync(join(root,'src/fonts',name+'.woff2')).toString('base64')
const fonts=[['Inter','inter'],['DM Sans','dm-sans'],['Barlow Condensed','barlow-condensed']].map(([name,f])=>
  `@font-face{font-family:"${name}";font-weight:${f.startsWith('barlow')?'700':'100 900'};src:url(data:font/woff2;base64,${encode(f)}) format('woff2')}`).join('\n')
const notices=['inter-LICENSE.txt','LICENSES.txt'].map(f=>read('fonts/'+f)).join('\n')
const source=['helmet','lm-new','lm-improve','fp-new','fp-improve','screens'].map(f=>read(f+'.js')).join('\n;\n')
const build=(page)=>read(page+'.html').replace('/* FONTS */',()=>fonts).replace('<!-- NOTICES -->',()=>'<script type="text/plain" id="licenses">'+notices+'</script>').replace('/* SCREENS */',()=>source)
mkdirSync(join(root,'../docs'),{recursive:true})
writeFileSync(join(root,'../docs/index.html'),build('gallery'))
