(() => {
  let seq=0
  window.helmet=side=>{
    const id='hat'+(++seq),blue=!side
    return `<svg width="100%" viewBox="0 0 130 112" fill="none" aria-hidden="true" style="display:block"><defs>
      <linearGradient id="${id}" x2="0.26" y2="1"><stop stop-color="${blue?'#b9e4ff':'#a5ffde'}"/><stop offset=".35" stop-color="${blue?'#5299ff':'#3ce3c7'}"/><stop offset=".84" stop-color="${blue?'#2146bb':'#008078'}"/><stop offset="1" stop-color="#081638"/></linearGradient></defs>
      <g transform="${side?'translate(130) scale(-1 1)':''}"><path fill="#071428" d="M18 73L40 89L77 94 90 57 102 46 88 21 23 23Z"/>
      <path d="M12 73C-1 48 9 8 51 5C84 2 99 23 103 43L73 51Q69 63 82 77L74 89L51 87 36 77Z" fill="url(#${id})" stroke="#bfd8f9" stroke-width="1.3"/>
      <path d="M48 7Q83 5 95 44L87 46Q75 10 48 7" fill="white"/><path d="M15 39Q25 13 50 11Q34 16 15 39" fill="#fff" opacity=".63"/>
      <text transform="${side?'translate(87 0) scale(-1 1)':''} rotate(-9 42 48)" x="42" y="59" font-family="Arial" font-size="39" font-weight="1000" font-style="italic" fill="#fff" stroke="#10264a" stroke-width="3.7" paint-order="stroke" text-anchor="middle">${side?'W':'B'}</text>
      <circle cx="60" cy="71" r="6" stroke="#c4daef" fill="#0a182b"/><path d="M79 51l23-6M75 62L119 68Q125 68 123 78L117 102 85 94 66 78M78 66l15 19 26 6M92 65l-4 29M108 68l-4 30M84 78l39 3" stroke="#e0eafa" stroke-width="3.7" stroke-linejoin="round"/></g></svg>`
  }
})()
