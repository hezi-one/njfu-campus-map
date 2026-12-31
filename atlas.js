let currentB,live=false
onresize()
const escapeText=s=>{const b=document.createElement('span');b.textContent=s;return b.innerHTML}
function groupFor(o){
 const n=o.base||o.n
 if(n.includes('图书馆A馆'))return '图书馆A馆'
 if(n.includes('图书馆')&&n!='老图书馆')return '图书馆'
 if(n.startsWith('北大山'))return '北大山'
 if(n.startsWith('南大山'))return '南大山公寓'
 if(/^宿舍(9|1[0-3])栋$/.test(n))return '宿舍9至13栋'
 if(n.startsWith('玄武公寓'))return '玄武公寓'
 if(n.startsWith('教学九'))return '教学九楼'
 if(n=='两馆通道')return '新体育馆'
 if(n=='一村餐厅')return '南林一村'
 if(albums[n]?.length)return n // 精修：有专属实拍的地标优先使用自己的相册
 if(n.includes('操场'))return '运动场'
 if(n.includes('食堂'))return '食堂'
 return n
}
function mark(o){active?.e.classList.remove('selected');active=o;o?.e.classList.add('selected')}
function mode(flag){
 orbiting=flag
 $('pan').classList.toggle('on',!flag);$('orbit').classList.toggle('on',flag)
 $('hint').textContent=flag?'拖动旋转 · 双指平移与缩放':'拖动平移 · 右键旋转 · 滚轮缩放'
}
$('backMap').onclick=leaveStreet
$('pan').onclick=()=>mode(false);$('orbit').onclick=()=>mode(true)
const reset=$('home').onclick
$('home').onclick=()=>{reset();cityFrame();mode(false);mark(null);$('q').value='';$('results').replaceChildren()}
$('tilt').onclick=()=>{angle=0;elev=elev>1.5?.77:1.5707;update()}
document.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>{
 $('home').click();[X,Z,zoom]=[[-360,19,2.25],[-198,-281,2.3],[-558,-215,2.6]][+b.dataset.zone];update()
})
function clean(on){document.body.classList.toggle('clean',on);$('exit').hidden=!on;if(groundView)update()}
$('clean').onclick=()=>clean(true);$('exit').onclick=()=>clean(false)
addEventListener('keydown',e=>{if(e.key=='Escape'&&!document.querySelector('dialog[open]')){if(document.body.classList.contains('clean'))clean(false);else if(groundView)leaveStreet();else if(editing)$('done').click()}})
$('filter').replaceChildren(...Object.entries(albums).map(([n,ids])=>new Option(n+' · '+ids.length,n)))
function grid(n){
 $('filter').value=n;$('tiles').replaceChildren()
 albums[n].forEach((id,i)=>{
  let b=document.createElement('button'),img=new Image();img.loading='lazy';img.src='data:image/jpeg;base64,'+photos[id][1]
  b.append(img,document.createTextNode(photos[id][0]));b.onclick=()=>openAlbum(n,i);$('tiles').append(b)
 })
 $('tiles').scrollTop=0;if(!$('grid').open)$('grid').showModal()
}
$('filter').onchange=()=>grid($('filter').value)
$('album').onclick=()=>grid('全部实景');$('plan').onclick=()=>openAlbum('校园导览图')
$('shot').onclick=()=>$('shot').style.objectFit=$('shot').style.objectFit=='cover'?'contain':'cover'
$('gallery').onclose=()=>$('shot').style.objectFit='contain'
let touchX
$('shot').ontouchstart=e=>touchX=e.touches[0].clientX
$('shot').ontouchend=e=>{let dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>45)$(dx>0?'prev':'next').click()}
const buildings=places.filter(o=>o.id!=null).sort((a,b)=>a.id-b.id),key='njfu-xz-names-v1'
let names={}
try{names=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
function refresh(){
 for(let o of buildings){
 let name=names[o.id]??o.base;o.n=name||'建筑 '+(o.id+1)
 o.e.textContent=editing?String(o.id+1):labelText(o.n)
 }
 $('building').replaceChildren(...buildings.map(o=>new Option((o.id+1)+' · '+o.n,o.id)));update()
}
function choose(o){currentB=o;mark(o);$('building').value=o.id;$('rename').value=names[o.id]??o.base;$('status').textContent='第 '+(o.id+1)+' 栋 · 点选楼体或编号，清空保存可隐藏名称。'}
function edit(flag){showTools(false);leaveStreet();editing=flag;$('editor').hidden=!flag;document.body.classList.toggle('editing',flag);$('info').hidden=true;if(flag&&!labels)$('tag').click();refresh();if(flag)choose(active?.id!=null?active:currentB||buildings[0]);else mark(null)}
$('editStart').onclick=()=>edit(true);$('done').onclick=()=>edit(false)
$('building').onchange=()=>{choose(buildings[+$('building').value]);$('near').click()}
$('near').onclick=()=>{X=currentB.v.x;Z=currentB.v.z;zoom=4;elev=.78;aimY=0;setLandmarkView(currentB);update()}
$('nextB').onclick=()=>{choose(buildings[(currentB.id+1)%buildings.length]);$('near').click()}
function persist(){
 refresh();choose(currentB)
 try{localStorage.setItem(key,JSON.stringify(names));$('status').textContent='已保存到当前浏览器。换设备前请导出 JSON。'}catch{$('status').textContent='浏览器无法保存，请导出 JSON。'}
}
$('save').onclick=()=>{names[currentB.id]=$('rename').value.trim();persist()}
$('ground').onclick=()=>{let n=groupFor(currentB);grid(albums[n]?n:'个人实拍')}
function download(file,data){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
$('export').onclick=()=>download('南林建筑.json',JSON.stringify(Object.fromEntries(buildings.map(o=>[o.id,names[o.id]??o.base])),null,2))
$('csv').onclick=()=>download('南林建筑.csv','\uFEFF编号,名称,经度,纬度\n'+buildings.map(o=>[o.id+1,'"'+(names[o.id]??o.base).replace(/"/g,'""').replace(/^[=+@-]/,"'$&")+'"',(118.814+o.v.x/94400).toFixed(6),(32.08-o.v.z/111200).toFixed(6)].join(',')).join('\n'))
$('import').onclick=()=>$('file').click()
$('file').onchange=async e=>{
 try{let v=JSON.parse(await e.target.files[0].text());if(!v||typeof v!='object'||Array.isArray(v)||!Object.entries(v).every(([k,t])=>/^\d+$/.test(k)&&buildings[k]&&typeof t=='string'&&t.length<=36))throw Error();Object.assign(names,v);persist()}catch{$('status').textContent='导入失败，请选择南林建筑 JSON。'}e.target.value=''
}
refresh()
// Landmark details derived from the campus photographs.
function diskAt(x,z,r,h,y,c){
 let obj=mesh(new A.CylinderGeometry(r,r,h,48),mat(c),y);obj.position.set(x,y,z);return obj
}
const globe=places.find(o=>o.n=='地球仪一坪');globe.v.set(-546,12,89)
{
 const globeStart=scene.children.length
 const gx=-546,gz=89,white=0xf3efe5,ivory=0xfffaf1
 function add(g,m,x=0,y=0,z=0){const o=mesh(g,m);o.position.set(gx+x,y,gz+z);o.poi=globe;objects.push(o);return o}
 function cyl(r1,r2,h,y,c){return add(new A.CylinderGeometry(r1,r2,h,48),mat(c),0,y,0)}
 add(new A.BoxGeometry(14.99,1.16,13.87),mat(0xaf746d),0,.56,0)
 cyl(3.05,3.25,.28,1.05,white);cyl(2.6,2.85,.25,1.315,ivory);cyl(2.15,2.15,1.60,2.24,white)
 add(new A.LatheGeometry([[1.52,3.04],[1.53,3.65],[1.55,4.15],[1.68,4.55],[2.05,4.95],[2.45,5.23],[2.64,5.52],[2.1,5.86],[0,5.86]].map(p=>new A.Vector2(...p)),48),mat(white))
 function loft(pts,widths,depths,alongZ){
  const curve=new A.CatmullRomCurve3(pts.map(p=>new A.Vector3(...p))),v=[],idx=[],segments=24,sides=16
  for(let i=0;i<=segments;i++){
   const t=i/segments,p=curve.getPoint(t),tangent=curve.getTangent(t).normalize(),axis=alongZ?new A.Vector3(0,0,1):new A.Vector3(-p.z,0,p.x).normalize(),normal=tangent.clone().cross(axis).normalize()
   const u=t*(widths.length-1),j=Math.min(widths.length-2,Math.floor(u)),f=u-j,w=widths[j]*(1-f)+widths[j+1]*f,d=depths[j]*(1-f)+depths[j+1]*f
   for(let k=0;k<sides;k++){const a=k*Math.PI*2/sides,q=p.clone().addScaledVector(axis,w*Math.cos(a)).addScaledVector(normal,d*Math.sin(a));v.push(q.x,q.y,q.z)}
  }
  for(let i=0;i<segments;i++)for(let k=0;k<sides;k++){const a=i*sides+k,b=i*sides+(k+1)%sides,c=a+sides,d=b+sides;idx.push(a,c,b,b,c,d)}
  const g=new A.BufferGeometry();g.setAttribute('position',new A.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();return g
 }
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3+.18,p=(r,y)=>[r*Math.cos(a),y,r*Math.sin(a)],h=i%3===1?.35:0
  const g=loft([p(1.4,4.15),p(2.55,5.25),p(3.72,6.01),p(4.65,6.95+h),p(5.47,7.72+h),p(5.78,7.71+h)],[.97,1.44,1.71,1.48,.91,.03],[.61,.68,.55,.33,.19,.03],false)
  add(g,new A.MeshStandardMaterial({color:ivory,side:A.DoubleSide}))
 }
 add(new A.SphereGeometry(4.8,64,40),mat(0xf4f3ee),0,11,0)
 const lineMat=new A.LineBasicMaterial({color:0xb9b8ad,transparent:true,opacity:.38})
 const sp=(lat,lon,r=4.812)=>{let a=lat*Math.PI/180,b=(lon-110)*Math.PI/180;return new A.Vector3(gx+r*Math.cos(a)*Math.sin(b),11+r*Math.sin(a),gz+r*Math.cos(a)*Math.cos(b))}
 function trace(points,m=lineMat){const g=new A.BufferGeometry().setFromPoints(points),o=new A.Line(g,m);scene.add(o)}
 for(let lat=-75;lat<=75;lat+=15)trace(Array.from({length:145},(_,i)=>sp(lat,-180+i*2.5)))
 for(let lon=-180;lon<180;lon+=15)trace(Array.from({length:73},(_,i)=>sp(-90+i*2.5,lon)))
 const outlines=[[[-10,35],[-35,19],[-35,16],[-5,-8],[5,-18],[15,-17],[35,-5],[37,15],[32,35],[13,50],[-10,35]],[[35,-8],[43,-9],[55,5],[70,25],[69,50],[75,100],[68,170],[52,145],[37,130],[26,121],[20,109],[7,100],[22,86],[7,79],[23,68],[28,48],[40,35],[35,15],[35,-8]],[[12,99],[-7,105],[-8,119],[0,127],[5,118],[12,99]],[[10,-81],[-2,-81],[-15,-73],[-30,-71],[-55,-68],[-52,-62],[-28,-49],[-8,-35],[6,-54],[10,-81]],[[55,-170],[70,-155],[73,-105],[58,-65],[42,-61],[24,-81],[18,-92],[9,-83],[17,-101],[25,-115],[43,-125],[55,-170]],[[-11,132],[-22,114],[-35,115],[-39,147],[-28,153],[-15,142],[-11,132]]]
 for(const poly of outlines){let pts=[];for(let i=0;i<poly.length-1;i++){const [a,b]=poly[i],[c,d]=poly[i+1];for(let j=0;j<8;j++)pts.push(sp(a+(c-a)*j/8,b+(d-b)*j/8,4.825))}pts.push(sp(...poly.at(-1),4.825));trace(pts,new A.LineBasicMaterial({color:0x9e9e96,transparent:true,opacity:.73}))}
 function ell(x,y,z,a,b,c){const m=add(new A.SphereGeometry(1,20,14),mat(ivory),x,y,z);m.scale.set(a,b,c);return m}
 ell(0,16.03,0,.58,.29,.53);ell(0,16.43,.14,.23,.58,.24);ell(0,16.95,.16,.16,.19,.17)
 for(let side of [-1,1]){
  let p=(x,y,z)=>[side*x,y,z]
  add(loft([p(.22,16.15,0),p(.95,16.20,0),p(1.7,16.82,-.11),p(2.55,17.15,-.15),p(3.12,17.6,-.09),p(3.48,18.48,-.02)],[.28,.57,.52,.40,.22,.025],[.15,.17,.14,.11,.085,.025],true),new A.MeshStandardMaterial({color:ivory,side:A.DoubleSide}))
 }
 const pedestal=new A.Group()
 const yaw=-1.321
 for(const o of scene.children.slice(globeStart)){
  o.position.x-=gx;o.position.z-=gz;pedestal.add(o)
 }
 pedestal.position.set(gx,.16,gz);pedestal.scale.setScalar(.51);pedestal.rotation.y=yaw
 scene.add(pedestal)
 // Hedges in the supplied overhead image, with a low raised profile readable from the avenue.
 const hedges=kit(null,gx,gz,yaw)
 for(let s of [-1,1]){
  const canvas=document.createElement('canvas')
  canvas.width=128;canvas.height=36
  const g=canvas.getContext('2d',{willReadFrequently:true})
  g.font='bold 31px Microsoft YaHei, sans-serif';g.textBaseline='middle';g.fillStyle='black'
  g.fillText(s<0?'诚朴雄伟':'树木树人',2,18,124)
  const bytes=g.getImageData(0,0,128,36).data
  for(let row=0;row<36;row++){
   let start=-1
   for(let col=0;col<=128;col++){
    const pixel=col<128&&bytes[(row*128+col)*4+3]>95
    if(pixel&&start<0)start=col
    if(!pixel&&start>=0){
     const h=.81-.0108*row
     hedges.fine(s*10.97+((col+start)/2-64)*.101,.16+h/2,(row-18)*.177,(col-start)*.101+.004,h,.182,0x63833a)
     start=-1
    }
   }
  }
 }
 for(let i=-38;i<=38;i++){
  let a=i*.038
  hedges.box(Math.sin(a)*18.15,.53,5.99+Math.cos(a)*18.15, .78,.75,1.45,0x648a37,a)
 }
 hedges.finish()
}
// Reorient the bird and open hands to the west approach, and scale by the square plinth in A14.
for(let [p,n,k] of G)if(n=='西潭'){
 let pond=block(p,.25,.2,0x50a6a3);xitan=pond;pond.poi=places.find(o=>o.n=='西潭');objects.push(pond)
}
for(let s of [-1,1])for(let i=0;i<12;i++){
 const [x,z]=cherryLightPosition8(s,i)
 detail(x,2.8,z,.24,5.6,.24,0x405449);diskAt(x,z,.63,.8,5.7,0xffe9a9)
}
const people=[]
for(let [path,n,d,water] of R){
 if(water||d<4)continue
 for(let j=1;j<path.length;j++){
 let [x,z]=path[j-1],[u,v]=path[j],l=Math.hypot(u-x,v-z)
 if(n=='两馆通道')continue
 if(l<25||l>175||x<-790||x>175||z>183||z<-480)continue
 for(let i=0;i<Math.floor(l/17);i++)people.push({x,z,u,v,l,t:rand(),offset:rand()*3-1.5,c:[0xc35538,0xe6b045,0x243e52,0x487d79][i%4]})
 }}
// Colour the coats separately from shoes and skin. All limbs are instanced,
// so moving the pedestrians only requires a few shared draw calls.
const pedestrians=[]
function bodyPart(geometry,color,pose){
 const material=mat(0xffffff),part=new A.InstancedMesh(geometry,material,people.length)
 for(let i=0;i<people.length;i++)part.setColorAt(i,new A.Color(color(people[i],i)))
 part.frustumCulled=false;part.receiveShadow=true;part.userData.walker=true
 scene.add(part);pedestrians.push([part,pose])
 return part
}
const coat=p=>p.c, trousers=(p,i)=>[0x383e4b,0x324358,0x646667,0x48413d][i%4]
const skin=(p,i)=>[0xb78364,0xe1b58d,0xe7be9e][i%3]
const walkers=bodyPart(new A.CylinderGeometry(.183,.206,.581,8),coat,()=>[0,1.073,0,0,1.21,1,.79])
bodyPart(new A.SphereGeometry(1,9,7),skin,()=>[0,1.52,0,0,.137,.183,.148])
bodyPart(new A.SphereGeometry(1,9,7),(_,i)=>i%4==1?0x513629:0x27262a,()=>[0,1.614,-.032,0,.147,.126,.148])
bodyPart(new A.BoxGeometry(),(_,i)=>i%2?0x3c4442:0x5b4839,()=>[0,1.092,-.189,-.1,.291,.388,.125])
for(let s of [-1,1]){
 bodyPart(new A.CylinderGeometry(.087,.069,.715,7),trousers,t=>[s*.111,.476,s*t*.128,-s*t*.366])
 bodyPart(new A.BoxGeometry(),()=>0x373b39,t=>[s*.111,.076+Math.max(0,s*t)*.038,.053+s*t*.258,0,.132,.109,.249])
 bodyPart(new A.CylinderGeometry(.077,.054,.492,7),coat,t=>[s*.235,1.064,-s*t*.093,s*t*.373])
 bodyPart(new A.SphereGeometry(1,7,5),skin,t=>[s*.235,.812,-s*t*.192,0,.064,.088,.064])
}
enableWinter();campusMaterials();seasonShortcuts()
function light(minute){
 renderer.shadowMap.needsUpdate=true
 $('hour').value=minute
 let h=minute/60,d=Math.max(0,Math.min(1,(Math.sin((h-6)*Math.PI/12)+.14)*4)),a=(h-12)*Math.PI/12
 $('clock').textContent=[Math.floor(h),minute%60].map(v=>String(v).padStart(2,'0')).join(':')
 $('live').classList.toggle('on',live);$('night').textContent=d<.4?'日景':'夜景'
 document.body.classList.toggle('dark',d<.4)
 sun.position.set(-216-850*Math.sin(a),300+640*Math.max(0,Math.cos(a)),-114+420*Math.cos(a))
 lightPhase.value=d;sun.intensity=.31+2.35*d;sky.intensity=.94+.31*d
 sky.color.set(0x80a7e4).lerp(new A.Color(snowStrength.value?0xe0f0ff:0xe6f1ff),d)
 sun.color.set(0xffaa6a).lerp(new A.Color(0xfff8ed),Math.max(0,Math.cos(a)))
 if(snowStrength.value){sun.color.lerp(new A.Color(0xeef6ff),.65);sun.intensity*=.863;sky.intensity*=1.093}
 siteLighting(d,h);windowsMesh.material.emissive.set(0xffb969).multiplyScalar((1-d)*(h>=23.5||h<6?.1:.76))
 walkers.count=Math.floor(people.length*(h<6||h>=23?.02:h<8||h>=11.5&&h<13||h>=16.5&&h<19?.96:.27))
 walk();update()
}
function setTime(m){live=false;light(m)}
function sync(){if(live){let now=new Date();light(((now.getUTCHours()+8)%24)*60+now.getUTCMinutes())}}
$('live').onclick=()=>{live=!live;if(live)sync();else light(+$('hour').value);$('schedule').value=''}
$('hour').oninput=()=>{$('schedule').value='';setTime(+$('hour').value)}
$('schedule').onchange=()=>{if($('schedule').value)setTime(+$('schedule').value)}
$('night').onclick=()=>{$('schedule').value='';setTime(document.body.classList.contains('dark')?900:1220)}
setInterval(sync,30000);light(915)
function walk(){
 if(document.hidden)return
 const time=matchMedia('(prefers-reduced-motion: reduce)').matches?0:performance.now()*.001
 for(const [part] of pedestrians)part.count=walkers.count
 for(let i=0;i<walkers.count;i++){
  const p=people[i],dx=p.u-p.x,dz=p.v-p.z,reverse=i%2===1
  let t=(p.t+time*1.33/p.l)%1
  if(reverse)t=1-t
  const yaw=Math.atan2(dx,dz)+(reverse?Math.PI:0),c=Math.cos(yaw),s=Math.sin(yaw)
  const stride=Math.sin(time*5.72+p.t*20)
  const offset=(i%2===1?-1:1)*(1.89+.26*p.offset)
  const x=p.x+dx*t+offset*dz/p.l,z=p.z+dz*t-offset*dx/p.l,k=.923+.034*(i%5)
  for(const [part,pose] of pedestrians){
   const [u,v,w,a,sx=1,sy=1,sz=1]=pose(stride)
   dummy.position.set(x+(u*c+w*s)*k,.16+k*(v+.017*Math.abs(stride)),z+(w*c-u*s)*k)
   dummy.rotation.set(a,yaw,0,'YXZ')
   dummy.scale.set(k*sx,k*sy,k*sz);dummy.updateMatrix()
   part.setMatrixAt(i,dummy.matrix)
  }
 }
 for(const [part] of pedestrians)part.instanceMatrix.needsUpdate=true
 update()
}
walk();setInterval(()=>{if(zoom>1.65&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.querySelector('dialog[open]'))walk()},160)
$('help').onclick=()=>info('<b>南林漫游 · 使用说明</b><br>平移模式可右键或按 Shift 拖动旋转。全景漫游可单指旋转，双指平移缩放。点击地标切换视角，使用航拍按钮从空中浏览。按 L 显示标注，按 H 进入沉浸模式。<br>用范围按钮切换校园与周边，深色标注可定位校外建筑。周边楼高与外观均为估算。<br>光照、作息与行人为模拟，同步南京仅同步时间。建筑和道路基于 OSM，植被参考 Esri 影像，部分楼名和外观为估算。<br>建筑标注保存在本浏览器。公开版仅展示模型，未收录实拍照片和视频。')
for(const [id,name] of [['pool','游泳馆'],['dorms','玄武公寓20栋'],['nine','教学九楼（南山楼）']])$(id).onclick=()=>focusPlace(buildings.find(o=>o.base===name))

// Building comparison links use a fixed base name so local annotations can
// change without breaking a previously saved view.
function visitBookmark(){
 let value
 try{value=decodeURIComponent(location.hash.slice(1))}catch{return}
 if(!value)return
 const [name,view,season]=value.split('@')
 if(/^[0-3]$/.test(season||''))changeSeason(Number(season))
 if(name==='航拍'){openFlight8('',Number(view)||0);return}
 if(name=='全校'){$('home').click();return}
 if(name==='周边'||name==='校园'){cityView(name==='周边');return}
 const poi=places.find(p=>(p.base||p.n)===name&&groupedPlace(p)===p)||matchingPlaces(name)[0]
 if(!poi)return
 if(editing)edit(false)
 focusPlace(poi)
 if(/^\d+$/.test(view||''))document.querySelectorAll('#info button.look')[Number(view)]?.click()
}
initFlight8()
addEventListener('hashchange',visitBookmark)
visitBookmark()
