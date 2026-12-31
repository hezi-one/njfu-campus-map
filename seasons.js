// Seasonal trees are fixed to the roads, so orbit, close-ups and overhead views
// all see the same grove. The seeded variation is independent of the walkers.
const snowStrength={value:0},seasonColors={value:0}
function reshapeCrown(mesh,list,scaleXZ,scaleY){
 const pose=new THREE.Object3D()
 list.forEach(([x,y,z,w,h,d,a],i)=>{
  pose.position.set(x,y,z);pose.rotation.y=a
  pose.scale.set(w*scaleXZ,h*scaleY,d*scaleXZ)
  pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix)
 })
 mesh.instanceMatrix.needsUpdate=true
 mesh.boundingSphere=null
}
function seasonalGroves(){
 const redwoods=[],barkList=[]
 // South of the inbound lane, between Chaoyang Rd and the north face of Building 9.
 for(let row=0;row<4;row++)for(let col=0;col<7;col++){
  const x=301.4+4.97*col+1.16*Math.sin(row*4+col),z=-77.1-3.5*col/7+row*5.1+Math.sin(col*7+row),h=14+((col*7+row*3)%9)
  barkList.push([x,h*.472,z,.31,h*.94,.31,col,0x805038])
  for(let j=0;j<6;j++){
   let r=(2.48-.328*j)*h/18
   redwoods.push([x,h*(.39+j*.096),z,r,h*.304,r,col+row*.79,0xffffff])
  }
 }
 const giants=batch(new A.ConeGeometry(1,1,9),mat(0xffffff),redwoods)
 giants.name='东门水杉林'
 batch(new A.CylinderGeometry(.51,1,1,7),mat(0xffffff),barkList)
 const k=kit(null,0,0,0),gold=[],planeLeaves=[],litter=[],positions=[]
 let seed=73129
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 function tree(x,z,size,ginkgo){
  const bark=ginkgo?0x766349:0x867967
  const p=(u,y,v)=>[x+u*size,y*size,z+v*size]
  const branch=(a,b,s,c=bark)=>k.beam(p(...a),p(...b),s*size,c)
  const top=[rnd()*.4-.2,3.6+rnd()*.65,rnd()*.5-.25]
  branch([0,0,0],top,ginkgo?.365:.59)
  if(ginkgo)branch(top,[.08,9.4,.19],.215)
  if(!ginkgo){
   for(let i=0;i<4;i++)branch([0,0,0],[rnd()*.62-.31,1.7,rnd()*.56-.28],.25,i%2?0xa4987d:0x827967)
  }
  const offset=rnd()*6
  const count=ginkgo?8:6
  for(let j=0;j<count;j++){
   const a=offset+j*2.37,b=ginkgo?1.74-.148*j:3.4+rnd()*.81
   let u=b*Math.cos(a),v=b*Math.sin(a),h=ginkgo?5.45+.618*j:8.17+rnd()*2.17
   let start=ginkgo?[0,h-2.26,0]:top,elbow=[u*.64,h-1.74,v*.64]
   branch(start,elbow,ginkgo?.143:.284)
   branch(elbow,[u,h,v],ginkgo?.083:.149)
   const q=ginkgo?.61:1.14
   const out=[u+q*Math.sin(a),h+.93,v-q*Math.cos(a)]
   branch(elbow,out,ginkgo?.088:.162)
   if(!ginkgo)branch([u,h,v],[u*1.28,h+1.03,v*1.21],.094)
   const width=ginkgo?1.24+rnd()*.51:2.74+rnd()*.76
   const list=ginkgo?gold:planeLeaves
   list.push([...p(u,h,v),size*width,size*(ginkgo?2.02:2.34),size*width*.94,a,0xffffff])
   if(!ginkgo)list.push([...p(...out),size*1.95,size*1.82,size*2.04,a,0xffffff])
  }
  if(!ginkgo)planeLeaves.push([...p(0,10.38,0),size*4,size*3.05,size*4.1,offset,0xffffff])
  positions.push([x,z,ginkgo?3.6:5.23])
  for(let i=0;i<28;i++){
   let a=rnd()*6.28,r=.55+rnd()*(ginkgo?4.01:6.88)
   const w=.066+rnd()*.106
   litter.push([x+r*Math.cos(a),.213+rnd()*.016,z+r*Math.sin(a),w,.037,w*1.4,a,ginkgo?[0xe6a524,0xfecc36,0xeac029][i%3]:[0xcc6525,0xa74f20,0xd88827][i%3]])
  }
 }
 function row(from,to,spacing,off,ginkgo,min=.89,skip=()=>false){
  const [x,z]=from,dx=to[0]-x,dz=to[1]-z,L=Math.hypot(dx,dz)
  for(let side of [-1,1])for(let i=spacing*.41;i<L-1.44;i+=spacing){
   const X=x+(dx*i-dz*off*side)/L,Z=z+(dz*i+dx*off*side)/L
   if(Math.hypot(X+546,Z-89)<24||skip(i,side)||positions.some(([u,v])=>Math.hypot(u-X,v-Z)<5))continue
   const size=min+rnd()*.219
   // The stair flights and landing of 二村餐厅 interrupt the roadside row.
   // Keep the same number of trees, set back on the two grass verges.
   const [sx,sz]=localUV(...villageShopOrigin8,X,Z)
   if(ginkgo&&sx>-21&&sx<15&&sz>11&&sz<18){
    const bank=sx>7?[18.32,11.251,.56]:sx>0?[4.748,11.625,.63]:sx>-9?[-5.24,12.24,.627]:sx>-16?[-9.278,11.131,.73]:[-20.51,10.14,.72]
    tree(...localPoint(...villageShopOrigin8,bank[0],bank[1]),size*bank[2],true)
   }else if(ginkgo&&sx>-17&&sx<14&&sz>23&&sz<30){
    // Low edge of the playing field in flight 3 at 01:21.
    tree(X,Z,size*.53,true)
   }else tree(X,Z,size,ginkgo)
  }
 }
 // Chaoyang Rd, Cuizhu Rd and the approach past the three Beidashan blocks.
 row([-63,-82],[54,-92.8],7.53,5.13,true,.945)
 row([65,-233],[64,-184],8.12,5.42,true,1)
 row([220,-82.4],[350,-94.6],8.08,6.49,true,.932,(i,s)=>Math.abs(i-22)<6||Math.abs(i-118)<6)
 row(...northPath([[-71,0],[148,0]]),8.14,5.46,true,.752,(i,s)=>[0,70,119,216].some(n=>Math.abs(i-n)<5))
 // A double avenue of mature plane trees inside the west entrance.
 row(...westPath([[0,-17],[0,-134]]),11.75,8.51,false,1.08,(i,s)=>Math.abs(i-11)<5||Math.abs(i-49)<5||i>108)
 row([-638,112],[-592,100],11.4,7.43,false,1)
 row([-570,68],[-462,40],11.88,7.48,false,.93,(i,s)=>Math.abs(i-64)<7)
 row([-412,85],[-298,57],12.23,7.09,false,.926,(i,s)=>s==-1&&i>91||Math.abs(i-54)<6)
 // Keep the detailed avenue visible between existing satellite canopy points.
 T.splice(0,T.length,...T.filter(([x,z])=>!positions.some(([u,v,r])=>Math.abs(x-u)<r&&Math.abs(z-v)<r&&Math.hypot(x-u,z-v)<r)))
 const ginkgo=batch(new A.IcosahedronGeometry(1,0),new A.MeshStandardMaterial({flatShading:true}),gold)
 const platanus=batch(new A.IcosahedronGeometry(1,0),new A.MeshStandardMaterial({flatShading:true}),planeLeaves)
 const leaves=batch(new A.IcosahedronGeometry(1,0),mat(0xffffff),litter)
 leaves.castShadow=false
 ginkgo.name='银杏 · 朝阳路与翠竹路';platanus.name='梧桐 · 树人路';leaves.name='秋日落叶'
 const golds=[[0x97bf58,0x98bd5a,0xb1d463,0x73a14a],[0x4b8944,0x6ba647,0x397b40,0x88b850],[0xfed23b,0xebae18,0xffe264,0xf3be19],[0x99a899,0xa1aea6,0xc3c9b9,0xb7bcb7]]
 const sycamores=[[0x7daa56,0x5a8f54,0x8cb060,0x7dad57],[0x397932,0x46833a,0x2a7040,0x679c3b],[0xd16a27,0xb95128,0xe89535,0xdd8234],[0xc4c9c5,0xa3adac,0xafb9b6,0xc0c9ba]]
 return season=>{
  for(let [o,list,palette] of [[ginkgo,gold,golds],[platanus,planeLeaves,sycamores]]){
   list.forEach((_,i)=>o.setColorAt(i,new A.Color(palette[season][(i+Math.floor(i/7))%4])))
   o.instanceColor.needsUpdate=true
   const winter=season===3
   reshapeCrown(o,list,winter?.288:season===1?1.105:1,winter?.205:1)
  }
  const shades=[[0x407344,0x628c46,0x91b154],[0x24563f,0x326945,0x437d4c],[0x8d3e22,0xb75a2b,0xd67a37],[0x786e60,0x948776,0xa49e90]][season]
  redwoods.forEach((_,i)=>giants.setColorAt(i,new A.Color(shades[Math.floor(i%6/2)])))
  giants.instanceColor.needsUpdate=true
  reshapeCrown(giants,redwoods,season===3?.49:1,1)
  leaves.visible=season==2
  seasonColors.value=season
  snowStrength.value=Number(season==3)
  renderer.shadowMap.needsUpdate=true
  document.body.dataset.season=['spring','summer','autumn','winter'][season]
  if(typeof updateWeather=='function')updateWeather(season)
 }
}

