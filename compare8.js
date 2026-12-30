// A separate camera inspects the actual scene, so a comparison never changes
// the user's orbit, environment, selected place or zoom until "地图定位".
let openFlight8
const modelOnly8=true
function flightButton8(o){
 const name=o.base||o.n
 const relevant=frameIndex8.filter(r=>name in r.views)
 if(!relevant.length)return
 const b=document.createElement('button')
 b.className='compareHere'
 b.textContent=modelOnly8?'空中看这里  ·  '+relevant.length+' 个视角':'航拍对照  ·  '+relevant.length+' 帧'
 b.onclick=()=>{
  const i=Array.from(document.querySelectorAll('#info .look')).findIndex(btn=>btn.getAttribute('aria-pressed')==='true')
  openFlight8(name,Math.max(0,relevant.findIndex(r=>r.views[name]===i)))
 }
 $('info').append(b)
}
window.alignAir8=(yaw,pitch,width)=>{
 angle=yaw;elev=pitch
 zoom=Math.min(31,Math.min(innerWidth*.96,innerHeight*1.62)/width/Math.min(innerWidth/1400,innerHeight/1210))
}
function initFlight8(){
 const dialog=$('pair8'),frame=$('airFrame'),canvas=$('pairModel'),g=canvas.getContext('2d')
 const filter=$('airFilter'),film=$('pairFilm')
 if(modelOnly8){
  document.body.classList.add('modelOnly8')
  $('airTitle').textContent='空中漫游'
  $('airOpen').textContent='航拍'
  $('airOpen').title='空中漫游'
  $('airClose').setAttribute('aria-label','关闭空中漫游')
  $('airPrev').title='上个视角'
  $('airNext').title='下个视角'
  for(let n of ['airPrev','airNext'])$(n).setAttribute('aria-label',$(n).title)
  frame.closest('figure').hidden=true
 }
 const byName=new Map()
 let list=[],at=0,key='',station=0,view=null,target,modelCam,angle=0,tilt=0,factor=1
 let pending=0,buf=null,pixels=null,flip=null,start=null
 for(const r of frameIndex8)for(const name of Object.keys(r.views)){
  if(!byName.has(name))byName.set(name,[])
  byName.get(name).push(r)
 }
 filter.replaceChildren(new Option('全部地点',''),...[...byName].map(([name,rows])=>new Option(labelText(name)+'  ·  '+rows.length,name)))
 function drawPair(){
  pending=0
  if(!dialog.open||!view)return
  const w=innerWidth>760?1120:704,h=Math.round(w*.5625)
  if(!buf||w!==buf.width){
   buf?.dispose()
   buf=new A.WebGLRenderTarget(w,h,{samples:Math.min(2,renderer.capabilities.maxSamples),depthBuffer:true})
   buf.texture.colorSpace=A.SRGBColorSpace
   pixels=new Uint8Array(w*h*4)
   canvas.width=w;canvas.height=h
   flip=document.createElement('canvas');flip.width=w;flip.height=h
  }
  const [cx,cy,cz]=target
  if(view.from){
   modelCam=new A.PerspectiveCamera(clamp(2*Math.atan(Math.tan(view.fov*Math.PI/360)/factor)*180/Math.PI,12,97),w/h,.28,2800)
  }else{
   const width=view[5]*1.08/factor,depth=width*h/w
   modelCam=new A.OrthographicCamera(-width*.5,width*.5,depth*.5,-depth*.5,1,6000)
  }
  const length=view.from?Math.hypot(...view.from.map((q,i)=>q-target[i])):2200
  modelCam.position.set(cx+length*Math.sin(angle)*Math.cos(tilt),cy+length*Math.sin(tilt),cz+length*Math.cos(angle)*Math.cos(tilt))
  modelCam.lookAt(cx,cy,cz)
  modelCam.updateProjectionMatrix();modelCam.updateMatrixWorld()
  const prev=renderer.getRenderTarget(),bg=scene.background
  try{
   scene.background=new A.Color(lightPhase.value<.36?0x152133:0xb4cddb)
   renderer.setRenderTarget(buf)
   if(waterView)waterView(modelCam)
   outside?.tone?.(5)
   renderer.render(scene,modelCam)
   renderer.readRenderTargetPixels(buf,0,0,w,h,pixels)
   flip.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels.buffer),w,h),0,0)
   g.setTransform(1,0,0,-1,0,h)
   g.drawImage(flip,0,0)
  }finally{
   renderer.setRenderTarget(prev);scene.background=bg
   outside?.tone?.(groundView?9:zoom)
  }
 }
 const clamp=(x,min,max)=>Math.min(max,Math.max(min,x))
 function queue(){if(!pending)pending=requestAnimationFrame(drawPair)}
 function reset(){
  factor=1
  if(view.from){
   target=view.to
   let [x,y,z]=view.from.map((n,i)=>n-target[i])
   angle=Math.atan2(x,z);tilt=Math.atan2(y,Math.hypot(x,z))
  }else{
   const [x,z,y,a,e]=view
   angle=a;tilt=e;target=[x,y,z]
  }
  queue()
 }
 function show(i){
  if(!list.length)return
  at=(i+list.length)%list.length
  const r=list[at]
  key=filter.value||Object.keys(r.views)[0]
  station=r.views[key]
  view=flightView8(r,key)||looks[key][station]
  $('airCount').textContent=String(at+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0')
  $('pairTitle').textContent=labelText(key)+' · '+(modelOnly8?r.name:specialTitles[key]?.[station]||'全貌')
  $('airPrev').disabled=$('airNext').disabled=list.length===1
  for(const [j,b] of Array.from(film.children).entries())b.setAttribute('aria-pressed',at===j)
  const btn=film.children[at]
  film.scrollLeft=btn.offsetLeft+btn.offsetWidth/2-film.clientWidth/2
  reset()
 }
 function select(i=0){
  list=byName.get(filter.value)||frameIndex8
  film.replaceChildren(...list.map((r,j)=>{
   const b=document.createElement('button')
   if(modelOnly8){
    const p=labelText(filter.value||Object.keys(r.views)[0])
    b.title=p+' · '+r.name
    const index=document.createElement('small')
    index.textContent=String(j+1).padStart(2,'0')
    b.append(index,document.createTextNode(filter.value?r.name:p))
   }else{
    const img=new Image()
    img.loading='lazy';img.alt='';img.src='data:image/jpeg;base64,'+photos[r.id][1]
    b.title=r.name+' · '+r.clock;b.append(img)
   }
   b.setAttribute('aria-label',b.title)
   b.onclick=()=>show(j)
   return b
  }))
  show(i)
 }
 openFlight8=(name='',index=0)=>{
  if(!dialog.open)dialog.showModal()
  filter.value=byName.has(name)?name:''
  select(index)
 }
 $('airOpen').onclick=()=>openFlight8()
 $('airClose').onclick=()=>dialog.close()
 filter.onchange=()=>select()
 $('airPrev').onclick=()=>show(at-1)
 $('airNext').onclick=()=>show(at+1)
 $('pairFit').onclick=reset

 $('fromAir').onclick=()=>{
  const place=places.find(o=>(o.base||o.n)===key&&groupedPlace(o)===o)
  if(!place)return
  dialog.close()
  clean(false);if(editing)edit(false)
  focusPlace(place)
  document.querySelectorAll('#info .look')[station]?.click()
  if(view.from){
   const length=Math.hypot(...view.from.map((q,i)=>q-target[i]))
   const [x,y,z]=target
   startStreet({from:[x+length*Math.sin(angle)*Math.cos(tilt),y+length*Math.sin(tilt),z+length*Math.cos(angle)*Math.cos(tilt)],to:target,fov:view.fov})
   groundView.scale=factor
  }else{
   setLandmarkView(place,station)
   ;[X,Z,aimY]=[view[0],view[1],view[2]]
   window.alignAir8(angle,tilt,view[5]/factor)
  }
  update()
 }
 dialog.onkeydown=e=>{
  if(e.target===filter)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   show(at+(e.key==='ArrowRight'?1:-1))
  }
 }
 canvas.onpointerdown=e=>{
  start=[e.clientX,e.clientY,angle,tilt]
  canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(!start)return
  angle=start[2]-(e.clientX-start[0])*.007
  tilt=clamp(start[3]+(e.clientY-start[1])*.006,-.02,1.56)
  queue()
 }
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=()=>start=null
 canvas.onwheel=e=>{e.preventDefault();factor=clamp(factor*Math.exp(-e.deltaY*.0013),.56,3.5);queue()}
 canvas.ondblclick=reset
 dialog.addEventListener('close',()=>{
  cancelAnimationFrame(pending);pending=0
  film.replaceChildren();frame.removeAttribute('src');buf?.dispose()
  buf=flip=pixels=null;start=null
  update()
 })
 addEventListener('resize',()=>{if(dialog.open)queue()})
}
