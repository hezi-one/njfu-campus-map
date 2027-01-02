let outside=null // initialized before the first map frame; city.js owns visibility
const A=THREE,$=id=>document.getElementById(id),scene=new A.Scene(),cam=new A.OrthographicCamera(-1,1,1,-1,1,6000),renderer=new A.WebGLRenderer({antialias:true,alpha:true}),el=renderer.domElement
document.body.append(el)
const sun=new A.DirectionalLight(0xfff2d7,2.25),sky=new A.HemisphereLight(0xe5efff,0xb3b3a7,1.75)
sun.position.set(-650,950,500);scene.add(sun,sky,sun.target);sun.target.position.set(-210,0,-120)
const shadowSize=Math.min(renderer.capabilities.maxTextureSize,innerWidth<760?2048:4096)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=A.PCFSoftShadowMap;sun.castShadow=true;sun.shadow.mapSize.set(shadowSize,shadowSize);Object.assign(sun.shadow.camera,{left:-810,right:810,top:750,bottom:-750,near:1,far:2600});sun.shadow.normalBias=.26;sun.shadow.bias=-.000069;sun.shadow.camera.updateProjectionMatrix()
renderer.shadowMap.autoUpdate=false
renderer.shadowMap.needsUpdate=true
const mat=color=>new A.MeshStandardMaterial({color}),mesh=(geo,m,y=0)=>{let o=new A.Mesh(geo,m);o.position.y=y;o.castShadow=o.receiveShadow=true;scene.add(o);return o}
function block(p,h,y,color,n=""){
 let s=shapeOf(p,n),g=new A.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);return mesh(g,mat(color),y)
}
const approach=[[-182,-593],[-149,-606],[-126,-615],[-126,-547],[-171,-548],[-200,-548],[-200,-560],[-157,-583],[-182,-593]]
const lots=[edge,northLot,eastLot,approach,...gateAprons,...surveyLots]
for(let i=0;i<lots.length;i++)block(lots[i],21-i*.05,-21,0xb2bba0)
prepareStreetData();registerSurvey()
T.splice(0,T.length,...T.filter(([x,z])=>{
 const [u,v]=localUV(-407,168,.235-Math.PI,x,z)
 const [a,b]=localUV(169,-107,.155,x,z)
 return !(Math.abs(u)<66&&v>-13&&v<18||Math.abs(u)<19&&v>14&&v<45||Math.abs(u-5)<13.4&&v>39&&v<88||Math.abs(a)<25&&b>-27&&b<19||Math.hypot(x+288,z+71)<9)
}))
let c=document.createElement('canvas');c.width=c.height=4096;let ctx=c.getContext('2d');ctx.scale(3,3);ctx.translate(900,800)
function path(p){ctx.beginPath();p.forEach(([x,z])=>ctx.lineTo(x,z))}
function fill(p,color){path(p);ctx.fillStyle=color;ctx.fill()}
ctx.beginPath()
for(let poly of lots){
 let signed=poly.reduce((sum,[x,z],i)=>{let [u,v]=poly[(i+1)%poly.length];return sum+x*v-z*u},0)
 let p=signed<0?[...poly].reverse():poly
 ctx.moveTo(...p[0]);p.forEach(v=>ctx.lineTo(...v));ctx.closePath()
}
ctx.clip()
for(let p of lots)fill(p,'#b5ca94')
for(let [p,n,k] of G)if(!n.includes('操场'))fill(p,{water:'#65babe',forest:'#82aa74',court:'#759992'}[k])
ctx.lineCap=ctx.lineJoin='round'
streetPaint()
// Both running ovals use dedicated high-resolution markings.