// Snow is computed in the world frame. Up-facing slopes collect snow while
// vertical windows, signs, open water and sheltered walls stay legible.
function enableWinter(){
 const skip=new Set([...siteGlass,walkers.material,windowsMesh.material])
 const surfaceSnow=`
  if (uSnow > 0.5) {
   float up = smoothstep(.235, .845, vSnowUp);
   vec3 powder = vec3(.801, .875, .948);
   diffuseColor.rgb = mix(diffuseColor.rgb, powder, up * .936);
  }
 `
 const groundSnow=`
  vec3 rgb = diffuseColor.rgb;
  float plant = smoothstep(.022, .093, rgb.g - max(rgb.r, rgb.b));
  if (uSeason > 0.5 && uSeason < 1.5)
   diffuseColor.rgb = mix(rgb, rgb * vec3(.65, .89, .81), plant * .94);
  if (uSeason > 1.5 && uSeason < 2.5)
   diffuseColor.rgb = mix(rgb, rgb * vec3(1.17, .912, .821), plant * .89);
  if (uSnow > 0.5) {
   float water = smoothstep(.095,.23,rgb.b-rgb.r);
   float track = smoothstep(.115,.31,rgb.r-rgb.g);
   float road = smoothstep(.16,.39,min(rgb.b,min(rgb.r,rgb.g)));
   vec2 f=vMapUv*vec2(230.,191.);
   float drift = .04*sin(f.x+sin(f.y))+.026*cos(f.y*1.43-f.x);
   float level = mix(.57, .93, plant) + drift;
   level = mix(level, .36 + drift, track);
   level = mix(level, .244 + drift, road*(1.-plant));
   level = mix(level, .12, water);
   diffuseColor.rgb = mix(rgb * vec3(.84, .9, .96),vec3(.848,.902,.949),level);
  }
 `
 const visited=new Set()
 scene.traverse(o=>{
  const m=o.material
  if(!m?.isMeshStandardMaterial||skip.has(m)||visited.has(m)||o.userData.walker)return
  visited.add(m)
  const terrain=m===plane.material||o===sportScene.pitch||o===sportScene.gate
  if(m.map&&!terrain)return
  // Skip the surface of the pond, which is a separate mesh.
  if(o.poi?.n=='西潭'||o.material.color.getHex()==0x50a6a3)return
  m.onBeforeCompile=shader=>{
   shader.uniforms.uSeason=seasonColors
   shader.uniforms.uSnow=snowStrength
   const vary='varying float vSnowUp;\n'
   if(!terrain)shader.vertexShader=vary+shader.vertexShader.replace('#include <defaultnormal_vertex>',`#include <defaultnormal_vertex>
    vSnowUp = inverseTransformDirection(transformedNormal,viewMatrix).y;
   `)
   shader.fragmentShader=(terrain?'':vary)+'uniform float uSeason;\nuniform float uSnow;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+(terrain?groundSnow:surfaceSnow))
  }
  m.customProgramCacheKey=()=>terrain?'njfu-season-ground':'njfu-snow-height'
  m.needsUpdate=true
 })
 updateWeather($('season').selectedIndex)
}
// The particles use one transparent layer, avoiding a full WebGL redraw for
// every flake. In reduced-motion mode only the accumulated cover remains.
var weatherLayer,weatherContext,weatherFrame=0,weatherSeed=943,flakes=[],weatherLast=0
function updateWeather(season){
 if(!weatherLayer){
  const host=document.createElement('div')
  host.id='weather';host.setAttribute('aria-hidden','true')
  weatherLayer=document.createElement('canvas');host.append(weatherLayer);document.body.append(host)
  weatherContext=weatherLayer.getContext('2d')
  const redraw=()=>updateWeather($('season').selectedIndex)
  addEventListener('resize',redraw)
  document.addEventListener('visibilitychange',redraw)
  matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',redraw)
  const rnd=()=>((weatherSeed=weatherSeed*16807%2147483647)/2147483647)
  for(let i=0;i<491;i++)flakes.push([rnd(),rnd(),rnd(),rnd()*6.28])
 }
 const enabled=season==3&&!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 $('weather').hidden=!enabled
 cancelAnimationFrame(weatherFrame);weatherFrame=0
 if(!enabled)return
 const dpr=Math.min(devicePixelRatio,1.6)
 weatherLayer.width=Math.round(innerWidth*dpr);weatherLayer.height=Math.round(innerHeight*dpr)
 weatherContext.setTransform(dpr,0,0,dpr,0,0)
 const count=Math.min(flakes.length,Math.round(68+innerWidth*innerHeight/4200))
 function paintSnow(time){
  weatherFrame=requestAnimationFrame(paintSnow)
  if(time-weatherLast<32)return
  weatherLast=time
  const g=weatherContext,w=innerWidth,h=innerHeight,t=time*.001
  g.clearRect(0,0,w,h)
  g.fillStyle='#ffffff'
  for(let i=0;i<count;i++){
   const [u,v,depth,phase]=flakes[i],speed=20+depth*40
   const y=(v*(h+16)+t*speed)%(h+16)-8
   const x=(u*(w+66)+t*speed*.17+Math.sin(.6*t+phase)*17)%(w+66)-33
   g.globalAlpha=.49+.46*depth
   g.beginPath();g.arc(x,y,.63+depth*1.76,0,Math.PI*2);g.fill()
  }
 }
 weatherFrame=requestAnimationFrame(paintSnow)
}

