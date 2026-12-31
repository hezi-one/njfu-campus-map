// Small-screen and desktop controls share the existing map actions.
;(()=>{
 const body=document.body,nav=document.querySelector('nav'),header=document.querySelector('header')
 const desk=matchMedia('(min-width:761px)'),coarse=matchMedia('(pointer:coarse)')
 const paths={
  zoomIn:'M4 12h16M12 4v16',zoomOut:'M4 12h16',
  fit:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  landmark:'M3 20h18M5 20V9h14v11M3 9l9-6 9 6M9 20v-7h6v7M7 5V3',
  gates:'M3 20h18M5 20V6m14 14V6M3 6h18M7 3h10M8 20v-7a4 4 0 0 1 8 0v7',
  full:'M3.5 9V4h5M15.5 4h5v5M20.5 15v5h-5M8.5 20h-5v-5',
  clean:'M2 12c4.8-9 15.2-9 20 0-4.8 9-15.2 9-20 0ZM15.3 12a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 0 1 6.6 0Z',
  moreTools:'M3 5h4m4.5 0H21M7 5a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 0 0-4.4 0ZM3 12h10m4.5 0H21M13 12a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 0 0-4.4 0ZM3 19h2m4.5 0H21M5 19a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 0 0-4.4 0Z',
  ccw:'M4 10a8 8 0 1 1 .6 6M4 4v6h6',
  cw:'M20 10a8 8 0 1 0-.6 6M20 4v6h-6',
  pan:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3',
  orbit:'M5.4 7a7.8 7.8 0 1 1-.3 9.6M7.3 5.6C3.2 6.6 1 8.4 1 10.5c0 2.4 5.5 4.7 11.2 4.7 6.1 0 10.7-1.9 10.7-4.7 0-1.6-1.9-2.4-3.4-2.9M4.2 4.3l3.8 1.2L6 9',
  tilt:'m12 3 10 5.7-10 5.7L2 8.7 12 3Zm-10 10 10 5.7 10-5.7M2 17l10 5 10-5',
  tag:'M6 4h12q3 0 3 3v8q0 3-3 3h-3l-3 3-3-3H6q-3 0-3-3V7q0-3 3-3ZM7 9h10m-10 4h6',
  saveView:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 16l5-5 5 5 3-3 5 5M16 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z',
  airOpen:'m2 11 19-8-8 18-2.2-7.9L2 11Zm9 2 10-10',
  keys:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM5.5 9h.5m3 0h.5m3 0h.5m3 0h.5M6 12h.5m3 0h.5m3 0h.5m3 0h.5M8 15.5h8',
  leaf:'M4 17C1 10 7 5 20 3c.9 9.8-4 17.4-13 15M3 21l12-12M6.8 17l1-6.2M10.3 13.7l5.2-.45',
  search:'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM14.7 14.5l5.8 5.9'
 }
 const asset=path=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="'+path+'"/></svg>')+'")'
 const names={
  zoomIn:'放大  +',zoomOut:'缩小  −',fit:'全校视角  0',landmark:'建筑与景点',gates:'校门定位',full:'全屏  F',clean:'沉浸模式  H',moreTools:'更多工具',
  ccw:'向左旋转  Q',cw:'向右旋转  E',pan:'平移地图',orbit:'旋转地图',tilt:'垂直俯视',tag:'地点标注  L',north:'回到正北  N',
  airOpen:modelOnly8?'空中漫游':'航拍对照',keys:'查看键位',saveView:'保存壁纸  P'
 }
 const tip=document.createElement('div')
 tip.id='controlTip8';tip.hidden=true;tip.setAttribute('aria-hidden','true')
 body.append(tip)
 function tipShow(btn){
  if(!desk.matches||coarse.matches||body.classList.contains('clean'))return
  const box=btn.getBoundingClientRect()
  tip.textContent=btn.getAttribute('aria-label')
  tip.hidden=false
  let left=box.x+(box.width-tip.offsetWidth)/2,top=box.top-36
  if(nav.contains(btn)){left=box.left-11-tip.offsetWidth;top=box.y+(box.height-tip.offsetHeight)/2}
  if(top<8)top=box.bottom+9
  tip.style.left=Math.min(innerWidth-tip.offsetWidth-10,Math.max(8,left))+'px'
  tip.style.top=top+'px'
 }
 function hideTip(){tip.hidden=true}
 for(const [id,name] of Object.entries(names)){
  const btn=$(id)
  btn.setAttribute('aria-label',name)
  btn.removeAttribute('title')
  if(paths[id]){btn.style.setProperty('--symbol',asset(paths[id]));btn.classList.add('glyph8')}
  btn.addEventListener('mouseenter',()=>tipShow(btn))
  btn.addEventListener('focus',()=>{if(btn.matches(':focus-visible'))tipShow(btn)})
  for(const ev of ['mouseleave','blur','click'])btn.addEventListener(ev,hideTip)
 }
 $('airOpen').setAttribute('aria-haspopup','dialog')
 $('keys').setAttribute('aria-controls','keyList')
 $('keys').innerHTML='<span>键位</span><i></i>'
 $('keyList').innerHTML=[
  ['拖动','平移'],['滚轮','缩放'],['Q E','旋转'],['N','回正'],['单击建筑','详情'],
  ['0','复位'],['L','标注'],['H','沉浸'],['F','全屏'],['P','壁纸'],['/','搜索']
 ].map(([k,v])=>'<span><kbd>'+k+'</kbd>'+v+'</span>').join('')
 const btnAir=$('airOpen')
 function adapt(){
  hideTip()
  if(desk.matches){
   $('captureTools').insertBefore(btnAir,$('saveView'))
   btnAir.textContent=modelOnly8?'空中漫游':'航拍对照'
  }else{
   nav.insertBefore(btnAir,$('gates'))
   btnAir.textContent='航拍'
  }
 }
 adapt()
 desk.addEventListener('change',adapt)
 header.style.setProperty('--leaf',asset(paths.leaf))
 header.style.setProperty('--lens',asset(paths.search))
 $('north').innerHTML='<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19.3" fill="#fff1" stroke="#ffffff32"/><path fill="#ff9468" d="M20 7 13.3 22 20 19 26.7 22Z"/><path fill="#ebece3" d="M20 33 13.3 22 20 19 26.7 22Z"/><text x="20" y="6.8" fill="#ffb391" font-family="sans-serif" font-size="6.7" font-weight="700" text-anchor="middle">N</text></svg>'
 $('browse').setAttribute('aria-label',modelOnly8?'展开分区':'展开分区和相册')
 $('q').setAttribute('placeholder','搜地点')
 function inform(){
  for(const id of ['pan','orbit','tag'])$(id).setAttribute('aria-pressed',String($(id).classList.contains('on')))
  $('keys').setAttribute('aria-expanded',String(!$('keyList').hidden))
  $('tilt').setAttribute('aria-label',$('tilt').textContent==='俯视'?'垂直俯视':'回到立体视角')
  $('moreTools').setAttribute('aria-label',$('moreTools').textContent)
  $('full').setAttribute('aria-label',document.fullscreenElement?'退出全屏  F':'全屏  F')
  $('tilt').classList.toggle('on',$('tilt').textContent==='立体')
 }
 const sync=new MutationObserver(inform)
 for(const id of ['tag','orbit','pan'])sync.observe($(id),{attributes:true,attributeFilter:['class']})
 for(const id of ['full','tilt','moreTools'])sync.observe($(id),{childList:true})
 sync.observe($('keyList'),{attributes:true,attributeFilter:['hidden']})
 inform()
 addEventListener('resize',hideTip)
 addEventListener('blur',hideTip)
 nav.addEventListener('scroll',hideTip)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()})
})()