let tex=new A.CanvasTexture(c);tex.colorSpace=A.SRGBColorSpace;tex.anisotropy=8
let plane=mesh(new A.PlaneGeometry(4096/3,4096/3),new A.MeshStandardMaterial({map:tex,alphaTest:.4}),.16);plane.rotation.x=-Math.PI/2;plane.position.x=2048/3-900;plane.position.z=2048/3-800;plane.castShadow=false
let wins=[],trees=[],trunks=[],places=[],objects=[],dummy=new A.Object3D(),seed=5,rand=()=>((seed=seed*16807%2147483647)/2147483647)
function batch(g,m,list){
 let o=new A.InstancedMesh(g,m,list.length);list.forEach(([x,y,z,w,h,d,a,col],i)=>{dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.y=a;dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix);o.setColorAt(i,new A.Color(col))});scene.add(o);o.castShadow=o.receiveShadow=true;return o
}
function place(p,n,h,type){if(!n)return;let b=new A.Box3().setFromPoints(p.map(([x,z])=>new A.Vector3(x,h,z)));places.push({v:b.getCenter(new A.Vector3),n,type})}
for(let [id,[p,n,srcHeight]] of B.entries()){
 let h=revisedHeights[n]||srcHeight
 place(p,n||'建筑 '+(id+1),h+10,'校园建筑')
 let poi=places.at(-1);poi.id=id;poi.base=n
 if(surveyBuilding(poi)||revisedBuilding(poi))continue
 if(n==='麦当劳'){mcdDining(poi,p);continue}
 if(n==='第二食堂'){secondDining(poi,p);continue}
 if(housingKey8(n)){housing8(poi,p,srcHeight,housingKey8(n));continue}
 if(n===centerName8){studentCenter8(poi,p,srcHeight);continue}
 if(n==='二村餐厅'){villageShop8(poi,p,srcHeight);continue}
 if(n==="一食堂")studentDining(poi)
 let tower=n.startsWith('玄武'),nine=n.startsWith('教学九'),red=n.includes('公寓')||n=='南林二村'
 // Keep the survey index and seeded colour sequence stable. Record 16
 // duplicates the same footprint as 43 with reverse winding.
 const duplicate=id===16&&!n&&B[43][1]==='化工楼'
 const avenue=id===43||id===17
 const roofTone=tower||nine?0xb7bfc2:red?0xb9694c:[0x829395,0xb98161,0xa39d90][Math.floor(rand()*3)]
 if(!duplicate){
  const body=block(p,h,0,avenue?0xf4f1e9:nine?0x999fa3:tower?0xf2f3ef:red?0xead5b9:0xf2e6cf,n)
  const roof=block(p,1.25,h,avenue?(id===43?0xb9b9b5:0x505159):roofTone,n)
  body.poi=roof.poi=poi;objects.push(body,roof)
  if(avenue)avenueFacade9(poi,p,h,id===43)
 }
 if(nine)nanshanElevations(poi,p)
 for(let i=1;i<p.length;i++){
 let [x,z]=p[i-1],dx=p[i][0]-x,dz=p[i][1]-z,L=Math.hypot(dx,dz),count=Math.floor(L/4)
 const gaps=nine&&i===11?nanshanEastGaps8(p):[]
 for(let j=0;j<count;j++)for(let y=2.6;y<h-1;y+=tower?3.2:nine?4:3.6){
  const u=(j+.5)/count
  const hallFront=n==='一食堂'&&i>=8&&i<=10
  if(duplicate||avenue||hallFront||nine&&(i<=8||gaps.some(([a,b])=>u*L>a-1.25&&u*L<b+1.25))){rand();continue}
  wins.push([x+u*dx,y,z+u*dz,2.5,2,.36,-Math.atan2(dz,dx),rand()<.25?0x829fa8:0x496575])
 }
 }
}
function detail(x,y,z,w,h,d,color,rot=0){
 const o=mesh(new A.BoxGeometry(w,h,d),mat(color),y);o.position.set(x,y,z);o.rotation.y=rot;return o
}
// Private photos stay in the offline build.
function openAlbum(){}
function photoCard(){}

