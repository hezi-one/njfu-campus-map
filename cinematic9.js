/* V9 Cinematic Fly-to: camera and UI only. All V8 scene/material sources stay intact. */
;(()=>{
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t
 const smooth=t=>t*t*(3-2*t), shortest=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
 const capture=()=>({x:X,z:Z,y:aimY,a:angle,e:elev,q:zoom})
 function apply(p){X=p.x;Z=p.z;aimY=p.y;angle=p.a;elev=p.e;zoom=p.q}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let run=null,slot=0,exact=0,selecting=0,subject=null,side=0,primary=null,fitActive=false,lastTarget=null
 const originalFocus=focusPlace,originalView=setLandmarkView,originalStreet=startStreet,originalHome=$('home').onclick
 const originalInfo=info, originalAlign=window.alignAir8, originalMark=mark
 const cache=new WeakMap()
 const body=document.body
 function visualStatus(message=''){
  const hint=$('cinematicStatus')
  if(hint){hint.textContent=message||'自由调整镜头';hint.hidden=!message}
  body.classList.toggle('cinematic-flying',!!run)
  body.classList.toggle('cinematic-focus',!!subject&&!groundView)
 }
 function stop(manual=false){
  if(run){run=null}
  if(manual)fitActive=false
  visualStatus()
 }
 function fly(to,{overview=false}={}){
  stop()
  const from=capture(),distance=Math.hypot(to.x-from.x,to.z-from.z),da=shortest(from.a,to.a)
  to={...to,a:from.a+da}
  lastTarget={...to}
  const ratio=Math.abs(Math.log(Math.max(.01,to.q)/Math.max(.01,from.q)))
  const duration=clamp(740+distance*1.38+Math.abs(da)*272+ratio*230,800,2550)
  if(reduced.matches||distance<.02&&ratio<.001&&Math.abs(da)<.001&&Math.abs(to.e-from.e)<.001&&Math.abs(to.y-from.y)<.01){
   apply(to);update();visualStatus();return
  }
  // A lateral curve (world units), a wider mid-flight orthographic frustum
  // and a slightly raised view reveal the context on long transfers.
  const bend=smooth(clamp((distance-85)/230,0,1))
  const arc=bend*Math.min(84,distance*.12)
  const direction=da<-.05?-1:1
  const nx=distance>0?-(to.z-from.z)/distance*direction:0
  const nz=distance>0?(to.x-from.x)/distance*direction:0
  // A quadratic in log scale can have at most one pullback. Avoid
  // reversing the zoom on flights that already start at overview scale.
  const logA=Math.log(from.q),logB=Math.log(to.q)
  const low=Math.min(logA,logB),extra=clamp(low-Math.log(Math.max(.9,510/Math.max(distance,1))),0,1.55)
  const pull=bend*extra
  const control=mix((logA+logB)/2,low-pull,clamp(pull*2,0,1))
  const lift=bend*Math.min(.19,Math.max(0,1.22-Math.max(from.e,to.e)))
  const id=++slot
  let last=null,elapsed=0,cadence=0
  run={id,from,to,duration,tick}
  visualStatus(overview?'正在返回全景':'电影镜头 · 飞行中')
  function tick(now){
   if(!run||run.id!==id)return
   // Pause across suspended tabs and absorb an occasional shader/GC stall.
   if(last!==null){
    const dt=clamp(now-last,0,40)
    if(!cadence)cadence=Math.min(dt,16.67)
    // Smooth single missed refreshes without accumulating catch-up debt.
    cadence+=.24*(dt-cadence)
    elapsed+=Math.min(dt*.45+cadence*.55,Math.max(12,cadence*1.3))
   }
   last=now
   const t=Math.min(1,elapsed/duration),u=smooth(t)
   const hump=4*u*(1-u)
   const qlog=mix(mix(logA,control,u),mix(control,logB,u),u)
   const baseE=mix(from.e,to.e,u)
   apply({x:mix(from.x,to.x,u)+nx*arc*hump,z:mix(from.z,to.z,u)+nz*arc*hump,
    y:mix(from.y,to.y,u),a:mix(from.a,to.a,u),e:clamp(baseE+lift*hump,.18,1.5707),q:Math.exp(qlog)})
   if(t===1){apply(to);run=null;visualStatus();return}
   update()
  }
  update()
 }
 window.advanceFlight9=now=>run?.tick(now)
 function bound(o){
  if(cache.has(o))return cache.get(o)
  const box=new A.Box3(),foot=[],parts=places.filter(p=>p===o||groupedPlace(p)===o)
  // Use the actual pickable modeled mesh bounds, including roof and wings.
  // Never move/scale a mesh or alter its material.
  // setFromObject updates only the selected meshes.
  for(const obj of objects){
   if(!obj.poi||!parts.includes(obj.poi))continue
   const b=new A.Box3().setFromObject(obj)
   if(!b.isEmpty()&&Number.isFinite(b.max.x)&&b.getSize(new A.Vector3()).length()<1100)box.union(b)
  }
  for(const p of parts){
   const data=p.id!=null?B[p.id]:null
   if(data){
    const top=Math.max(2,p.v.y-8,revisedHeights[p.base]||data[2]||2)
    for(const [x,z] of data[0]){
     foot.push([x,z]);box.expandByPoint(new A.Vector3(x,0,z));box.expandByPoint(new A.Vector3(x,top,z))
    }
   }
  }
  const name=o.base||o.n
  if(box.isEmpty()||!parts.some(p=>p.id!=null)){
   const records=[...G,...R].filter(r=>r[1]?.replace('（南林）','')===name)
   for(const r of records)for(const [x,z] of r[0]){
    foot.push([x,z]);box.expandByPoint(new A.Vector3(x,0,z));box.expandByPoint(new A.Vector3(x,Math.min(10,Math.max(1,o.v.y-8)),z))
   }
   if(o.city){
    const record=surroundings[0].find(r=>r[1]===name)
    if(record)for(const [x,z] of record[0]){foot.push([x,z]);box.expandByPoint(new A.Vector3(x,0,z));box.expandByPoint(new A.Vector3(x,Math.max(3,o.v.y-10),z))}
   }
  }
  const preset=looks[name]?.find(v=>Array.isArray(v))
  if(box.isEmpty()||box.getSize(new A.Vector3()).length()<3){
   const w=preset?clamp(preset[5]*.57,9,360):o.gateAngle!=null?23:16
   const y=Math.max(4,Math.min(60,o.v.y-3))
   box.expandByPoint(new A.Vector3(o.v.x-w/2,0,o.v.z-w/2))
   box.expandByPoint(new A.Vector3(o.v.x+w/2,y,o.v.z+w/2))
  }
  // Small features sometimes carry only a picking proxy; include their
  // registered landmark point without treating its label elevation as a roof.
  const center=box.getCenter(new A.Vector3()),size=box.getSize(new A.Vector3())
  const data={box,center,size,foot,preset}
  cache.set(o,data);return data
 }
 function facade(o,b){
  const name=o.base||o.n,first=looks[name]?.[0]
  let a,e=.55
  if(o.gateAngle!=null)a=o.gateAngle+.14
  else if(first?.from){
   const d=first.from.map((v,i)=>v-first.to[i])
   a=Math.atan2(d[0],d[2]);e=clamp(Math.atan2(d[1],Math.hypot(d[0],d[2]))+.36,.45,.92)
   if(/操场|球场|广场|环路/.test(name))e=Math.max(e,.83)
  }else if(Array.isArray(first)){
   a=first[3];e=clamp(first[4],.38,1.21)
  }else{
   // Longest footprint edge estimates the main facade for uncurated places.
   let edge=0,normal=angle
   for(let i=1;i<b.foot.length;i++){
    const dx=b.foot[i][0]-b.foot[i-1][0],dz=b.foot[i][1]-b.foot[i-1][1],len=Math.hypot(dx,dz)
    if(len>edge){edge=len;normal=Math.atan2(-dz,dx)}
   }
   const candidates=[normal+.26,normal-.26,normal+Math.PI+.26,normal+Math.PI-.26]
   a=candidates.reduce((best,v)=>Math.abs(shortest(angle,v))<Math.abs(shortest(angle,best))?v:best,candidates[0])
   if(b.size.y>Math.max(b.size.x,b.size.z))e=.43
  }
  return {a,e}
 }
 function safeRect(){
  const w=innerWidth,h=innerHeight,phone=w<=760&&h>w
  const panel=$('info').getBoundingClientRect()
  if(phone){
   const nav=document.querySelector('nav').getBoundingClientRect()
   const right=(nav.width&&nav.left>w*.55)?Math.max(w*.69,nav.left-8):w-14
   const top=Math.min(h*.26,Math.max(98,document.querySelector('header').getBoundingClientRect().bottom+15))
   const bottom=panel.height&&panel.top>top+90?panel.top-12:h*.66
   return {l:12,r:right,t:top,b:Math.max(top+110,bottom)}
  }
  const l=w>=900?Math.min(w*.28,Math.max(36,panel.width+42)):28
  const r=w-(w>=900?96:32),t=Math.min(h*.21,104),b=h-92
  return {l,r,t,b:Math.max(t+100,b)}
 }
 function composition(o,rotation=0){
  const b=bound(o),base=o===subject&&primary?primary:facade(o,b),a=base.a+rotation,e=base.e
  const sin=Math.sin(a),cos=Math.cos(a),se=Math.sin(e),ce=Math.cos(e)
  const right=new A.Vector3(cos,0,-sin),up=new A.Vector3(-sin*se,ce,-cos*se)
  let minU=Infinity,maxU=-Infinity,minV=Infinity,maxV=-Infinity
  for(const x of [b.box.min.x,b.box.max.x])for(const y of [b.box.min.y,b.box.max.y])for(const z of [b.box.min.z,b.box.max.z]){
   const p=new A.Vector3(x,y,z).sub(b.center),u=p.dot(right),v=p.dot(up)
   minU=Math.min(minU,u);maxU=Math.max(maxU,u);minV=Math.min(minV,v);maxV=Math.max(maxV,v)
  }
  const rect=safeRect(),w=rect.r-rect.l,h=rect.b-rect.t
  const frameScale=Math.min(innerWidth/1400,innerHeight/1210)
  const scaleFit=Math.min(w*.78/Math.max(8,maxU-minU),h*.78/Math.max(8,maxV-minV))
  const q=clamp(scaleFit/frameScale,.65,31)
  const s=q*frameScale,dx=((rect.l+rect.r)/2-innerWidth/2)/s,dy=(innerHeight/2-(rect.t+rect.b)/2)/(s*Math.max(.2,se))
  return {x:b.center.x-cos*dx+sin*dy,z:b.center.z+sin*dx+cos*dy,y:b.center.y,a,e,q}
 }
 function toggleViews(o){
  const group=document.createElement('div');group.className='cine-controls'
  const status=document.createElement('div');status.id='cinematicStatus';status.hidden=true;status.setAttribute('role','status')
  group.append(status)
  for(const [id,label,fn] of [
   ['cineAuto','电影取景',()=>{leaveStreet();subject=o;side=0;primary=primary||facade(o,bound(o));fitActive=true;clearLook();fly(composition(o))}],
   ['cineOther','另一面',()=>{leaveStreet();subject=o;primary=primary||facade(o,bound(o));side=side===0?Math.PI:0;fitActive=true;clearLook();fly(composition(o,side))}],
   ['cineHome','返回全景',()=>$('home').click()]
  ]){
   const b=document.createElement('button');b.id=id;b.type='button';b.textContent=label;b.onclick=fn;group.append(b)
  }
  const card=$('info')
  const row=card.querySelector('.row:has(.look)')
  if(row)row.before(group);else card.append(group)
 }
 function clearLook(){
  for(const b of $('info').querySelectorAll('.look'))b.setAttribute('aria-pressed','false')
 }
 mark=function(o){if(!o&&!selecting){stop(true);subject=null;primary=null;visualStatus()}return originalMark(o)}
 info=function(s){if(!selecting){stop(true);subject=null;primary=null;visualStatus()}return originalInfo(s)}
 focusPlace=function(o){
  if(!o)return
  if(exact||editing){
   stop(true);subject=null;primary=null;visualStatus()
   const result=originalFocus(o)
   if(!editing&&active&&!$('info').hidden){subject=active;side=0;primary=facade(subject,bound(subject));toggleViews(subject);visualStatus()}
   return result
  }
  stop();const from=capture()
  selecting++
  try{originalFocus(o)}finally{selecting--}
  if(!active)return
  // Existing details, image previews and matching landmark names are still
  // built by V8's original focus function. Only its initial camera is deferred.
  subject=active;side=0;fitActive=true
  toggleViews(subject);clearLook()
  apply(from);primary=facade(subject,bound(subject));fly(composition(subject))
 }
 setLandmarkView=function(o,i=0){
  if(selecting)return // initial flight uses adaptive orthographic framing
  stop(true)
  if(exact||editing){return originalView(o,i)}
  const from=capture();originalView(o,i)
  // Photo-matched perspective/ground views are intentionally exact.
  if(groundView){visualStatus();return}
  const to=capture();apply(from);subject=groupedPlace(o)
  fly(to)
 }
 startStreet=function(view){stop(true);originalStreet(view);visualStatus()}
 window.alignAir8=(...args)=>{stop(true);return originalAlign(...args)}
 $('home').onclick=function(){
  stop();const from=capture()
  originalHome()
  const to=capture();subject=null;primary=null;fitActive=false;visualStatus()
  if(selecting||exact||editing)return
  apply(from);fly(to,{overview:true})
 }
 // Preserve direct reference views and the precise cam geometry expected by
 // existing bookmarks, air-comparison stations and district shortcuts.
 const exactCall=fn=>function(...args){exact++;stop(true);try{return fn?.apply(this,args)}finally{exact--}}
 for(const b of document.querySelectorAll('[data-zone],#fromAir,#editStart,#near,#nextB,#done')){
  b.onclick=exactCall(b.onclick)
 }
 removeEventListener('hashchange',visitBookmark)
 addEventListener('hashchange',()=>{
  let value='';try{value=decodeURIComponent(location.hash.slice(1))}catch{}
  if(/@\d+/.test(value)||value.startsWith('航拍'))exactCall(visitBookmark)()
  else visitBookmark()
 })
 for(const id of ['north','phoneNorth','tilt','pan','orbit','plus','minus','zoomIn','zoomOut','ccw','cw','backMap','editStart','near','nextB','done','airOpen']){
  $(id)?.addEventListener('click',()=>stop(true),true)
 }
 el.addEventListener('pointerdown',()=>stop(true),{capture:true,passive:true})
 el.addEventListener('wheel',()=>stop(true),{capture:true,passive:true})
 addEventListener('keydown',e=>{
  if(e.key==='Escape'){stop(true);return}
  if(e.target.closest?.('input,select,textarea,[contenteditable]'))return
  if(['Escape','w','a','s','d','q','e','n','+','-','=','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key.length===1?e.key.toLowerCase():e.key))stop(true)
 },true)
 $('info').addEventListener('click',e=>{if(e.target.closest('button[aria-label="关闭地点详情"]')){stop(true);subject=null;primary=null;visualStatus()}},true)
 // Resize/orientation updates automatic framing; no interference after manual
 // pan, zoom or rotation. Respect reduced-motion preferences.
 let resizeTimer=0
 addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{
  if(fitActive&&subject&&!groundView&&!$('info').hidden){stop();fly(composition(subject,side))}
 },140)})
 if(active&&!editing&&!$('info').hidden&&!$('cineAuto')){
  subject=active;side=0;primary=facade(subject,bound(subject));toggleViews(subject);visualStatus()
 }
 // Read-only diagnostics for regression testing, no external traffic.
 window.cinematicFlyTo={state:()=>({...capture(),flying:!!run,subject:subject?.n||null,side,fitActive,ground:!!groundView,orthographic:cam.isOrthographicCamera,target:lastTarget,duration:run?.duration||0}),
  frame:name=>{const o=places.find(p=>p.n===name&&groupedPlace(p)===p);if(!o)return null;const b=bound(o);return {target:composition(o),box:{min:b.box.min.toArray(),max:b.box.max.toArray()},size:b.size.toArray()}}
 }
})()
