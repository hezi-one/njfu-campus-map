// A single batched shell for the surrounding blocks; repeated facade bays
// use a small local texture instead of thousands of separate window meshes.
function makeSurroundings(){
 const [lots,roads,water,trees,border]=surroundings
 const root=new A.Group();root.name='校园周边';scene.add(root)
 // Let the campus stand out. Peripheral blocks retain their V7 geometry and recognisable colours at street level.
 const contextMix={value:.68}
 root.tone=zoom=>{contextMix.value=Math.max(0,Math.min(.76,(2.7-zoom)*.52))}
 function limestone(material){
  material.onBeforeCompile=shader=>{
   shader.uniforms.uContext=contextMix
   shader.fragmentShader='uniform float uContext;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float luminance=dot(outgoingLight,vec3(.2126,.7152,.0722));
    vec3 stone=vec3(1.08,1.009,.907)*luminance;
    outgoingLight=mix(outgoingLight,stone,uContext);
    #include <opaque_fragment>
   `)
  }
  material.customProgramCacheKey=()=>'warm-perimeter-v8'
 }
 const add=o=>{root.add(o);return o}
 const layer=document.createElement('canvas');layer.width=3972;layer.height=3264
 const g=layer.getContext('2d');g.scale(1.2,1.2);g.translate(1740,1290)
 const path=p=>{g.beginPath();for(const v of p)g.lineTo(...v)}
 function stroke(p,w,color,dash=[]){path(p);g.strokeStyle=color;g.lineWidth=w;g.setLineDash(dash);g.stroke()}
 function paint(p,color){path(p);g.fillStyle=color;g.fill()}
 g.fillStyle='#b1b7a7';g.fillRect(-1740,-1290,3310,2720)
 g.lineCap=g.lineJoin='round'
 for(const p of water){stroke(p,7,'#99b397');paint(p,'#76b4ba')}
 for(const [x,z,r] of trees){
  g.beginPath();g.arc(x,z,r*1.55,0,Math.PI*2);g.fillStyle='#68905539';g.fill()
 }
 for(const [p,,w,t] of roads)stroke(p,w+3.4,t==2?'#bab5a4':'#e5e0d0')
 for(const [p,,w,t] of roads){
  if(t==1)stroke(p,w+2.3,'#888e89')
  stroke(p,w,t==2?'#717975':w<4?'#e5dfcc':w<7?'#bcbdb3':'#a6aaa7')
  if(w>=7)stroke(p,.52,'#fff4d8',[4,5])
  if(t==2)stroke(p,1.28,'#cbc8b6',[2,1])
 }
 for(const [p] of lots){
  stroke(p,7.4,'#504a3b21');stroke(p,3.3,'#3e392e38');paint(p,'#bdbdaf')
 }
 for(const p of border){stroke(p,4,'#fff5dfce');stroke(p,2.3,'#16705b',[11,6])}
 // Keep the edge readable above the campus aprons at larger scales.
 for(const p of border){
  const line=new A.Line(new A.BufferGeometry().setFromPoints(p.map(([x,z])=>new A.Vector3(x,.49,z))),new A.LineDashedMaterial({color:0x075b43,dashSize:16,gapSize:7}))
  line.computeLineDistances();add(line)
 }
 const map=new A.CanvasTexture(layer);map.colorSpace=A.SRGBColorSpace;map.anisotropy=4
 const ground=add(mesh(new A.PlaneGeometry(3310,2720),new A.MeshStandardMaterial({map}),.052))
 ground.rotation.x=-halfPI;ground.position.set(-85,.052,70);ground.castShadow=false
 const tile=document.createElement('canvas');tile.width=tile.height=128
 const t=tile.getContext('2d')
 t.fillStyle='#ffffff';t.fillRect(0,0,128,128)
 t.fillStyle='#adb3b1';t.fillRect(0,117,128,5)
 t.fillStyle='#697579';t.fillRect(20,21,88,71)
 t.fillStyle='#859da6';t.fillRect(23,28,81,60)
 t.fillStyle='#e8ebe8';t.fillRect(61,23,5,65);t.fillRect(21,40,86,4)
 t.fillStyle='#b8bebc';t.fillRect(16,92,97,8)
 t.fillStyle='#f8f7f0';t.fillRect(16,89,97,5)
 const windows=new A.CanvasTexture(tile);windows.wrapS=windows.wrapT=A.RepeatWrapping;windows.colorSpace=A.SRGBColorSpace;windows.anisotropy=4
 const xyz=[],rgb=[],uv=[],trim=[],needles=[],stems=[]
 function vertex(x,y,z,u,v,c){xyz.push(x,y,z);rgb.push(c.r,c.g,c.b);uv.push(u,v)}
 const palette=[0xefe1cd,0xefe7db,0xe1ded3,0xe6d6bd,0xe3e3db]
 for(const [id,[poly,name,kind,x,z,a,w,d,n]] of lots.entries()){
  const hall=kind=='hall',tower=kind=='tower',home=kind=='home',h=hall?16:n*(home?3.08:3.61)
  const wall=new A.Color(tower?0xb4ccd1:hall?0xebe8de:palette[id%5])
  const roof=new A.Color(home?[0x99887e,0x9c9b96,0xb88a79,0x989d9f][id%4]:0xb9b8b1)
  const points=poly.slice(0,-1).map(([x,z])=>new A.Vector2(x,z))
  for(const tri of A.ShapeUtils.triangulateShape(points,[]))for(const j of tri){
   const v=points[j];vertex(v.x,h,v.y,.05,.94,roof)
  }
  for(let i=1;i<poly.length;i++){
   const [X,Z]=poly[i-1],[U,V]=poly[i],L=Math.hypot(U-X,V-Z),count=L<6?0:Math.round(L/(home?3.7:4.6))
   const face=[[X,0,Z,0,0],[U,0,V,count,0],[U,h,V,count,n],[X,h,Z,0,n]]
   for(const j of [0,1,2,0,2,3])vertex(...face[j],wall)
   if(L>6)trim.push([(X+U)/2,h+.19,(Z+V)/2,L,.52,.43,-Math.atan2(V-Z,U-X),home?0xd3c7b5:0xe0e0d9])
  }
  function detail(u,y,v,l,H,D,c){
   const [X,Z]=localPoint(x,z,a,u,v)
   trim.push([X,y,Z,l,H,D,a,c])
  }
  if(hall){
   // Long parallel, ribbed roofs and glazed entrance on Longpan Rd.
   for(let i=-3;i<=3;i++){
    detail(0,h+.81,i*13,242,1.73,12.28,0xeceae0)
    detail(0,h+1.74,i*13,240,.25,1.79,0xb5c2c6)
   }
   detail(0,6,61,68,12,14,0x618291)
   detail(0,12.3,63,78,1,24,0xf2eddf)
   for(let i=-4;i<=4;i++)detail(i*8,6,72,.95,12,.95,0xe9e3d9)
  }else if(tower){
   detail(0,h+1,0,w*.63,2.7,d*.65,0xa2aaae)
   detail(0,h+3,0,w*.41,1.84,d*.32,0x757e81)
  }else if(w>15&&d>6){
   const count=Math.min(5,Math.ceil(w/24))
   for(let i=0;i<count;i++){
    let u=((i+.5)/count-.5)*w
    detail(u,h+.69,0,4.4,1.38,3.5,0xd6d3c5)
    detail(u,h+1.46,0,4.73,.19,3.89,0x9a9fa1)
   }
  }
 }
 const geo=new A.BufferGeometry()
 for(let [name,arr,size] of [['position',xyz,3],['color',rgb,3],['uv',uv,2]])geo.setAttribute(name,new A.Float32BufferAttribute(arr,size))
 geo.computeVertexNormals()
 const walls=add(mesh(geo,new A.MeshStandardMaterial({map:windows,vertexColors:true,side:A.DoubleSide})))
 walls.name='周边建筑'
 const roofs=add(batch(new A.BoxGeometry(),mat(0xffffff),trim))
 trees.forEach(([x,z,r],i)=>{
  needles.push([x,r*1.25,z,r,r*1.11,r,i,0xffffff])
  stems.push([x,r*.47,z,.75,r,.75,i,0x86755b])
 })
 const leaves=add(batch(new A.IcosahedronGeometry(1),mat(0xffffff),needles))
 add(batch(new A.BoxGeometry(),mat(0xffffff),stems)).castShadow=false
 const seasons=[[0x7da36c,0x638861,0x91aa6b],[0x517a54,0x427a52,0x7b9a57],[0xc8904b,0xa15c37,0x829352],[0xb9cac9,0x8fa6a1,0xe0ebeb]]
 root.traverse(o=>{if(o.material?.isMeshStandardMaterial)limestone(o.material)})
 root.refresh=()=>{
  const k=$('season').selectedIndex
  trees.forEach((_,i)=>leaves.setColorAt(i,new A.Color(seasons[k][i%3])))
  leaves.instanceColor.needsUpdate=true
  ground.material.color.set(k===3?0xcddfed:0xffffff)
  walls.material.color.set(k===3?0xe6f1ff:0xffffff)
 }
 return root
}
function cityView(show){
 if(show&&!outside)outside=makeSurroundings()
 if(outside){outside.visible=show;if(show)outside.refresh()}
 renderer.shadowMap.needsUpdate=true
 document.body.classList.toggle('city',show)
 for(const id of ['campusOnly','context'])$(id).setAttribute('aria-pressed',String((id==='context')===show))
 $('home').click()
}
$('campusOnly').onclick=()=>cityView(false)
$('context').onclick=()=>cityView(true)
$('season').addEventListener('change',()=>outside?.refresh())
function cityFrame(){
 if(outside?.visible){
  X=-169;Z=-107;angle=-.298;elev=.652
  zoom=innerWidth>760?Math.max(1.02,Math.min(1.318,.85*innerWidth/innerHeight)):1.014
 }
}


// Keep city landmarks separate from the editable campus IDs.
for(const [poly,name,kind,x,z,a,w,d,n] of surroundings[0]){
 if(!name)continue
 place(poly,name,n*3.61+12,'校园周边')
 const o=places.at(-1)
 o.city=true
 const b=document.createElement('button')
 b.textContent=name;b.hidden=true;b.className='cityLabel';b.onclick=()=>focusPlace(o)
 o.e=b;$('labels').append(b)
 looks[name]=[[x,z,n*1.72,a+.25,.72,Math.max(w,d)*1.63+93],[x,z,4,0,1.55,Math.max(w,d)*1.55+255]]
 specialTitles[name]=['近景','周边']
}