const updateCherries=cherryAvenue()
const updateGroves=seasonalGroves()
architecture();island8();youthSquare8();westGate();metroGates();surveyPlaces();entrances();const courts8=outdoorCourts8(),oldStadium=oldField8(),sportScene=sportsFineV7();libraryCourt8();finishSites();streetFurniture();objects.push(...specialPick)
T.splice(0,T.length,...T.filter(([x,z])=>!metroSites.some(([,u,v,a])=>{const [dx,dz]=localUV(u,v,a,x,z);return Math.abs(dx)<7&&dz>-9&&dz<13})&&Math.hypot(x+546,z-89)>23&&!campusGates.some(([,u,v,a])=>{
 const [dx,dz]=localUV(u,v,a,x,z)
 return Math.abs(dx)<20&&Math.abs(dz)<14||Math.abs(dx)<9&&Math.abs(dz)<32
})));let windowsMesh=batch(new A.BoxGeometry(),mat(0xffffff),wins);windowsMesh.castShadow=false
for(let [x,z,r] of T){let s=Math.abs(r),h=s*(1.5+rand()*.75);trees.push([x,h*.72,z,s,h*.57,s,rand()*6,0xffffff]);trunks.push([x,h*.25,z,.8,h*.55,.8,0,0x785640])}
batch(new A.CylinderGeometry(.35,.54,1,6),mat(0xffffff),trunks)
// Small contact shadows sit below the moving directional shadows. Draw once after tree exclusions.
ctx.save()
for(const [p] of B){
 path(p);ctx.closePath()
 for(const [w,k] of [[10,.064],[6,.087],[3,.125],[1.44,.13]]){
  ctx.lineWidth=w;ctx.strokeStyle='rgba(37,39,30,'+k+')';ctx.stroke()
 }
}
const shade=document.createElement('canvas');shade.width=shade.height=64
const pen=shade.getContext('2d'),ramp=pen.createRadialGradient(32,32,1,32,32,32)
ramp.addColorStop(0,'#142c21a0');ramp.addColorStop(.52,'#26392544');ramp.addColorStop(1,'#223b2600')
pen.fillStyle=ramp;pen.fillRect(0,0,64,64)
for(let [x,z,r] of T){r=Math.abs(r)*1.52;ctx.drawImage(shade,x-r,z-r,r*2,r*2)}
ctx.restore();tex.needsUpdate=true
// One shared, layered crown. Per-face tint preserves each tree's seasonal colour.
function crownGeometry(){
 const xyz=[],rgb=[],nrm=[],core=new A.IcosahedronGeometry(1,0).attributes.position
 function lobe(x,y,z,w,h,d,spin,tone){
  const c=Math.cos(spin),s=Math.sin(spin)
  for(let i=0;i<core.count;i++){
   const u=core.getX(i),v=core.getY(i),t=core.getZ(i)
   const n=new A.Vector3((c*u+s*t)/w+x*.83,v/h+y*.62,(c*t-s*u)/d+z*.83).normalize()
   nrm.push(n.x,n.y,n.z)
   const Y=y+h*v,b=tone*(.78+.37*Y+.052*Math.sin(Math.floor(i/3)*3.71+spin))
   xyz.push(x+w*(c*u+s*t),Y,z+d*(c*t-s*u));rgb.push(b*(.96+.08*Y),b,b*(1.04-.06*Y))
  }
 }
 lobe(0,.16,0,.804,.969,.789,.17,1.12)
 for(let j=0;j<5;j++){
  const t=j*Math.PI*.4
  lobe(Math.sin(t)*.51,-.077+.119*Math.sin(2*t),Math.cos(t)*.51,.56,.676,.556,t*1.3,.952+j*.032)
 }
 const geo=new A.BufferGeometry()
 geo.setAttribute('position',new A.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new A.Float32BufferAttribute(rgb,3))
 geo.computeVertexNormals()
 const ns=geo.getAttribute('normal')
 for(let i=0;i<ns.count;i++){
  const n=new A.Vector3().fromBufferAttribute(ns,i).lerp(new A.Vector3().fromArray(nrm,i*3),.68).normalize()
  ns.setXYZ(i,n.x,n.y,n.z)
 }
 return geo
}
let canopy=batch(crownGeometry(),new A.MeshStandardMaterial({flatShading:false,vertexColors:true,roughness:1}),trees)
function foliage(){
 const k=$('season').selectedIndex
 const pal=[
 [0x54835e,0x90aa68,0x72945a,0x406d58,0x759c64,0x8ba958,0x477456,0x8bae67],
 [0x23604d,0x539148,0x40805a,0x76a750,0x317249,0x3e8448,0x35763c,0x5e9239],
 [0xce862d,0x9d4630,0x738d46,0xdbad46,0x4c7652,0xb55b29,0x47704b,0xe1b644],
 [0x748572,0x819186,0x4a695c,0xa2ad9f,0x405d50,0x7d9085,0x395748,0x889888]
 ][k]
 T.forEach(([x,z],i)=>canopy.setColorAt(i,new A.Color(pal[(i*13+Math.floor(Math.abs(x)))%pal.length])))
 canopy.instanceColor.needsUpdate=true
 reshapeCrown(canopy,trees,k==3?.855:k==1?1.092:1,k==3?.84:1)
 sportScene.roses.visible=k<2;updateCherries(k);updateGroves(k);courtSeason8(k)
}
foliage()
for(let [p,n] of G)place(p,n.replace('（南林）',''),18,'校园景观与运动场地')
place([localPoint(-197,-375,-.569,169,-8)],'小足球场',8,'运动场地 · 新操场北端')
for(const [name,obj] of courts8){
 obj.poi=places.find(o=>o.n===name)
 objects.push(obj)
}
place([[...localPoint(-347,-99,.247,...dingXZ)]],'大鼎',4.1,'校园雕塑 · 航拍定位估算')
for(const [name,obj] of [['老操场',oldStadium],['新操场',sportScene.pitch],['门球场',sportScene.gate]]){
 obj.poi=places.find(o=>o.n===name);objects.push(obj)
}
for(let [p,n] of R)if(n&&!places.some(o=>o.n==n))place(p,n,10,'校园道路')
for(let [road,x,z] of [['树人路',-720,135],['翠竹路',-130,-372],['朝阳路',13,-86]]){
 let o=places.find(p=>p.n==road)
 if(o)o.v.set(x,17,z)
}
const featured=['新青年广场','教学主楼','樱花大道','老图书馆','新操场','新体育馆','文科楼','南林教八楼（图书馆A馆）','后山','一食堂','老操场','林学院','南林二村','逸夫楼','西潭']
featured.splice(1,0,featured.splice(6,1)[0]);featured.unshift('教学九楼（南山楼）','玄武公寓20栋','游泳馆');featured.push('梁希雕塑','地球仪一坪','甲楼','老体育馆','实验楼','大鼎','麦当劳','第二食堂','门球场');featured.unshift('西门','地铁1号口','地铁3号口','北一门','北二门','北三门','东门');featured.push('研究生大楼A','南林大厦','教五楼','南林一村','南大山公寓','北大山23栋','信息科学与技术学院楼','宿舍11栋','宿舍13栋','青教公寓');places.sort((a,b)=>(featured.indexOf(a.n)+1||100)-(featured.indexOf(b.n)+1||100))
let aimY=0,X=-164,Z=-131,angle=-.27,elev=.77,zoom=1.016,scale,dirty=false,labels=false
for(let o of places){let e=document.createElement('button');e.textContent=labelText(o.n);e.onclick=()=>focusPlace(o);$('labels').append(e);o.e=e}
let active=null,editing=false,orbiting=false
function draw(now){
 dirty=false;window.advanceFlight9?.(now??performance.now());if(groundView){drawStreet();return}const city=outside?.visible
 X=Math.max(city?-1740:-880,Math.min(city?1570:470,X));Z=Math.max(city?-1290:-810,Math.min(city?1430:524,Z));scale=mapScale()
 let w=innerWidth/scale/2,h=innerHeight/scale/2
 Object.assign(cam,{left:-w,right:w,top:h,bottom:-h});cam.position.set(X+2200*Math.sin(angle)*Math.cos(elev),aimY+2200*Math.sin(elev),Z+2200*Math.cos(angle)*Math.cos(elev));cam.lookAt(X,aimY,Z);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 const tiltLabel=elev>1.5?'立体':'俯视';if($('tilt').textContent!==tiltLabel)$('tilt').textContent=tiltLabel;renderLandscape(cam);$('north').style.transform='rotate('+angle+'rad)'
 window.frameScale?.(scale);if(!labels&&!editing){$('labels').hidden=true;return}
 $('labels').hidden=false;let used=[]
 for(let o of active?[active,...places.filter(p=>p!==active)]:places){let v=o.v.clone().project(cam),x=(1+v.x)*innerWidth/2,y=(1-v.y)*innerHeight/2
 const narrow=innerWidth<761, half=labelText(o.n).length*(narrow?5.2:6.1)+10
 const selected=active&&!$('info').hidden
 const clearOfUI=(Math.abs(x-innerWidth/2)>half+128||(narrow?y<innerHeight-150:y>(city?148:104)))&&(narrow?
  y>(selected?151:214)&&y<innerHeight-(selected&&x<324?236:75):
  !(x-half<299&&y<270)&&!(x+half>innerWidth-296&&y<193||x+half>innerWidth-121&&y<638))
 const show=labels&&(!o.city||city)&&(!city||o.city||zoom>.85||['西门','东门','北一门','北三门','教学主楼','南林一村','新操场','老图书馆','教学九楼（南山楼）'].includes(o.n))&&(editing||groupedPlace(o)===o)&&(editing||o===active||!o.group||zoom<4.5||o.n!=='北大山公寓'&&o.n!=='南大山公寓')&&(!editing||o.id!=null)&&(editing||!o.n.startsWith('建筑 '))&&
  !(zoom>7&&o.n=='树人路')&&(editing&&o.id!=null||zoom>1.65||o.city||featured.includes(o.n)&&o.n!='南林二村')&&
  (editing||!selected||o===active||zoom<7||Math.abs(x-innerWidth/2)>innerWidth*.39)&&
  x>half+5&&x<innerWidth-half-5&&y>47&&y<innerHeight-72&&clearOfUI&&
  !used.some(p=>Math.abs(p.x-x)<p.half+half+4&&Math.abs(p.y-y)<37||p.n==o.n&&zoom<2)
 if(o.e.hidden===show)o.e.hidden=!show;if(show){used.push({x,y,n:o.n,half});o.e.style.left=x+'px';o.e.style.top=y+'px'}
 }}
