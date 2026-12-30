// Shared map actions, including desktop shortcuts, scale and a local wallpaper export.
;(()=>{
 const body=document.body,head=document.querySelector('header')
 const flip=(id,open)=>$(id).setAttribute('aria-expanded',String(open))
 const browse=open=>{head.classList.toggle('open',open);flip('browse',open)}
 const climate=open=>{body.classList.toggle('climateOpen',open);flip('climate',open)}
 function closeMenus(){
  browse(false);climate(false);$('keyList').hidden=true
 }
 $('browse').onclick=()=>browse(!head.classList.contains('open'))
 $('keys').onclick=()=>{$('keyList').hidden=!$('keyList').hidden}
 $('climate').onclick=()=>climate(!body.classList.contains('climateOpen'))
 document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('header')){browse(false);$('results').replaceChildren()}
  if(!e.target.closest('aside,#climate'))climate(false)
  if(!e.target.closest('#keys,#keyList'))$('keyList').hidden=true
 })
 head.querySelectorAll('.zones button').forEach(b=>b.addEventListener('click',closeMenus))
 document.querySelector('aside').addEventListener('click',e=>{if(e.target.closest('#help,#seasonLinks'))closeMenus()})
 function inform(){
  $('seasonName').textContent=$('season').selectedOptions[0].textContent
  $('timeName').textContent=(body.classList.contains('dark')?'☾  ':'☀  ')+$('clock').textContent
 }
 new MutationObserver(inform).observe($('clock'),{childList:true,subtree:true,characterData:true})
 $('season').addEventListener('change',inform);inform()
 window.frameScale=s=>{
  body.classList.toggle('overview',zoom<=1.6)
  const metres=[1,2,5,10,20,50,100,200,500,1000].filter(x=>x*s<118).pop()||1
  const line=$('scaleBar')
  if(line.dataset.s===String(s))return
  line.dataset.s=s;line.textContent=metres+' m';line.style.width=metres*s+'px'
 }
 const turn=dx=>{if(groundView)groundView.yaw+=dx;else angle+=dx;update()}
 for(const [from,to] of [['fit','home'],['zoomIn','plus'],['zoomOut','minus'],['phoneNorth','north']])$(from).onclick=()=>$(to).click()
 $('ccw').onclick=()=>turn(-Math.PI/12);$('cw').onclick=()=>turn(Math.PI/12)
 $('clean').textContent='沉浸';$('landmark').textContent='地标'
 $('gates').title='按校门定位'
 $('full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{info('当前窗口不支持全屏，可使用浏览器的全屏菜单。')}
 }
 document.addEventListener('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'退出':'全屏'})
 // Re-render at the current aspect ratio. The WebGL buffer need not be retained between frames.
 function wallpaper(){
  const pad=document.createElement('canvas'),g=pad.getContext('2d')
  const w=pad.width=el.width,h=pad.height=el.height
  const grad=g.createLinearGradient(0,0,0,h),dark=body.classList.contains('dark')
  grad.addColorStop(0,dark?'#0c1729':groundView?'#9bc4df':'#dae7dc')
  grad.addColorStop(.58,dark?'#253749':groundView?'#e9eff3':'#f0f1df')
  grad.addColorStop(1,dark?'#152337':'#cddfcf')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  draw();g.drawImage(el,0,0)
  if(!$('weather').hidden)g.drawImage(weatherLayer,0,0,w,h)
  g.font=Math.max(11,Math.round(w/120))+'px system-ui'
  g.textAlign='right';g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=5
  g.fillText('南林漫游  ·  新庄校区   © OpenStreetMap contributors  ·  Esri',w-20,h-17)
  pad.toBlob(blob=>{
   if(!blob)return
   const a=document.createElement('a')
   a.href=URL.createObjectURL(blob);a.download='南林漫游-'+(active?.n||'新庄校区')+'-'+$('clock').textContent.replace(':','')+'.png'
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  })
 }
 $('saveView').onclick=wallpaper
 const actions={q:()=>turn(-.12),e:()=>turn(.12),arrowleft:()=>turn(-.12),arrowright:()=>turn(.12),
  '0':'home',l:'tag',h:()=>clean(!body.classList.contains('clean')),f:'full',p:wallpaper,
  '=':'plus','+':'plus','-':'minus',n:()=>{leaveStreet();$('north').click()},
  '/':()=>{clean(false);$('q').focus();$('q').select()}}
 addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeMenus();$('results').replaceChildren();return}
  if(e.ctrlKey||e.metaKey||e.altKey||editing||document.querySelector('dialog[open]')||e.target.closest('input,select,textarea,[contenteditable]'))return
  const k=e.key.toLowerCase(),op=actions[k]
  if(op){e.preventDefault();if(e.repeat&&!['q','e','arrowleft','arrowright','=','+','-'].includes(k))return
   if(typeof op==='function')op();else $(op).click();return}
  if(!groundView&&['w','a','s','d'].includes(k)){
   const dx=((k==='d')-(k==='a'))*38/scale,dz=((k==='s')-(k==='w'))*38/(Math.sin(elev)*scale)
   X+=dx*Math.cos(angle)+dz*Math.sin(angle);Z+=dz*Math.cos(angle)-dx*Math.sin(angle);update()
  }
 })
 if(!location.hash&&innerWidth>760)cityView(true)
})()
