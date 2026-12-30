// e081ac90 overhead aligned to the old gym axis. Frame 04 00:31 locates
// the blue shed, clipped mini-pitch and basketball stanchions. Frame 03
// 02:49 gives the canopy, the two different pavements and volleyball part.
function outdoorCourts8(){
 const origin=[-197,-375,-.569]
 const k=kit(null,...origin),{box,fine,beam,pt,side,surface}=k
 const curb=0x9e9a8c,steel=0xadb3b4,ivory=0xe9e9df,green=0x365e51
 const glassBlue=0x8ca6ad,cream='#e9e1bc',courtLines='#eae8db'
 const pitches=[],rims=[]
 function rect(name,x,z,w,d,y,draw,ppm=14){
  const [X,Z]=pt(x,z)
  const o=sportSurface(X,Z,y,w,d,-.569,ppm,draw)
  pitches.push([name,o])
 }
 function fence(a,b,h=3.8,base=.28){
  const [x,z]=a,[u,v]=b,len=Math.hypot(u-x,v-z)
  const rail=side((x+u)/2,(z+v)/2,-Math.atan2(v-z,u-x)),n=Math.ceil(len/3.45)
  rail.fine(0,base+.078,0,len,.156,.24,curb)
  for(let y of [.19,h*.5,h-.05])rail.fine(0,base+y,0,len,.069,.079,green)
  for(let j=0;j<=n;j++)rail.fine(len*(j/n-.5),base+h*.5,0,.112,h,.117,green)
  // Fine net panels are drawn together, in one transparent mesh.
  netPanel([x,base,z],[u,base,v],h,len,.236)
 }
 const points=[],uv=[],tri=[]
 function netPanel(p,q,h,w,size){
  let i=points.length/3
  for(let [x,y,z] of [p,q])for(let dy of [0,h]){
   const [X,Z]=pt(x,z);points.push(X,y+dy,Z)
  }
  uv.push(0,0,0,h/size,w/size,0,w/size,h/size)
  tri.push(i,i+1,i+3,i,i+3,i+2)
 }
 function installNets(){
  const c=document.createElement('canvas');c.width=c.height=32
  const g=c.getContext('2d')
  g.fillStyle='#465d53';g.fillRect(0,0,32,2);g.fillRect(0,0,2,32)
  const tex=new A.CanvasTexture(c);tex.colorSpace=A.SRGBColorSpace
  tex.wrapS=tex.wrapT=A.RepeatWrapping;tex.anisotropy=4
  const geo=new A.BufferGeometry()
  geo.setAttribute('position',new A.Float32BufferAttribute(points,3))
  geo.setAttribute('uv',new A.Float32BufferAttribute(uv,2))
  geo.setIndex(tri)
  const o=mesh(geo,new A.MeshBasicMaterial({map:tex,transparent:true,opacity:.71,depthWrite:false,side:A.DoubleSide}))
  o.castShadow=o.receiveShadow=false
 }
 function disk(g,x,z,r,a=0,b=2*Math.PI){
  g.beginPath();g.arc(x,z,r,a,b);g.stroke()
 }
 function seg(g,x,z,u,v){g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.stroke()}
 // Tennis, two transverse courts plus a row of five looking towards the pool.
 const tennis=[[-83.5,-9.66,true],[-50.56,-9.66,true]]
 for(let j=0;j<5;j++)tennis.push([-101.486+j*14.382,13.423,false])
 rect('网球场',-72.8,6.68,74.7,47.06,.252,g=>{
  g.translate(72.8,-6.68);g.fillStyle='#9f6762'
  g.fillRect(-110.15,-1.28,74.7,31.5);g.fillRect(-101.68,-16.848,66.23,16.73)
  for(const [x,z,cross] of tennis){
   g.save();g.translate(x,z);if(cross)g.rotate(Math.PI/2)
   g.fillStyle='#626d67';g.strokeStyle=cream;g.lineWidth=.082
   g.fillRect(-5.48,-11.88,10.96,23.76);g.strokeRect(-5.48,-11.88,10.96,23.76)
   g.strokeRect(-4.105,-11.88,8.21,23.76);g.strokeRect(-4.105,-6.4,8.21,12.8)
   seg(g,0,-6.4,0,6.4);g.restore()
  }
 })
 for(const [x,z,cross] of tennis){
  const dx=cross?0:6.041,dz=cross?6.041:0
  netPanel([x-dx,.26,z-dz],[x+dx,.26,z+dz],.947,12.082,.082)
  for(let t of [-1,1])fine(x+t*dx,.82,z+t*dz,.084,1.122,.093,green)
  beam([x-dx,1.204,z-dz],[x+dx,1.204,z+dz],.056,ivory)
 }
 let outline=[[-101.68,-16.85],[-35.45,-16.85],[-35.45,30.04],[-110.15,30.04],[-110.15,-1.28],[-101.68,-1.28],[-101.68,-16.85]]
 for(let i=1;i<outline.length;i++)fence(outline[i-1],outline[i],4.57)
 // The volleyball deck is higher than the old gym apron; V4 01:05–01:10
 // shows the splayed stair, railing and blue notice board at the near corner.
 box(49.973,1.363,7.417,22.652,2.483,62.521,0x9b9b8f)
 rect('排球场',49.973,7.417,22.62,62.481,2.651,g=>{
  g.fillStyle='#82a06d';g.fillRect(-12,-32,24,64)
  g.lineWidth=.091;g.strokeStyle=cream
  for(let z of [-20,0,20]){
   g.strokeRect(-9,z-4.5,18,9)
   for(const x of [-3,0,3])seg(g,x,z-4.5,x,z+4.5)
  }
 })
 for(let z of [-12.58,7.42,27.42]){
  for(let dz of [-5.15,5.15])fine(49.973,3.936,z+dz,.113,2.57,.115,0x737970)
  fine(49.97,5.04,z,.083,.066,10.34,ivory)
  netPanel([49.97,4.11,z-5.1],[49.97,4.11,z+5.1],.94,10.21,.13)
 }
 for(const [a,b] of [[[38.7,-23.8],[61.27,-23.8]],[[61.27,-23.8],[61.27,38.68]],[[61.27,38.68],[38.7,38.68]],[[38.7,38.68],[38.7,27.11]],[[38.7,19.61],[38.7,-23.8]]])fence(a,b,3.15,2.618)
 for(let j=0;j<12;j++){
  const top=2.614-j*.2
  box(38.522-j*.374,top/2,23.419,.421,top,7.53+j*.542,0x9a978d)
  fine(38.327-j*.374,top,23.419,.07,.072,7.604+j*.542,0xc4bfb2)
 }
 for(let s of [-1,1])beam([38.72,3.51,23.419+s*3.746],[34.03,1.147,23.419+s*6.88],.065,green)
 box(38.29,1.35,31.51,.25,1.663,5.383,0x6c9ba9)
 box(38.29,2.22,31.51,.84,.123,5.46,0x689cae)
 for(let j=0;j<3;j++)fine(38.143,1.49,29.85+j*1.68,.079,1.04,1.322,0xcbdbd4)
 // The uncovered courts have two surfaces. There are two bright sets of
 // line markings next to the small pitch and a noticeably paler middle zone.
 const courtX=[72.16,88.85,105.54,122.96,140.1]
 const courtZ=[-7.43,23.633,55.74]
 rect('篮球场',106.06,28.28,86.04,104.88,.298,g=>{
  g.translate(-106.06,-28.28);g.fillStyle='#998f86';g.fillRect(63.04,-24.16,86.04,104.88)
  g.fillStyle='#84858a';g.fillRect(114.29,-24.16,34.79,104.88)
  g.fillStyle='#717376';g.fillRect(63.04,38.3,86.04,42.54)
  for(const x of courtX)for(const z of courtZ){
   if(z>36)continue // the floor inside the shed cannot be read in full
   g.strokeStyle=x<114?'rgba(223,214,183,.41)':courtLines;g.lineWidth=.116
   g.strokeRect(x-7.375,z-13.89,14.75,27.78)
   disk(g,x,z,1.8);seg(g,x-7.375,z,x+7.375,z)
   for(let s of [-1,1]){
    g.strokeRect(x-2.422,z+s*13.89,4.844,-s*5.8)
    disk(g,x,z+s*8.09,1.789)
    disk(g,x,z+s*12.3,6.599,s===1?Math.PI:0,s===1?Math.PI*2:Math.PI)
    for(let dx of [-6.599,6.599])seg(g,x+dx,z+s*12.3,x+dx,z+s*13.89)
   }
  }
 })
 for(let x of courtX)for(let z of courtZ.slice(0,2))for(let s of [-1,1]){
  box(x,1.972,z+s*14.64,.179,3.41,.23,green)
  box(x,3.46,z+s*13.68,.157,.162,2.057,green)
  beam([x,2.722,z+s*14.64],[x,3.477,z+s*13.41],.138,green)
  fine(x,3.883,z+s*12.636,1.779,1.056,.109,glassBlue)
  for(let dy of [-.512,.512])fine(x,3.883+dy,z+s*12.566,1.829,.059,.08,ivory)
  for(let dx of [-.882,.882])fine(x+dx,3.883,z+s*12.566,.059,1.092,.08,ivory)
  const [X,Z]=pt(x,z+s*12.206)
  rims.push([X,3.346,Z,1,1,1,0,0xb05f36])
 }
 batch(new A.TorusGeometry(.229,.031,5,14).rotateX(halfPI),mat(0xffffff),rims)
 for(const [a,b] of [[[63.061,-24.061],[149.016,-24.061]],[[114.215,-24.061],[114.215,37.77]],[[149.016,-24.061],[149.016,38.171]],[[63.1,-24.061],[63.1,36.16]]])fence(a,b,4.183)
 // White double-pitch canopy with a blue spine and alternating truss webs.
 for(let s of [-1,1]){
  const x=106,z=58.92
  surface([[62.32,10.96,z],[149.94,10.96,z],[149.94,9.524,z+s*21.724],[62.32,9.524,z+s*21.724]],0xe5e6e4,[0,1,2,0,2,3])
  box(x,9.419,z+s*21.71,87.66,.22,.19,0x4f87a5)
  for(let j=0;j<=7;j++){
   const u=63.51+12.189*j
   box(u,4.774,z+s*20.11,.359,9.27,.343,steel)
   beam([u,10.78,z],[u,9.326,z+s*21.51],.205,steel)
   beam([u,8.479,z],[u,8.479,z+s*20.43],.191,steel)
   for(let l=0;l<10;l++){
    const start=l%2===0?8.47:10.71-l*.134,end=l%2===0?10.71-(l+1)*.134:8.47
    beam([u,start,z+2.021*l*s],[u,end,z+2.021*(l+1)*s],.093,steel)
   }
  }
  for(let j=0;j<19;j++)fine(x,10.888-j*.073,z+s*(1.12*j+1.1),87.535,.043,.049,0xc8cdd2)
 }
 box(106.1,10.998,58.92,87.69,.16,1.35,0x5598c7)
 // Small fenced pitch. The south-east corner is cut off by the track.
 rect('小足球场',169.39,-6.93,36.76,34.224,.351,g=>{
  g.beginPath();g.moveTo(-18.38,-17.112);g.lineTo(18.38,-17.112);g.lineTo(18.38,6.872);g.lineTo(6.32,17.112);g.lineTo(-18.38,17.112);g.closePath();g.clip()
  for(let i=0;i<8;i++){g.fillStyle=i%2?'#4c7847':'#426f4a';g.fillRect(-18.4,-17.13+i*4.29,36.92,4.31)}
  g.lineWidth=.097;g.strokeStyle='#d0d7b3'
  g.strokeRect(-16.78,-14.56,33.56,20.42);seg(g,0,-14.56,0,5.87);disk(g,0,-4.35,3.021)
  for(let s of [-1,1])disk(g,16.78*s,-4.35,5.576,s>0?Math.PI/2:-Math.PI/2,s>0?Math.PI*1.5:Math.PI/2)
 })
 for(let s of [-1,1]){
  const x=169.39+16.78*s
  fine(x,2.29,-11.28,.124,.127,3.87,ivory)
  for(let dz of [-1.879,1.879]){
   fine(x,1.302,-11.28+dz,.131,2.02,.127,ivory)
   beam([x,2.29,-11.28+dz],[x+1.08*s,.341,-11.28+dz],.088,ivory)
  }
  netPanel([x+.95*s,.351,-13.16],[x+.95*s,.351,-9.4],1.87,3.76,.16)
 }
 const rim=[[150.94,-24],[187.76,-24],[187.76,-.08],[175.68,10.12],[151.08,10.12],[150.94,-24]]
 for(let i=1;i<rim.length;i++)fence(rim[i-1],rim[i],4.189)
 box(161.788,1.987,12.758,21.9,3.596,4.767,0xf1f1e6)
 for(let s of [-1,1]){
  for(let i=0;i<5;i++){
   const x=153.37+i*4.116
   k.glass(x,2.144,12.758+s*2.391,1.709,1.49,.12,0x556975)
   fine(x,2.17,12.758+s*2.503,.066,1.56,.132,ivory)
  }
  surface([[150.34,4.391,12.76],[173.24,4.391,12.76],[173.24,3.815,12.76+s*2.744],[150.34,3.815,12.76+s*2.744]],0x68a2c3,[0,1,2,0,2,3])
 }
 box(190.323,1.965,-17.85,4.624,3.56,8.534,0x548ebf)
 fine(190.323,3.789,-17.85,4.951,.213,8.93,0x4382bb)
 // Keep the tree line outside the court fencing.
 T.splice(0,T.length,...T.filter(([x,z])=>{
  const [u,v]=localUV(...origin,x,z)
  return !(u>34&&u<188&&v>-25&&v<36||u>62&&u<150&&v>33&&v<81||u<-32&&u>-111&&v>-17&&v<31)
 }))
 installNets();k.finish()
 return pitches
}

