// DT43 航拍01、02 与 e081ac90 卫星图。朝北的图上，直道加长段在西，门球双场在东南。
// Use a separate pitch texture for the thin lane and court lines at ground level.
function sportSurface(x,z,y,w,d,yaw,ppm,paint){
 const c=document.createElement('canvas')
 c.width=Math.round(w*ppm);c.height=Math.round(d*ppm)
 const g=c.getContext('2d');g.translate(c.width/2,c.height/2);g.scale(ppm,ppm);paint(g)
 const tex=new A.CanvasTexture(c);tex.colorSpace=A.SRGBColorSpace;tex.anisotropy=8
 const shape=new A.PlaneGeometry(w,d);shape.rotateX(-Math.PI/2)
 const o=mesh(shape,new A.MeshStandardMaterial({map:tex,alphaTest:.42,roughness:1}),y)
 o.position.set(x,y,z);o.rotation.y=yaw;o.castShadow=false
 return o
}
function newFieldTexture(g){
 function shape(color,p){
  g.fillStyle=color;g.beginPath();for(const [x,z] of p)g.lineTo(x,z);g.closePath();g.fill()
 }
 function stadium(r,c){
  g.beginPath();g.roundRect(-r,-41.5-r,2*r,83+2*r,r)
  if(c){g.fillStyle=c;g.fill()}else g.stroke()
 }
 function seg(x,z,u,v){g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.stroke()}
 const red='#b85c50',boundary='#fbf3df'
 stadium(48,'#62936b')
 // 04 00:30. Mint runoff turns into the angled approach to the small blue building.
 shape('#72aa8e',[[-59.8,-76.6],[-56.4,-79.3],[-41,-79.3],[-17.92,-73.47],[-28.41,-60.51],[-38.72,-45.88],[-59.8,-45.88]])
 shape('#64997c',[[-59.8,-55.08],[-37.12,-55.08],[-30.12,73.4],[-59,73.4]])
 shape(red,[[-48.4,-69],[-35.36,-69],[-35.36,69],[-48.4,69]])
 stadium(46.5,red)
 g.lineWidth=.11;g.strokeStyle='#f9e8d3'
 for(let i=0;i<=8;i++){
  const r=45.724-1.253*i
  stadium(r)
  const a=.25+i*.173
  seg((r-1.3)*Math.sin(a),41.5+(r-1.3)*Math.cos(a),r*Math.sin(a),41.5+r*Math.cos(a))
 }
 // V4 00:30: start board says 1..10. The western straight has its own
 // extension, while the bend has eight lanes.
 const lane=1.253,edge=-48.23
 g.font='bold 1.02px Arial';g.textAlign='center';g.fillStyle=boundary
 for(let i=0;i<=10;i++){
  let x=edge+lane*i
  seg(x,-65,x,-41.51);seg(x,41.51,x,66)
  if(i<=1)seg(x,-41.51,x,41.51)
 }
 for(let z of [-65,41.5]){
  seg(edge,z,edge+10*lane,z)
  if(z<0){
   // 04 00:30.2. A separate number band faces the approach, ahead of the line.
   g.strokeRect(edge,z-2.15,lane*10,2.15)
   g.save();g.translate(edge+lane*5,z-1.558);g.rotate(Math.PI)
   for(let i=0;i<10;i++)g.fillText(10-i,lane*(4.5-i),.375,1.02)
   g.restore()
  }else for(let i=0;i<10;i++)g.fillText(10-i,edge+lane*(i+.5),z-.39,1.06)
 }
 for(const z of [-40,-20,0,20])for(let i=0;i<10;i++)seg(edge+i*lane,z,edge+.53+i*lane,z)
 g.fillStyle=red;g.fillRect(-55,-40,1.65,81)
 g.fillStyle='#c5b88e';g.fillRect(-56,-47,4,7);g.fillRect(-56,41,4,7)
 // The cross-pitch bands terminate at the end lines, not the running track.
 g.fillStyle='#508c4c';g.fillRect(-33,-52.2,66,104.4)
 // V3 01:02: 14 light strips separated by 13 dark strips. At both
 // ends the brighter turf extends to the running track.
 for(let i=0;i<27;i++){g.fillStyle=i%2?'#3f7740':'#87a547';g.fillRect(-33,-52.2+i*104.4/27,66,104.4/27+.021)}
 g.lineWidth=.16;g.strokeStyle=boundary;g.fillStyle=boundary
 g.strokeRect(-31.5,-51,63,102);seg(-31.5,0,31.5,0)
 g.beginPath();g.arc(0,0,9.15,0,2*Math.PI);g.stroke()
 for(let s of [-1,1]){
  for(const [w,d] of [[40.2,16.5],[18.4,5.5]])g.strokeRect(-w/2,s*51,w,-s*d)
  const a=Math.asin(5.5/9.15)
  g.beginPath();g.arc(0,s*40,9.15,s<0?a:Math.PI+a,s<0?Math.PI-a:2*Math.PI-a);g.stroke()
  for(let u of [-1,1]){g.beginPath();g.arc(u*31.5,s*51,1,Math.atan2(-s,-u)-Math.PI/4,Math.atan2(-s,-u)+Math.PI/4);g.stroke()}
 }
 for(let z of [-40,0,40]){g.beginPath();g.arc(0,z,.21,0,2*Math.PI);g.fill()}
}
function sportsFineV7(){
 const pitch=sportSurface(-4,-189,.222,120,180,0,17,newFieldTexture)
 const gate=sportSurface(59,-127,.235,15.7,34,.059,27,g=>{
  g.fillStyle='#ac5143';g.fillRect(-7.85,-17,15.7,34)
  for(let s of [-1,1]){
   g.fillStyle='#538d58';g.fillRect(-6.85,s*8.5-7.48,13.7,14.96)
   g.strokeStyle='#eee9cc';g.lineWidth=.10
   g.strokeRect(-6.87,s*8.5-7.49,13.74,14.98);g.strokeRect(-7.66,s*8.5-8.30,15.32,16.6)
  }
 })
 const g=kit(null,59,-127,.059),silver=0x8b9c9a,ivory=0xf1eee3
 // Existing three wickets retained as schematic markers, without inferring hidden fittings.
 {
 const g=kit(null,60,-127,0)
 for(const [x,z] of [[-4,-7],[4,1],[-3,8]]){
  g.fine(x-.35,.38,z,.045,.76,.045,0xdce1d2);g.fine(x+.35,.38,z,.045,.76,.045,0xdce1d2);g.fine(x,.76,z,.74,.045,.045,0xdce1d2)
 }
 g.fine(0,.53,0,.10,1.06,.10,0xbce2d1);g.finish()
 }
 gateballSeats8(g)
 g.finish()
 const k=kit(null,0,0,0),leaves=[],buds=[]
 const line=[[43.3,-244.9],[48,-190],[49.1,-145],[65.85,-144.45],[67.9,-110.6],[51.7,-109.5],[49.1,-145]]
 for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[u,v]=line[i],dx=u-x,dz=v-z,L=Math.hypot(dx,dz),a=-Math.atan2(dz,dx),f=k.side((x+u)/2,(z+v)/2,a)
  const n=Math.ceil(L/2.65)
  f.box(0,.72,0,L,1.07,.42,0xb6afa2)
  f.fine(0,1.29,0,L,.12,.53,0xd1ccc0)
  for(let y of [1.47,2.77])f.fine(0,y,0,L,.064,.075,silver)
  for(let j=0;j<=n*10;j++)f.fine(L*(j/(n*10)-.5),2,0,j%10?.036:.102,1.53,j%10?.042:.125,j%10?0x718d8c:0x647a7c)
  if(i<=2)for(let j=0;j<L/.92;j++){
   const t=j*.92/L,px=x+dx*t,pz=z+dz*t,ny=1.13+.22*Math.sin(j*1.9)
   leaves.push([px+.23,ny,pz,.47,.64,.58,j*.43,j%3===0?0x527e42:0x376c38],[px-.28,ny-.18,pz,.51,.48,.59,j*.22,0x648a45])
   for(let b=0;b<3;b++)buds.push([px+.44*Math.cos(j*4+b*2),ny+.46+.19*Math.sin(b+j),pz+.31*Math.sin(j*7+b),.126,.106,.126,j,[0xd4587e,0xf2b0b6,0xe98499][(b+j)%3]])
  }
 }
 // Raised seating, two banks separated by stairs on the hill side.
 for(let z of [-206,-166])for(let r=0;r<5;r++)k.box(51.3+r*1.03,.45+.18*r,z,1.05,.54+.36*r,34,0xbbb5a8)
 for(let z of [-225,-186,-146])for(let r=0;r<10;r++)k.box(50.99+r*.524,.29+.09*r,z,.53,.31+.18*r,3.6,0xc8c1b0)
 for(let z of [-222,-150]){
  k.beam([56,.3,z],[56,16,z],.23,silver)
  k.box(56,16,z,.4,1.14,3,0x657371)
  for(let j=-1;j<=1;j++)for(let t of [-1,1])k.fine(55.75,16+t*.28,z+j,.12,.42,.76,ivory)
 }
 const p=kit(null,-4,-189,0)
 for(let s of [-1,1]){
  const z=s*51
  for(let x of [-3.66,3.66]){
   p.fine(x,1.44,z,.113,2.44,.115,ivory)
   p.beam([x,2.66,z],[x,.22,z+s*1.75],.078,ivory)
   p.fine(x,.26,z+.88*s,.072,.07,1.78,ivory)
  }
  p.fine(0,2.66,z,7.43,.12,.12,ivory)
  for(let j=-14;j<=14;j++)p.beam([j*.245,2.62,z],[j*.245,.24,z+1.75*s],.018,ivory)
  for(let j=0;j<10;j++)p.fine(0,.24+j*.24,z+s*(1.75-j*.175),7.3,.018,.018,ivory)
 }
 // Moveable practice goals visible beside the two large goals in DT43-02.
 for(const [x,z,yaw,w] of [[-16.8,-51,0,3.2],[-31.5,-25.5,Math.PI/2,4.4],[31.5,-25.5,-Math.PI/2,4.4],[31.5,25.5,-Math.PI/2,4.4],[31.5,-46.8,-Math.PI/2,3.4]]){
  const f=p.side(x,z,yaw)
  for(const t of [-1,1]){
   f.fine(t*w/2,1.18,0,.085,1.91,.089,ivory)
   f.fine(t*w/2,.28,-.56,.079,.08,1.19,ivory)
   const xyz=(y,h)=>[x+Math.cos(yaw)*t*w/2+Math.sin(yaw)*h,y,z-Math.sin(yaw)*t*w/2+Math.cos(yaw)*h]
   p.beam(xyz(2.11,0),xyz(.26,-1.09),.061,ivory)
  }
  f.fine(0,2.11,0,w+.08,.085,.085,ivory)
  f.fine(0,.26,-1.09,w+.08,.059,.062,ivory)
 }
 p.box(0,.65,-58,6.75,.84,3.62,0x438ec9)
 k.finish();p.finish()
 batch(new A.IcosahedronGeometry(1,0),mat(0xffffff),leaves)
 const roses=batch(new A.IcosahedronGeometry(1,1),mat(0xffffff),buds)
 T.splice(0,T.length,...T.filter(([x,z])=>!(x>47&&x<72&&z>-146&&z<-107||x>43&&x<58&&z>=-225&&z<=-145||x>-59&&x<43&&z>-252&&z<-119)))
 return {pitch,gate,roses}
}