function changeSeason(index){
 const select=$('season')
 if(select.selectedIndex===index)return
 select.selectedIndex=index
 select.dispatchEvent(new Event("change"))
}
function seasonShortcuts(){
 const links=[
  [['樱花大道','樱花大道',0],['老馆赏樱','老图书馆',1]],
  [['树人路绿荫','树人路',1],['西潭','西潭',0]],
  [['银杏 · 朝阳路','朝阳路',1],['梧桐 · 树人路','树人路',1]],
  [['雪中西门','西门',1],['老馆雪景','老图书馆',0]]
 ][$('season').selectedIndex]
 const host=$('seasonLinks')
 host.replaceChildren()
 for(const [title,name,view] of links){
  const b=document.createElement('button')
  b.textContent=title
  b.onclick=()=>{
   const place=places.find(o=>(o.base||o.n)==name)
   if(!place)return
   focusPlace(place)
   if(view)$('info').querySelectorAll('.look')[view]?.click()
  }
  host.append(b)
 }
}
Object.assign(looks,{
 '树人路':[[-712,133,5,-.76,.389,164],streetView(-797,158,-1.29,[0,2.12,-24],[0,5,-79],51)],
 '朝阳路':[[0,-86,6,.62,.5,165],streetView(0,0,0,[-55,2.22,-83.16],[-3,5.9,-87.8],53)],
 '翠竹路':[[-131,-372,6,-.01,.43,171],streetView(-147.1,-382.8,-.57,[-32,2.13,0],[22,5,0],50)]
})
Object.assign(aliases,{
 '朝阳路':'银杏大道 銀杏大道 银杏树 秋天 秋景 朝阳路银杏 秋色',
 '翠竹路':'翠竹路银杏 银杏大道 銀杏 银杏树',
 '树人路':'梧桐 梧桐树 梧桐大道 法桐 悬铃木 夏天 绿荫',
 '樱花大道':'春天 春樱 樱花季 赏樱',
 '西门':aliases.西门+' 雪景 雪天 冬雪'
})
for(let n of ['树人路','朝阳路','翠竹路'])specialTitles[n]=['俯瞰','林荫道']