// The roof edge seen on the ground is ochre. The continuous pass at
// V5 00:31 and reverse view V3 02:08 show a flat service roof behind it.
function jiaCrown8(k){
 const {box,fine,beam,surface}=k,ochre=0xc78b4e,edge=0xd4a267
 box(0,14.046,0,77.22,.217,16.524,0x876043)
 const corners=[[38.66,14.108,8.336],[-38.66,14.108,8.336],[-38.66,14.108,-8.336],[38.66,14.108,-8.336]]
 const inner=corners.map(([x,y,z])=>[Math.sign(x)*37.38,14.893,Math.sign(z)*6.937])
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  surface([corners[i],corners[j],inner[j],inner[i]],ochre,[0,1,2,0,2,3])
  beam(corners[i],corners[j],.169,edge)
  beam(corners[i],inner[i],.188,edge)
  beam(inner[i],inner[j],.139,0x775c48)
 }
 for(let s of [-1,1]){
  for(let i=-102;i<=102;i++)beam([i*.376,14.134,8.328*s],[i*.364,14.924,6.94*s],.061,edge)
  box(0,14.644,s*6.89,74.71,.55,.203,0x77726c)
  box(s*37.328,14.644,0,.205,.55,13.831,0x78716b)
 }
 box(0,14.285,0,75.02,.257,14.35,0x5d5655)
 for(let x of [-34.51,-.93,34.32]){
  box(x,14.992,-3.21,3.16,1.866,3.772,0x8b827a)
  fine(x,15.913,-3.21,3.422,.162,4.051,0x716d6a)
 }
 for(let j=-3;j<=3;j++)fine(j*9.384,14.48,0,.195,.166,13.614,0xc1bbab)
 for(let z of [-5.61,1.68])fine(0,14.595,z,74.283,.164,.166,0xaaa69d)
 T.push([...k.pt(21.23,9.73),6.26],[...k.pt(-16.34,9.45),3.5])
}
// Corrugated rust-red roofs adjoining the covered court. These two volumes
// are already present in V7. Only the visible walls and roof profiles change.
function courtSheds8(k,long){
 const {box,fine,glass,surface,beam}=k
 const w=long?84:39,d=long?19.6:24,h=long?5.66:6.48
 const clay=long?0xa15940:0x9a5740
 box(0,h/2,0,w,h,d,0xe1e2d9)
 if(long)for(let s of [-1,1]){
  for(let i=-8;i<=8;i++){
   let x=4.72*i
   glass(x,3.49,s*(d*.5+.071),3.57,2.58,.208,0x52636b)
   fine(x,3.98,s*(d*.5+.216),3.61,.086,.096,0xccc8bc)
   for(let j=-2;j<=2;j++)fine(x+j*.692,3.49,s*(d*.5+.216),.079,2.59,.096,0xdbdbd2)
  }
 }
 for(let s of [-1,1]){
  let slope=long?1.598:1.351,a=w/2+.336,b=d/2+.51
  const y=h+slope
  surface([[-a,y,0],[a,y,0],[a,h,b*s],[-a,h,b*s]],clay,[0,1,2,0,2,3])
  surface([[a*s,h,-b],[a*s,y,0],[a*s,h,b]],0xd7d9d0,[0,1,2])
  fine(0,h,b*s,w+.79,.214,.18,0xc8bdb2)
  for(let x=-a+.16;x<a;x+=.362)beam([x,y+.025,0],[x,h+.025,b*s],.065,Math.sin(x*2.2)>.24?0xe5c6a8:0xb88873)
 }
 if(long){
  fine(0,7.284,0,84.52,.24,.402,0x977266)
 }else{
  box(8.38,7.516,.65,19.516,2.12,19.578,0xdcdacc)
  for(let j=0;j<5;j++)glass(.84+j*3.56,8.067,-9.178,1.826,.78,.122,0x555c5e)
  box(8.38,8.636,.65,20.375,.251,20.285,clay)
  for(let j=0;j<45;j++)fine(-1.527+j*.442,8.81,.65,.078,.106,20.21,0xc48462)
 }
}