// DT43-02 resolves the length of the blue canopy between two notice boards,
// the northern tier, and short sections of seating under the trees on the east.
// Unresolved wickets are kept exactly as in the earlier model.
function gateballSeats8(g){
 const {box,fine,beam,surface,side}=g
 const steel=0x809597,seat=0x3282bd,edge=0x91aab6,ivory=0xd8dad1
 function seating(x,z,a,n,colors,spacing=.58){
  const f=side(x,z,a),L=n*spacing
  f.fine(0,.501,-.098,L,.079,.104,edge)
  f.fine(0,.488,.103,L,.074,.106,steel)
  for(let j=0;j<n;j++){
   const u=(j-(n-1)*.5)*spacing,c=colors[j%colors.length]
   f.box(u,.602,-.026,spacing-.042,.121,.452,c)
   f.box(u,.769,-.233,spacing-.046,.372,.095,c)
   f.fine(u,.979,-.248,spacing-.117,.078,.104,c)
   if(j%2===0)for(const t of [-1,1])f.fine(u,.381,t*.131,.061,.282,.072,steel)
  }
 }
 seating(-.57,-16.435,0,15,[0x428ad0,seat,0x2c74b2])
 seating(7.367,-11.643,-halfPI,12,[0x6292bc,0x90b8df,ivory,0x5693c3])
 seating(7.387,-5.582,-halfPI,6,[seat,0x5486be,ivory])
 // The covered bench follows the west rail past the divider between the courts.
 seating(-7.303,.043,halfPI,28,[0x558ea5,0x5286a6])
 const canopy=(u,z)=>[-7.101+u,2.629-.331*u*u,z]
 const panels=[],indices=[]
 for(let j=0;j<=10;j++){
  const x=-.817+j*.165,q=2*j
  panels.push(canopy(x,-8.84),canopy(x,8.88))
  if(j)indices.push(q-2,q-1,q,q,q-1,q+1)
 }
 const shade=surface(panels,0x4e9bb1,indices,false)
 shade.material.transparent=true;shade.material.opacity=.828;shade.material.depthWrite=false
 for(let j=0;j<=8;j++){
  const z=-8.812+j*2.207
  beam([-7.794,.262,z],canopy(-.693,z),.072,steel)
  beam([-7.794,1.739,z],canopy(.448,z),.061,edge)
  for(let k=0;k<8;k++)beam(canopy(-.817+k*.206,z),canopy(-.611+k*.206,z),.047,ivory)
 }
 for(const x of [-.807,.824])beam(canopy(x,-8.843),canopy(x,8.89),.073,edge)
 for(const s of [-1,1]){
  const z=s*10.22
  box(-8.101,1.708,z,.098,1.077,2.416,ivory)
  for(const i of [-1,1]){
   fine(-8.137,1.708+i*.53,z,.094,.062,2.48,steel)
   fine(-8.125,1.256,z+i*1.198,.09,2.064,.065,steel)
  }
 }
}