function update(){if(!dirty){dirty=true;requestAnimationFrame(draw)}}
onresize=()=>{renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);update()}
function info(s){$('info').hidden=false;$('info').scrollTop=0;$('info').innerHTML='<button aria-label="关闭地点详情" onclick="this.parentNode.hidden=true">×</button>'+s}
function focusPlace(o){
 if(editing){if(o.id!=null)choose(o);return}
 if((o.city||o.n.startsWith("地铁"))&&!outside?.visible)cityView(true)
 o=groupedPlace(o);leaveStreet();showTools(false);mark(o);aimY=0;X=o.v.x;Z=o.v.z
 zoom=innerWidth<700?4:3.45
 if(o.n.startsWith('教学九')){angle=-.6;elev=.86;zoom=5}
 else if(o.n.startsWith('玄武')){angle=.12;elev=.61;zoom=4.5}
 else {angle=0;elev=.73}
 setLandmarkView(o)
 $('q').value='';$('q').blur();$('results').replaceChildren()
 const lat=(32.08-o.v.z/111200).toFixed(5),lon=(118.814+o.v.x/94400).toFixed(5)
 const sub=o.city?'校园周边 · 楼高与外观为示意':o.gateAngle==null?o.type+' · 新庄校区':o.type+'<br>门房外观与位置为示意'
 info('<b>'+escapeText(o.n)+'</b><br>'+sub+'<br><span class="loc">'+lat+'° N　'+lon+'° E</span>')
 detailControls(o);flightButton8(o);photoCard(o);update()
}
$('q').oninput=()=>{
 const s=$('q').value.trim(),out=$('results')
 out.replaceChildren()
 if(!s)return
 for(let o of matchingPlaces(s).slice(0,12)){
  const button=document.createElement('button')
  button.textContent=o.n;button.onclick=()=>{
   if(/银杏|銀杏|秋景|梧桐|秋色/.test(s))changeSeason(2)
   if(/雪景|雪天|冬雪/.test(s))changeSeason(3)
   if(/春樱|樱花季/.test(s))changeSeason(0)
   focusPlace(o)
   if(o.n=='东门'&&/水杉/.test(s))$('info').querySelectorAll('.look')[2]?.click()
   if(o.n=='西门'&&/狮/.test(s))$('info').querySelectorAll('.look')[2]?.click()
  };out.append(button)
 }
 if(!out.children.length)out.textContent='暂无匹配地点'
}
$('q').onkeydown=e=>{if(e.key=='Enter')$('results').firstElementChild?.click()}
$('season').onchange=()=>{foliage();light(+$('hour').value);seasonShortcuts();update()}
$('tag').onclick=()=>{labels=!labels;$('tag').classList.toggle('on',labels);update()}
$('north').onclick=()=>{angle=0;update()}
$('home').onclick=()=>{showTools(false);leaveStreet();aimY=0;X=-164;Z=-131;angle=-.27;elev=.77;zoom=innerWidth>760?1.155:1.016;$('info').hidden=true;$('tilt').textContent='俯视';update()}
$('tilt').onclick=()=>{elev=elev>1.5?.89:1.5707;$('tilt').textContent=elev>1.5?'立体':'俯视';update()}
// Keep the same point on the ground under a wheel cursor or the centre of a pinch.
function mapScale(){return Math.min(innerWidth/1400,innerHeight/1210)*zoom}
function shiftView(dx,dy){
 const c=Math.cos(angle),s=Math.sin(angle)
 dy/=Math.sin(elev)
 X+=c*dx+s*dy;Z+=c*dy-s*dx
}
function magnify(f,x=innerWidth/2,y=innerHeight/2){
 if(groundView){groundView.scale=Math.min(4.5,Math.max(.6,groundView.scale*f));update();return}
 const prior=mapScale()
 zoom=Math.min(32,Math.max(outside?.visible ? .29 : .6,zoom*f))
 const delta=1/prior-1/mapScale()
 shiftView((x-innerWidth/2)*delta,(y-innerHeight/2)*delta)
 update()
}
$('plus').onclick=()=>magnify(1.35);$('minus').onclick=()=>magnify(.74)
el.onwheel=e=>{
 e.preventDefault()
 const amount=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1)
 magnify(Math.exp(Math.max(-1.35,Math.min(1.35,-amount*.0014))),e.clientX,e.clientY)
}
el.oncontextmenu=e=>e.preventDefault()
let pts=new Map(),travel=0
el.onpointerdown=e=>{showTools(false);el.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);travel=pts.size>1?20:0}
el.onpointermove=e=>{let a=pts.get(e.pointerId);if(!a)return
 let dx=e.clientX-a.clientX,dy=e.clientY-a.clientY;travel+=Math.hypot(dx,dy)
 if(groundView&&pts.size==1){groundView.yaw+=dx*.0044/groundView.scale;groundView.pitch=Math.max(-1.41,Math.min(1.42,groundView.pitch+dy*.004/groundView.scale))}
 else if(pts.size==2){
  const b=[...pts.values()].find(p=>p!==a),x=a.clientX-b.clientX,y=a.clientY-b.clientY
  const oldDist=Math.hypot(x,y),newDist=Math.hypot(x+dx,y+dy)
  if(oldDist>3&&newDist>3)magnify(newDist/oldDist,a.clientX-x/2,a.clientY-y/2)
  if(!groundView)shiftView(-dx*.5/mapScale(),-dy*.5/mapScale())
 }
 else if(orbiting||e.shiftKey||e.buttons==2){angle-=dx*.008;elev=Math.max(.35,Math.min(1.5707,elev+dy*.005))}
 else shiftView(-dx/mapScale(),-dy/mapScale())
 pts.set(e.pointerId,e);update()}
el.onpointercancel=e=>pts.delete(e.pointerId)
el.onpointerup=e=>{pts.delete(e.pointerId);if(e.button==0&&travel<5&&!groundView){let ray=new A.Raycaster();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);let hit=ray.intersectObjects(objects)[0];if(hit)focusPlace(hit.object.poi);else {mark(null);$('info').hidden=true}}}
