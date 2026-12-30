// DT24-01 registration in a 855 x 641 reference frame. Local image axes were
// aligned to the satellite crosswalks and the statue base, all lengths approximate.
const dingXZ=[82.24,41.57],squareYaw=-2.158
function squarePoint(u,v){
 const [x,z]=localPoint(-347,-99,.247,...dingXZ)
 return localPoint(x,z,squareYaw,(u-365)*.139,(v-160)*.139)
}
// Campus coordinates are metres east and south. Each building has its own local axes.
const revisedHeights = {
 '生物科技大楼':39,'实验楼':23,'园林实验室':10,'老图书馆':23, '教学主楼':28.84, '教五楼':49, '研究生大楼A':79.5, '南林大厦':65,
 '文科楼':16.4, '南林教八楼（图书馆A馆）':35, '南林教八楼（图书馆B馆）':23,
 '游泳馆':14, '新体育馆':25
}
const siteGlass=[],siteSigns=[],specialPick=[],extras=[]
function localPoint(cx,cz,t,x,z){
 return [cx+Math.cos(t)*x+Math.sin(t)*z,cz-Math.sin(t)*x+Math.cos(t)*z]
}
function localUV(cx,cz,t,X,Z){
 return [(X-cx)*Math.cos(t)-(Z-cz)*Math.sin(t),(X-cx)*Math.sin(t)+(Z-cz)*Math.cos(t)]
}
const halfPI=Math.PI/2
// Box batches keep the thousands of small fins and mullions out of the draw-call count.
function kit(poi,cx,cz,theta){
 const solids=[],frames=[],panes=[]
 const pt=(x,z)=>localPoint(cx,cz,theta,x,z)
 function flat(list,x,y,z,w,h,d,col,a=0){
  const [u,v]=pt(x,z)
  list.push([u,y,v,w,h,d,theta+a,col])
 }
 const box=(...arg)=>flat(solids,...arg), fine=(...arg)=>flat(frames,...arg)
 function glass(x,y,z,w,h,d,c=0x405667,a=0){
  flat(panes,x,y,z,w,h,d,c,a)
 }
 function surface(points,colors,indices,shade=true){
  const geo=new A.BufferGeometry(),xyz=[]
  for(const [x,y,z] of points){const [u,v]=pt(x,z);xyz.push(u,y,v)}
  geo.setAttribute('position',new A.Float32BufferAttribute(xyz,3));geo.setIndex(indices);geo.computeVertexNormals()
  let m
  if(Array.isArray(colors)){
   const rgb=colors.flatMap(c=>new A.Color(c).toArray())
   geo.setAttribute('color',new A.Float32BufferAttribute(rgb,3));m=new A.MeshStandardMaterial({vertexColors:true,side:A.DoubleSide})
  }else{m=mat(colors);m.side=A.DoubleSide}
  const shape=mesh(geo,m);shape.castShadow=shade
  if(poi){shape.poi=poi;specialPick.push(shape)}
  return shape
 }
 function beam(p,q,r,col){
  let [u,v]=pt(p[0],p[2]),[x,z]=pt(q[0],q[2])
  const a=new A.Vector3(u,p[1],v),b=new A.Vector3(x,q[1],z)
  const dir=b.clone().sub(a),mid=a.clone().lerp(b,.5)
  extras.push([mid,new A.Quaternion().setFromUnitVectors(new A.Vector3(0,1,0),dir.clone().normalize()),new A.Vector3(r,dir.length(),r),col])
 }
 function sign(txt,x,y,z,w,h,a=0,ink='#363833',vertical=false,night=false){
  const c=document.createElement('canvas'),n=[...txt].length
  c.width=vertical?160:Math.max(136,n*116);c.height=vertical?n*156:142
  const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink
  const latin=/[A-Za-z]/.test(txt)
  g.font=latin?'900 120px Arial,"Microsoft YaHei",sans-serif':'bold 108px "STKaiti","KaiTi","FangSong","Microsoft YaHei",serif'
  ;[...txt].forEach((l,i)=>g.fillText(l,vertical?80:c.width*(i+.5)/n,vertical?156*(i+.5):72))
  const tex=new A.CanvasTexture(c);tex.colorSpace=A.SRGBColorSpace;tex.anisotropy=8
  const m=new A.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.08,depthWrite:false})
  const obj=mesh(new A.PlaneGeometry(w,h),m);obj.rotation.y=theta+a
  const [u,v]=pt(x,z);obj.position.set(u,y,v);obj.castShadow=obj.receiveShadow=false
  if(night)siteSigns.push([tex,g,ink,txt,vertical])
  if(poi){obj.poi=poi;specialPick.push(obj)}
 }
 // A single pitched volume with a short top ridge and four tile planes.
 function hip(x,z,w,d,eave,rise,color,ridge=Math.max(.25,w-d*.76)){
  let a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,u=x-ridge/2,v=x+ridge/2,y=eave+rise
  const pts=[[a,eave,l],[b,eave,l],[b,eave,r],[a,eave,r],[u,y,z],[v,y,z]]
  surface(pts,color,[0,4,5,0,5,1,1,5,2,2,5,4,2,4,3,3,4,0])
  fine(x,eave-.08,z,w,.24,d,0x484744)
  beam(pts[4],pts[5],.32,0x444445)
  for(const [i,j] of [[0,4],[1,5],[2,5],[3,4]])beam(pts[i],pts[j],.2,0x646166)
  for(let s of [-1,1])for(let i=1;i<=12;i++){
   const f=i/13
   fine(x,eave+rise*f+.038,z+s*(1-f)*d/2,w*(1-f)+ridge*f,.077,.12,0x696869)
  }
 }
 function side(x,z,rot){
  const c=Math.cos(rot),s=Math.sin(rot)
  const project=fn=>(u,y,v,w,h,d,col)=>fn(x+c*u+s*v,y,z-s*u+c*v,w,h,d,col,rot)
  return {box:project(box),fine:project(fine),glass:project(glass),
   sign:(text,u,y,v,w,h,color,vert=false,night=false)=>sign(text,x+c*u+s*v,y,z-s*u+c*v,w,h,rot,color,vert,night)}
 }
 function finish(){
  for(const [list,caster,glazed] of [[solids,true,false],[frames,false,false],[panes,false,true]]){
   if(!list.length)continue
   let m=mat(0xffffff)
   if(glazed){m.roughness=.43;siteGlass.push(m)}
   let geometry=new A.BoxGeometry()
   if(glazed){
    // Cooler sky at the top of each pane and a darker reflection at its sill.
    const attr=geometry.attributes.position,colors=[]
    for(let i=0;i<attr.count;i++)colors.push(...(attr.getY(i)>0?[1.27,1.32,1.44]:[.64,.75,.79]))
    geometry.setAttribute('color',new A.Float32BufferAttribute(colors,3));m.vertexColors=true
   }
   let o=batch(geometry,m,list);o.castShadow=caster
   if(poi){o.poi=poi;specialPick.push(o)}
  }
 }
 return {box,fine,glass,sign,beam,hip,side,pt,surface,finish}
}
function finishSites(){
 if(!extras.length)return
 const o=new A.InstancedMesh(new A.BoxGeometry(),mat(0xffffff),extras.length)
 extras.forEach(([p,q,s,col],i)=>{o.setMatrixAt(i,new A.Matrix4().compose(p,q,s));o.setColorAt(i,new A.Color(col))})
 o.receiveShadow=true;scene.add(o)
}
function siteLighting(d,h){
 const late=h>=23.5||h<6
 siteGlass.forEach(m=>m.emissive.set(0xfeb55c).multiplyScalar((1-d)*(late?.025:.19)))
 for(const [tex,g,ink,txt,vert] of siteSigns){
  g.globalCompositeOperation='source-in';g.fillStyle=d<.5?'#ffc260':ink;g.fillRect(0,0,g.canvas.width,g.canvas.height);g.globalCompositeOperation='source-over';tex.needsUpdate=true
 }
}
// 学生一食堂-入口仰视图
function studentDining(poi){
 const k=kit(poi,-533.8,-237,.243+Math.PI/2),{box,fine,glass,side,sign,beam}=k
 const wall=0xe5d6cc,belt=0xbb9386,alu=0xd5d6d1
 for(let i=-9;i<=9;i++){
  const f=side(-9,1,i*Math.PI/18)
  f.box(0,8.69,3.04,.81,17.38,2.3,wall)
  for(let y of [3.28,8.79,14.31])f.fine(0,y,4.21,.77,.79,.1,belt)
 }
 box(-9,8.65,.91,5.5,17.3,4.3,wall)
 sign('学生一食堂',-9,10.57,5.32,1.8,10.35,0,'#bb852d',true)
 glass(2.4,5.45,1.12,14.8,9.9,.49,0x324951)
 for(let i=-5;i<=5;i++)fine(2.4+i*1.41,5.68,1.45,.1,9.37,.18,alu)
 for(let y of [3.7,5.12,8.4])fine(2.4,y,1.44,14.8,.14,.19,alu)
 for(let x of [-4.4,9.2])beam([x,.5,4.49],[x,10.54,4.49],.76,alu)
 box(2.4,5.11,3,14.66,.51,4.51,belt)
 box(2.4,13.8,2.9,14.8,6.68,4.55,wall)
 for(let j=0;j<=38;j++)fine(-4.75+j*.38,5.94,5.12,.061,1.37,.07,alu)
 fine(2.45,6.63,5.12,14.6,.09,.12,alu)
 for(let x of [-2.3,2.4,7.1]){
  const ring=(a,r)=>[x+r*Math.cos(a),12.8+r*Math.sin(a),5.27]
  const pts=[[x,12.8,5.26]],idx=[]
  for(let i=0;i<=32;i++){
   pts.push(ring(i*Math.PI/16,1.15))
   if(i){beam(pts[i],pts[i+1],.18,belt);idx.push(0,i,i+1)}
  }
  k.surface(pts,0x425b66,idx)
  fine(x,12.8,5.32,.083,2.2,.12,alu)
 }
 for(let i=0;i<=9;i++){
  const f=side(9.79,1,i*Math.PI/18)
  f.box(0,6.64,3.18,.81,12.88,2.15,wall)
  for(let y of [3.28,8.79])f.fine(0,y,4.29,.79,.78,.09,belt)
 }
 for(let x of [16.26,19.6,23,26.36]){
  glass(x,1.88,15.06,3.09,2.58,.26,0x38454c)
  fine(x,1.86,15.25,.089,2.62,.1,alu)
 }
 box(21.14,3.68,15.68,14.5,1.1,1.56,0x644938)
 sign('Cotti Coffee',17.88,3.68,16.49,6.5,.82,0,'#eeeae0')
 fine(21.14,3.11,16.4,14.56,.14,1.45,0xdbc5a4)
 box(2.4,.52,2.97,14.9,1.04,4.05,0x9b6554)
 for(let i=0;i<6;i++)box(2.4,.12+i*.081,7.6-i*.49,14.9,.23+i*.16,.54,0xa45b4a)
 k.finish()
}
function heritage(poi){
 const k=kit(poi,-470,-70,.25),{box,fine,glass,beam,sign,hip,side,surface}=k
 const ivory=0xe4e0d6,cream=0xf6f3eb,stone=0xada697,wood=0x524644,slate=0x51505a
 // Four-storey south reading rooms; the book stack and the return wing are set back.
 box(0,8.36,-9,63.6,16.72,17.5,ivory)
 box(0,1.05,-9,64,1.85,17.9,stone)
 box(-5.5,7.55,-31,24.8,15.1,28,0xe3d8be)
 box(-2,7.98,-42,32,15.95,15,ivory)
 box(19.6,7.6,-19,24.2,15.2,5.6,ivory)
 function windowAt(f,x,y,w,h,depth=0){
  f.fine(x,y,depth,w+.23,h+.21,.2,wood)
  f.glass(x,y,depth+.12,w,h,.1,0x788d98)
  f.fine(x,y-h/2-.13,depth+.16,w+.46,.15,.42,cream)
  for(const j of [-1,1])f.fine(x+j*w/6,y,depth+.2,.078,h,.073,wood)
  for(const j of [-.32,0,.32])f.fine(x,y+j*h,depth+.2,w,.078,.073,wood)
  f.fine(x,y+h/2+.12,depth+.13,w+.5,.14,.38,cream)
 }
 const front=side(0,-.22,0)
 for(let j=0;j<4;j++){
  let y=2.66+j*3.94
  for(let s of [-1,1]){
   for(let i=0;i<6;i++)windowAt(front,s*(9.7+i*3.93),y,2.42,2.55)
   for(let i=0;i<4;i++)windowAt(side(s*31.81,-9,s*halfPI),(i-1.5)*4,y,2.18,2.46)
   for(let i=0;i<4;i++)windowAt(side(-5.5+s*12.42,-26,s*halfPI),(i-1.5)*3.84,y-.14,2.36,2.26)
  }
  for(let x=-15;x<=12;x+=3.7)windowAt(side(-2,-49.52,Math.PI),x,y-.3,2.21,2.42)
 }
 for(let s of [-1,1]){
  box(6.26*s,8.7,.31,3.2,17.2,1.65,cream)
  fine(7.84*s,8.8,1.1,.21,17.1,.23,ivory)
  fine(19.6*s,4.54,-.04,24,.29,.77,cream)
 }
 box(0,10.96,.36,9.8,12.5,1.43,cream)
 let center=side(0,1.12,0)
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)windowAt(center,3.06*i,6.62+4*j,i?2.56:2.88,2.97)
 for(let i of [-1,1]){
  fine(1.55*i,10.6,1.39,.31,12.4,.32,cream)
  fine(4.7*i,10.56,1.34,.4,12.45,.38,cream)
  fine(4.7*i,16.62,1.36,.68,.35,.42,cream)
  fine(7.58*i,9.49,1.22,.14,14,.15,stone)
 }
 box(0,12.63,1.56,3.89,1.45,.23,0xfffbee)
 sign('图书馆',0,12.63,1.71,3.44,1.36,0,'#191820')
 // Door canopy, fluted columns, transom lights, and the little stone stair.
 glass(0,2.56,.15,9.5,3.95,.6,0x514744)
 for(let i=-4;i<=4;i++)fine(i*1.1,2.55,.52,.15,3.8,.2,wood)
 for(let y of [1.14,3.47,4.24])fine(0,y,.53,9.4,.15,.2,wood)
 for(let x of [-3.3,0,3.3])for(let s of [-1,1])fine(x+s*.14,2.18,.69,.052,.56,.06,0xc9ac6c)
 for(let i of [-4.7,-1.58,1.58,4.7]){
  box(i,2.74,2.25,.46,3.96,.46,cream);fine(i,1.09,2.25,.64,.56,.64,stone)
  fine(i,4.4,2.25,.62,.31,.62,cream)
 }
 box(0,4.62,1.62,11.52,.38,3.55,stone)
 fine(0,4.91,1.62,11.75,.2,3.72,cream)
 for(let j=0;j<5;j++)box(0,.17+(5-j)*.08,1.8+j*.4,11.35,.16*(5-j),3.5,0xcbbfaf)
 // Tile massing and red gable above the main bay.
 hip(-2,-42,33.55,16.35,16.1,2.77,slate)
 hip(-5.5,-26.05,26,19.3,15.4,3.23,slate,9)
 hip(0,-9,66.1,20.25,16.96,3.35,slate,52.7)
 box(0,16.85,.63,16.82,.42,3.13,ivory)
 hip(0,-3,17,10.55,17.32,2.38,0x535361,10.8)
 // Project the dormer above the tiled roof. The bright bargeboard, vent and
 // central finial are the most legible details in the front elevation.
 const top=[0,22.45,.68],base=18.15
 surface([[-5.9,base,.68],[5.9,base,.68],top],0x674b43,[0,1,2])
 for(let j=0;j<11;j++)fine(0,base+.18+j*.30,.766,10.38-j*.91,.127,.13,0xffedd1)
 fine(0,base-.12,.79,12.1,.3,.46,slate)
 for(const s of [-1,1]){
  surface([[s*6.24,18.53,1.12],[0,22.72,1.12],[0,21.39,-6.2],[s*6.24,18.5,-5.9]],slate,[0,1,2,0,2,3])
  beam([s*5.94,18.2,1.16],[0,22.29,1.16],.76,0xf23651)
  beam([s*5.22,18.17,1.14],[0,21.77,1.14],.135,cream)
  beam([s*6.37,18.55,1.2],[0,22.83,1.2],.31,0x383140)
  beam([s*6.31,18.54,1.2],[s*6.95,18.56,1.2],.32,slate)
  beam([s*6.08,18.46,.66],[0,20.33,-8],.27,slate)
 }
 fine(0,19.8,.93,.15,3.14,.16,cream)
 fine(0,22.99,1.26,.29,1.38,.35,0x383440)
 fine(0,23.59,1.26,.39,.26,.46,0x212027)
 fine(0,23.1,1.26,.32,.15,.4,0xd2ab69)
 fine(0,17.24,2.25,17.17,.27,.35,slate)
 fine(0,16.99,2.24,17.4,.22,.29,cream)
 for(let s of [-1,1]){
  box(s*13,.55,6.6,11,.85,3.5,stone);box(s*13,1.21,6.6,10.8,.9,3.38,0x5d873a)
  for(let q of [13,29]){
   box(s*7,.55,q,1.94,.94,1.94,0x72442b);box(s*7,1.16,q,1.98,.34,1.98,0x728f44)
  }
 }
 k.finish()
}

function library(poi,isA){
 const k=kit(poi,-120,45,.22),{box,fine,glass,side,sign,surface,beam}=k
 const tile=0xf3f3f2,fin=0xadafb5,sill=0xbdbdc0,metal=0x4e5b63,base=0x4d5058,blue=0x273846
 // Each wing is built from four bars. The courts are open down to their own glazed roofs.
 function ring(x,z,w,d,iw,id,y,h,col){
  let dx=(w-iw)/2,dz=(d-id)/2
  for(let s of [-1,1]){
   box(x,y,z+s*(id+dz)/2,w,h,dz,col)
   box(x+s*(iw+dx)/2,y,z,dx,h,id,col)
  }
 }
 function facade(x,z,a,l,levels,start=5.55,gap=4.65){
  const f=side(x,z,a)
  f.glass(0,start+gap*levels/2,.085,l-.3,levels*gap,.22,blue)
  const num=Math.round(l/1.75)
  for(let j=0;j<=num;j++){
   const u=(j/num-.5)*(l-.62)
   f.fine(u,start+levels*gap/2,.47,.32,gap*levels,1.08,fin)
   f.fine(u+.15,start+levels*gap/2,.57,.09,gap*levels,.98,0x8f9299)
  }
  for(let j=0;j<=levels;j++){
   const y=start+j*gap
   f.fine(0,y,.58,l+.93,j==levels?1.12:.86,1.49,tile)
   f.fine(0,y-.48,.72,l+.94,.09,1.28,sill)
   if(j<levels)f.fine(0,y+gap*.72,.26,l,.1,.18,metal)
  }
  for(let s of [-1,1])f.fine((l/2-.35)*s,start+levels*gap/2,.26,.92,levels*gap,1.43,tile)
 }
 function lantern(x,z,w,d,y){
  glass(x,y,z,w,.54,d,0x73909c)
  for(let i=-w/2;i<=w/2;i+=2)fine(x+i,y+.32,z,.14,.16,d+.1,tile)
  for(let j=-d/2;j<=d/2;j+=3)fine(x,y+.32,z+j,w,.16,.14,tile)
 }
 function roof(x,z,w,d,y){
  for(let s of [-1,1]){
   fine(x,y+.66,z+s*d/2,w,1.35,.32,metal)
   fine(x+s*w/2,y+.66,z,.32,1.35,d,metal)
   fine(x,y+1.35,z+s*d/2,w,.105,.4,tile)
   fine(x+s*w/2,y+1.35,z,.4,.105,d,tile)
  }
  for(let i=-w/2+2;i<w/2;i+=4)for(let s of [-1,1])fine(x+i,y+.72,z+s*(d/2+.19),.107,1.5,.13,0x303e46)
 }
 if(isA){
  // Entrance photo: five staggered bands above a recessed glazed podium.
  // DT27 and the d8dbe5cb overhead: narrow central skylight between plant decks.
  box(-7.5,3.39,20,56.8,6.69,55.8,base)
  ring(-7.5,20,59,58,24,16,19.42,25.48,0x83888c)
  ring(-7.5,20,58.5,57.6,24,16,32.19,.18,0xd7d4c8)
  for(const [x,z,a,len] of [[-37,20,-halfPI,58],[-7.5,-9,Math.PI,59],[22,20,halfPI,58],[-7.5,49,0,59]]){
   const f=side(x,z,a)
   for(let j=0;j<5;j++){
    const y=7.24+4.84*j
    const cut=j===1?1:-1,span=len-5.48
    f.glass(-cut*2.48,y+2.41,.1,span,4.4,.25,0x354455)
    f.box(cut*(len/2-2.62),y+2.41,.56,5.24,4.91,1.24,tile)
    for(let i=0;i<=32;i++){
     const u=-cut*2.48+span*(i/32-.5)
     f.fine(u,y+2.44,.69,.38,4.44,1.14,fin)
     f.fine(u-.08,y+2.44,1.28,.22,4.44,.08,0xd6d6d3)
    }
    f.fine(-cut*2.48,y+2.95,.26,span,.1,.18,metal)
    f.box(0,y,.58,len+.19,j<2?1.48:1.04,1.46,tile)
    f.fine(0,y-.54,.61,len,.09,1.49,sill)
   }
   f.box(0,31.65,.58,len+.32,1.35,1.56,tile)
   for(let i=-1;i<=1;i+=2)f.fine(i*(len/2-.32),19.5,.56,.72,25.31,1.42,tile)
   f.glass(0,3.42,-1.02,len-2.21,6.3,.23,blue)
   for(let i=-26;i<=26;i+=2)f.fine(i,3.41,-.82,.11,6.2,.13,metal)
  }
  for(let j=0;j<5;j++)for(let s of [-1,1]){
   fine(-7.5,7.24+4.84*j,20+s*8,24,.58,.38,tile)
   fine(-7.5+s*12,7.24+4.84*j,20,.38,.58,16,tile)
  }
  lantern(-7.5,20,23.95,15.94,19.4)
  roof(-7.5,20,58.1,57.1,32.2)
  roof(-7.5,20,24.22,16.33,32.2)
  roof(-7.5,20,51.7,50.5,32.28)
  for(let s of [-1,1]){
   const x=-7.5+16.81*s
   box(x,33.94,20,8.72,3.65,36.67,0x363d43)
   fine(x,35.87,20,8.89,.24,36.89,0x797c7c)
   for(let i=0;i<29;i++)fine(x+s*4.41,34,3.05+i*1.21,.15,3.4,.12,0x596067)
   for(let i=0;i<6;i++){
    const u=-17.45+i*3.99,v=20+s*12.79
    box(u,33.19,v,3.46,2.02,6.71,0xd3d1c8)
    for(let j=0;j<2;j++)fine(u,34.25,v+j*3.06-1.53,2.54,.14,2.49,metal)
   }
   for(let i=0;i<3;i++)fine(-7.5,32.65,20+s*(21.36+i*.86),42,.38,.44,0xc9c7c1)
  }
  box(-30,24.26,-10.53,5.51,15.32,.47,0x303743)
  sign('图书馆',-30,24.26,-10.82,4.61,13.32,Math.PI,'#f7f4ee',true)
  // The glazed vestibule faces the western forecourt. Retain the dark
  // outer piers and the freestanding green letters from the entry photograph.
  const hall=side(-36.19,20,-halfPI)
  hall.glass(0,3.44,.11,56.1,6.42,.37,0x253742)
  for(let i=-12;i<=16;i++)hall.fine(i*1.95,3.46,.39,.105,6.41,.16,metal)
  for(let y of [1.74,3.43,4.92,6.24])hall.fine(0,y,.39,55.5,.09,.13,sill)
  for(let s of [-1,1]){
   const x=s*20.56
   hall.box(x,2.69,1.64,14.13,5.18,3.87,base)
   for(let y=.8;y<5.3;y+=.68)hall.fine(x,y,3.61,14.14,.052,.078,0x888a8a)
   for(let i=-3;i<=3;i+=2)hall.glass(x+i*1.12,1.86,3.67,.57,3.1,.17,0x1b252a)
  }
  hall.sign('A馆',-15.38,4.36,3.74,2.26,.87,'#f7f6ed')
  hall.glass(0,2.55,2.66,9.32,4.81,.34,0x34474e)
  for(let i=-3.5;i<=3.5;i++)hall.fine(i*1.33,2.61,2.91,.12,4.88,.18,0xc6cace)
  for(let y of [2.48,4,4.88])hall.fine(0,y,2.91,9.56,.129,.17,0xc4c6c5)
  hall.fine(0,5,1.51,9.62,.19,3.22,metal)
  // 图书馆-入口正视图：左侧 LIBRARY，右侧独立绿色心形，中央为七格玻璃门。
  hall.sign('LIBRARY',-8.91,1.14,3.72,7.51,1.67,'#008e83')
  hall.sign('I',5.13,1.14,3.72,1.85,1.67,'#008e83')
  hall.sign('NFU',8.89,1.14,3.72,4.49,1.67,'#008e83')
  const heart=new A.Shape()
  heart.moveTo(0,-.63);heart.bezierCurveTo(-1.45,.18,-.46,1.35,0,.63)
  heart.bezierCurveTo(.46,1.35,1.45,.18,0,-.63)
  const greenHeart=mesh(new A.ExtrudeGeometry(heart,{bevelEnabled:false,depth:.23,curveSegments:14}),mat(0x57cd21))
  const [hx,hz]=k.pt(-39.83,26.08)
  greenHeart.rotation.y=.22-halfPI;greenHeart.position.set(hx,1.04,hz)
  for(let x of [-8.81,8.07])hall.fine(x,.51,3.63,x<0?7.84:6.33,.097,.49,0x4a5351)
  for(let i=-7;i<=7;i++){
   hall.fine(i*1.76,5.82,1.29,.034,1.27,.05,0x777d7e)
   hall.fine(i*1.76,6.43,1.29,1.76,.035,.05,0x777d7e)
  }
  for(let t of [-1,1]){
   hall.glass(t*11.62,1.96,1.19,3.56,3.18,.14,0x213039)
   for(let j=-1;j<=1;j++)hall.fine(t*11.62+j*1.68,1.96,1.32,.103,3.25,.114,metal)
   hall.fine(t*4.72,2.59,1.46,.12,4.86,2.88,metal)
   for(let j=0;j<3;j++)hall.fine(t*(.69+j*1.34),1.59,3.09,.051,.38,.08,0xe3e2dc)
  }
  for(let s of [-1,1])hall.fine(s*.16,1.38,3.03,.073,.71,.07,sill)
  // Low, wide forecourt and flush joints visible directly in front of the vestibule.
  box(-47.1,.184,20,10.69,.035,27.1,0xbdbdb7)
  for(let i=-8;i<=8;i++)fine(-47.17,.211,20+1.53*i,10.68,.017,.027,0x939691)
  for(let i=0;i<=10;i++)fine(-42.14-i*.99,.21,20,.026,.017,27.1,0x939691)
  for(let j=0;j<4;j++)fine(-39.7-j*.54,.16+.047*(4-j),20,.62,.094*(4-j),24,0xb5b5a8)
  // Tall, narrow metasequoias on the western apron.
  const grove=[[-50,-12],[-43,-16],[-46,-8],[-30,-19],[-21,-17],[-14,-20],[-37,-21],[-38,-13],[-16,-12],[-50,-32],[-41,-32],[-33,-33],[-24,-32],[-16,-33],[-60,-17]]
  const layers=[[],[],[],[]],trunks=[]
  for(let [j,[u,v]] of grove.entries()){
   const [x,z]=k.pt(u,v),h=13.8+(j*7%10)
   trunks.push([x,h*.46,z,.31,h*.91,.34,j,0x684935])
   for(let i=0;i<4;i++)layers[i].push([x,h*(.49+i*.135),z,2.44-.37*i,h*.34,2.35-.35*i,j,[0x3d6950,0x4a744e,0x608750,0x799455][i]])
  }
  batch(new A.CylinderGeometry(.56,1,1,6),mat(0xffffff),trunks)
  for(let i=0;i<4;i++)batch(new A.ConeGeometry(1,1,8),mat(0xffffff),layers[i])
 }else{
  // B has a recessed base and a second floor at the crest of the lawn.
  // A continuous three-storey screen runs above these two darker levels.
  box(24.5,2.45,-27.5,51,4.9,36.1,base)
  box(36,2.45,10,26,4.9,38,base)
  box(24.5,6.98,-27.5,50.5,4.23,35.88,base)
  box(36,6.98,10,26,4.23,38,base)
  ring(24.5,-27.5,53,37,20,16,15.36,12.68,0x758287)
  ring(36.5,10,29,38,12,15,15.36,12.68,0x758287)
  for(let [x,z,angle,len] of [[24.5,-46,Math.PI,53],[-2,-27.5,-halfPI,37],[51,-8.5,halfPI,75],[36.5,29,0,29]]){
   facade(x,z,angle,len,3,9.13,4.14)
   const f=side(x,z,angle)
   f.glass(0,7.03,-.68,len-2.8,3.17,.29,blue)
   for(let j=2;j<len-1;j+=1.82)f.fine(j-len/2,7,-.44,.2,3.69,.5,fin)
   for(let j=1;j<6;j++)f.fine(0,.4+.75*j,-.82,len-2.05,.047,.08,0x858a8e)
  }
  ring(24.5,-27.5,53,37,20,16,21.76,.17,0xdad6c9)
  ring(36.5,10,29,38,12,15,21.76,.17,0xdad6c9)
  for(let j=0;j<9;j++){
   fine(46.3,22.42,-21+j*4,1.48,1.17,3.38,0xbcb8ac)
   fine(46.3,23.04,-21+j*4,1.13,.12,2.99,metal)
  }
  box(42.2,22.18,23.52,10,.76,7.69,0x8a9f52)
  lantern(24.5,-27.5,20,16,8.95);lantern(36.5,10,12,15,8.95)
  roof(24.5,-27.5,52.5,36,21.78);roof(36.5,10,28.5,37.5,21.78)
  box(26,22.91,-15.3,23,2.51,5.6,0x90989d)
  for(let j=0;j<7;j++)fine(17+j*3,24.19,-15.3,2.4,.21,4.6,metal)
  const lower=side(-1.11,-26,-halfPI)
  lower.glass(0,2.31,.28,14.7,4.2,.3,0x293946)
  for(let j=-5;j<=5;j++)lower.fine(j*1.41,2.2,.52,.16,4.27,.25,metal)
  lower.fine(0,3.04,.54,14.87,.16,.16,metal)
  lower.box(0,4.52,1.21,19,.76,4.18,base)
  lower.sign('B馆',-8.06,4.54,3.33,1.84,.79,'#f4f4ee')
  for(let j of [-1,1])lower.box(8.95*j,2.29,2.59,.64,4.56,1.12,base)
  // Ramp from the corner on 园丁路. Coordinates are fitted to the southwest
  // and northeast library roof corners on the new satellite photograph.
  const ground=.27,crest=4.89
  const hill=(p,c,idx)=>surface(p,c,idx,false)
  const tri=(a,b,c,colors)=>hill([a,b,c],colors,[0,1,2])
  const edgeA=[-66,ground,-91],edgeB=[-62,ground,-98],elbowA=[-4,crest,-61],elbowB=[3.1,crest,-67]
  const topA=[.65,crest,-45.6],topB=[9.1,crest,-45.6]
  const toe=[-65,ground,-37],west=[-11.3,ground,-37],high=[-11.3,crest,-46],corner=[-4,crest,-46]
  // The two grass panels share the exact ramp edges, including its turn.
  tri(edgeA,elbowA,toe,[0x9ebc6f,0x849e40,0xa8c86e])
  tri(toe,elbowA,high,[0xa8c86e,0x849e40,0x91ac4c])
  tri(toe,high,west,[0xa8c86e,0x91ac4c,0x9abb5f])
  tri(high,elbowA,corner,[0x91ac4c,0x849e40,0x8ea649])
  tri(corner,elbowA,topA,[0x8ea649,0x849e40,0x91ae4c])
  const east=[34,ground,-82],sideToe=[43,ground,-46],middle=[-24,ground,-92]
  tri(edgeB,middle,elbowB,[0x95bc69,0xaec870,0x8ba253])
  tri(middle,east,elbowB,[0xaec870,0x95bd61,0x8ba253])
  tri(elbowB,east,topB,[0x8ba253,0x95bd61,0x8fa754])
  tri(topB,east,sideToe,[0x8fa754,0x95bd61,0xa7c16f])
  box(-5.92,2.51,-44.96,11.95,4.81,3.1,base)
  for(let i=0;i<6;i++)fine(-5.95,.58+.76*i,-43.37,12.01,.045,.086,0x858b8b)
  for(let x of [-11.8,-8.98,-6.19,-3.44,-.71])fine(x,5.32,-43.56,.095,.89,.098,metal)
  fine(-6.01,5.78,-43.56,11.96,.12,.12,metal)
  // Granite fan at the corner and transverse joints on the slab paving.
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  for(const [p,q,r,s,N] of [[edgeA,edgeB,elbowA,elbowB,18],[elbowA,elbowB,topA,topB,6]]){
   for(let j=0;j<7;j++){
    const a=j/7,b=(j+1)/7
    hill([mix(p,q,a),mix(p,q,b),mix(r,s,b),mix(r,s,a)],j==0||j==6?0x9ca6a4:j%2?0xd0d4ce:0xc5ceca,[0,1,2,0,2,3])
   }
   for(let j=1;j<N;j++){
    const p0=mix(p,r,j/N),p1=mix(q,s,j/N)
    p0[1]+=.026;p1[1]+=.026;beam(p0,p1,.05,0x9ca49d)
   }
   for(let j=0;j<N;j+=3){
    const pt=mix(p,r,(j+1)/N),x=pt[0]-.8,z=pt[2]+.85
    fine(x,pt[1]+.37,z,.24,1.08,.24,0x41494b)
    fine(x,pt[1]+.81,z,.26,.19,.26,0xf4e6bc)
   }
  }
  for(let i=-1;i<=1;i+=2)for(let u=-63;u<-12;u+=12.5){
   const z=-26+i*3.6
   fine(u,2.19,z,.14,4.08,.14,metal)
   fine(u,4.26,z-i*.44,.23,.22,1.23,metal)
   fine(u,4.12,z-i*.74,.24,.12,.81,0xf8eaca)
  }
 }
 k.finish()
}


function teachingMain(poi){
 const k=kit(poi,-250,15,.24),{box,fine,glass,side,sign}=k
 const brick=0xd3b694,trim=0xe2c5a4,stone=0xb49b83,frames=0x744b3f
 function bays(f,len,count,levels,piers){
  const step=len/count
  for(let j=0;j<count;j++){
   const x=(j+.5)*step-len/2
   if(piers)f.fine(x-step/2+.14,levels*2.03,.22,.53,levels*4,.7,trim)
   for(let i=0;i<levels;i++){
    const y=2.64+i*4.03,w=step*.69
    f.fine(x,y,.08,w+.28,2.42,.21,frames)
    f.glass(x,y,.2,w,2.22,.11,[0x7899a2,0x86a3ac,0x617c88,0x829fa9][(i*7+j*5)%4])
    f.fine(x,y+.43,.29,w,.1,.11,frames)
    for(let q of [-1,1])f.fine(x+w*q/6,y,.29,.09,2.17,.1,frames)
    if(piers&&i==levels-2)f.fine(x-step*.5+.14,y+1.28,.68,.42,1,.25,stone)
   }
  }
  if(piers)for(let i=0;i<count;i++){
   const x=(i+.5)*step-len/2
   for(let j=1;j<levels;j++){
    f.fine(x+1.26,1.48+4*j,.63,.93,.68,.67,0xccc6b9)
    f.fine(x+1.26,1.48+4*j,.98,.7,.51,.05,0x877f76)
   }
   f.fine(x,24.74,.74,.08,1.56,.21,stone)
  }
  f.fine(0,levels*4.03+.64,.17,len+.5,1.65,1.07,trim)
 }
 // Six-storey central teaching bar and lower, transverse wings.
 box(4.25,12.19,-2.5,18.5,24.38,53,brick);box(4.25,24.69,-2.5,18.95,.74,53.6,0xb1a597)
 bays(side(13.5,-2.5,halfPI),53,12,6,true)
 for(let s of [-1,1]){
  let z=s*48-1
  box(-2.5,8.3,z,65,16.6,18.2,brick)
  box(-2.5,16.87,z,65.7,.5,18.7,0xb5aa99)
  for(let dz of [-1,1])bays(side(-2.5,z+dz*9.1,dz>0?0:Math.PI),65,15,4,false)
  for(let dx of [-1,1])bays(side(-2.5+32.5*dx,z,dx*halfPI),18,4,4,false)
  box(4.9,7.95,s*34-2,10.4,15.9,17,trim)

 }
 box(25.1,8.2,-1,23.3,16.4,14.5,brick)
 box(25.1,16.65,-1,23.9,.62,15.1,stone)
 bays(side(25.1,6.3,0),23,5,4,false);bays(side(25.1,-8.3,Math.PI),23,5,4,false)
 mainWest8(k,poi)
 mainRoof8(k)
 k.finish()
}
function teachingFive(poi){
 const k=kit(poi,-347,-99,.247),{box,glass,fine,side,beam,sign,surface}=k
 const white=0xeaece9,grey=0xb6c0c3,steel=0x667784,blue=0x344e61
 // The two wings meet at a glazed vertical core, with deep external corridors.
 function corridor(f,w,rows,cols,recess){
  for(let j=0;j<rows;j++){
   let y=j*3.55+2.12
   f.glass(0,y,.12,w,2.65,.33,0x48606d)
   f.fine(0,y-1.21,.73,w+.43,.58,1.78,white)
   f.fine(0,y+.89,.5,w,.16,1.1,grey)
   if(recess){
    for(let i=0;i<cols*4;i++)f.fine((i+.5)*w/(cols*4)-w/2,y-.64,1.64,.056,.79,.068,steel)
    for(let v of [-.91,-.59])f.fine(0,y+v,1.62,w,.069,.093,steel)
    f.fine(0,y+.47,.33,w,.088,.16,grey)
    f.fine(0,y-.65,1.49,w,.38,.34,white);f.fine(0,y-.31,1.59,w,.09,.12,steel)}
   for(let i=0;i<cols;i++){
    let x=(i+.5)*w/cols-w*.5
    f.fine(x,y,.35,.115,2.3,.19,grey)
    if(recess&&i%2==0){f.fine(x+.34,y-.54,.83,1.04,.58,.62,grey);f.fine(x+.34,y-.54,1.16,.72,.41,.08,steel)}
   }
  }
  for(let i=0;i<=cols;i++)f.fine(i*w/cols-w/2,rows*1.775+.32,.66,i%3?.24:.58,rows*3.55,1.44,white)
 }
 // South wing of the paired slabs. The west end meets the Xitan walkway.
 box(-13.075,19.692,16.7,86.85,39.384,22.6,white)
 box(-13.075,39.612,16.7,87.05,.65,23.17,grey)
 corridor(side(-14.27,28,0),80.63,11,19,true)
 // Lake elevation. Recessed landings separated by solid stair walls.
 const lake=side(-56.5,16.7,-halfPI)
 for(let x of [-8.8,2.2,9.8])lake.box(x,19.83,1.07,x===2.2?8:3,39.66,2.18,white)
 for(let j=0;j<11;j++){
  const y=2.12+j*3.55
  lake.glass(-4.55,y,.11,5.54,2.84,.28,blue)
  lake.glass(7.2,y,.13,1.72,3.5,.32,blue)
  lake.fine(7.2,y, .35,.1,3.5,.14,grey)
  lake.fine(7.2,y-1.31,.35,1.76,.17,.17,grey)
  lake.box(-4.55,y-1.55,1.24,5.7,.34,2.54,white)
  for(let i=-6;i<=6;i++)lake.fine(-4.55+i*.4,y-.94,2.43,.055,.93,.065,steel)
  lake.fine(-4.55,y-.46,2.43,5.55,.08,.09,steel)
  for(let x of [-8.8,2.2,9.8])lake.fine(x,y-1.55,2.17,x===2.2?8:3,.045,.04,grey)
 }
 const timber=0x835442,rail=0xb48466
 box(-34,1,-1.4,29,.48,3.25,timber)
 for(let z of [-3,-.02])for(let i=0;i<16;i++){
  const x=-48.4+i*1.8
  fine(x,1.18,z,.16,2.31,.16,timber)
  fine(x+.9,2.29,z,1.85,.13,.15,rail)
  for(let s of [0,1])beam([x,1.27+s,z],[x+1.8,2.27-s,z],.085,rail)
 }
 // 西潭实拍可见沿岸乔灌、木栈道的桥墩及斜撑。
 for(const [x,z,r] of [[-49,3.15,2.59],[-38.8,2.7,2.68],[-36,3.31,3.24],[-24.6,2.88,2.14],[-21,3.07,2.39]])T.push([...k.pt(x,z),r])
 for(let i=0;i<22;i++){
  let x=-46.5+i*1.13
  if(x>-33&&x<-31)continue
  fine(x,.81,2.79,1.19,.93+.38*Math.sin(i*5),1.28,i%3===0?0x546932:0x597247)
 }
 for(let i=0;i<=4;i++)for(let z of [-2.68,-.14])box(-47+i*6.56,.57,z,.47,1.14,.53,0xa39d8b)
 const px=-51,pz=-3
 box(px,1,pz,6.4,.54,6.4,timber)
 for(let s of [-1,1])for(let t of [-1,1])box(px+s*2.62,2.52,pz+t*2.62,.24,5,.24,timber)
 k.hip(px,pz,7.7,7.7,4.87,1.93,0x594b43,.44)
 for(let i=0;i<4;i++){
  const f=side(px,pz,i*halfPI)
  f.box(0,4.66,2.64,5.56,.34,.28,timber)
  if(i===1)continue
  for(let j=-2;j<=2;j++)f.fine(j*1.05,1.79,2.65,.12,1.13,.12,rail)
  f.fine(0,2.32,2.65,5.36,.13,.16,rail)
  for(let j=-2;j<2;j++)for(let s of [0,1]){
   const railing=(u,h)=>[px+Math.cos(i*halfPI)*u+Math.sin(i*halfPI)*2.66,h,pz-Math.sin(i*halfPI)*u+Math.cos(i*halfPI)*2.66]
   beam(railing(j*1.05,1.33+s*.9),railing((j+1)*1.05,2.23-s*.9),.093,rail)
  }
 }
 // DT24_航拍01: round flower island on the entrance axis, separate from the ding by the road.
 const bed=kit(null,...squarePoint(440,400),squareYaw-.112)
 for(let i=0;i<40;i++){
  const a=i*Math.PI/20
  bed.fine(4.98*Math.sin(a),.26,4.98*Math.cos(a),.81,.22,.24,0x9f9a93,a)
 }
 for(let i=0;i<27;i++){
  const x=(i-13)*.34,r=Math.sqrt(4.73**2-x*x)
  if(r<1.01)continue
  for(let s of [-1,1]){
   bed.box(x,.31,s*(r+1.01)/2,.345,.31,r-1,0x6a913c)
   bed.fine(x,.52,s*(r-.17),.34,.21,.28,i%2?0xe48f30:0xe5b649)
  }
 }
 bed.finish()
 // Nested arcs around the plinth and the curving transition from the steps to the court.
 const stair=kit(null,...squarePoint(365,160),squareYaw)
 function curb(points,rows,width){
  for(let row=0;row<rows;row++){
   let curve=new A.SplineCurve(points.map(([u,v])=>new A.Vector2((u-365)*.139,(v-160)*.139)))
   let last
   for(let j=0;j<=36;j++){
    const t=j/36,c=curve.getPoint(t),d=curve.getTangent(t)
    const pt=[c.x-row*width*d.y,c.y+row*width*d.x]
    if(last){
     const [x,z]=last,[u,v]=pt,y=.14+.056*row
     const edge=stair.side((x+u)/2,(z+v)/2,-Math.atan2(v-z,u-x))
     const L=Math.hypot(x-u,z-v)
     edge.box(0,.165+y/2,0,L+.065,y,width+.019,0xc0bdb6)
     edge.fine(0,.169+y,-width*.42,L+.035,.012,.05,0x746f62)
    }
    last=pt
   }
  }
 }
 curb([[350,115],[342,140],[318,168],[289,185],[275,190]],4,.43)
 curb([[418,165],[427,193],[449,218],[476,232],[500,236]],4,.43)
 curb([[275,239],[307,201],[348,187],[385,189],[428,201]],2,.37)
 curb([[418,217],[367,207],[334,215],[313,245],[306,282],[299,319],[280,344]],2,.45)
 curb([[293,184],[275,262],[258,342],[247,403]],4,.4)
 for(let j=0;j<12;j++){
  const u=347+5.7*j,v=106+4.74*j
  stair.box((u-365)*.139,.68,(v-160)*.139,1.29,1.02,1.59,j%3===1?0x769249:0x678743,-.695)
 }
 stair.finish()
 for(const [u,v,r] of [[535,314,6.33],[517,289,4.27],[489,267,2.46],[284,264,3.73],[280,351,1.81],[284,175,1.12],[260,459,5.38]]){
  T.push([...squarePoint(u,v),r])
 }
 // Bronze ding on the forecourt
 const [dx,dz]=dingXZ,bronze=0x403832,patina=0x60564a
 box(dx,.59,dz,3.42,.95,3.42,0xe4dfd5)
 for(let s of [-1,1]){
  fine(dx+s*1.713,.61,dz,.016,.52,1.51,0xc7b8a2)
  for(let j=0;j<5;j++)fine(dx+s*1.725,.42+.085*j,dz,.017,.018,1.27,0x9e9381)
 }
 box(dx,1.07,dz,3.5,.1,3.5,0xf4eee2)
 for(let i=0;i<3;i++){
  let a=i*2*Math.PI/3
  beam([dx+.87*Math.cos(a),1.11,dz+.87*Math.sin(a)],[dx+.69*Math.cos(a),2.45,dz+.69*Math.sin(a)],.29,bronze)
 }
 const profile=[[0,2],[.69,2.13],[1.07,2.4],[1.2,2.75],[1.2,3.39],[1.26,3.4],[1.26,3.51],[1.06,3.51],[1,2.82],[0,2.5]]
 let verts=[],idx=[]
 for(let i=0;i<=48;i++){
  const a=i*Math.PI/24
  profile.forEach(([r,y],j)=>{
   let n=verts.length
   verts.push([dx+r*Math.cos(a),y,dz+r*Math.sin(a)])
   if(i&&j)idx.push(n-11,n-1,n,n-11,n,n-10)
  })
  if(i<48){
   const f=side(dx,dz,halfPI-a)
   for(let y of [2.84,3.34])f.fine(0,y,1.206,.167,.055,.077,patina)
   f.fine(0,3.09,1.21,.062,i%2?.17:.39,.068,patina)
   f.fine(.06,3.12+.15*Math.cos(i*Math.PI/2),1.222,.17,.054,.042,patina)
  }
 }
 surface(verts,bronze,idx)
 for(let t of [-1,1]){
  for(let s of [-1,1])fine(dx,3.78,dz+t*.94+s*.195,.19,.67,.12,bronze)
  fine(dx,4.08,dz+t*.94,.19,.14,.51,bronze)
 }

 fiveAerial8(k,poi)
 k.finish()
}


function graduateTower(poi){
 const k=kit(poi,-653,-8,.235),{box,fine,glass,side,sign}=k
 const enamel=0xe7e4dc,slab=0xddd8cc,dark=0x4c5964,blue=0x405668
 // Six gridded curtain wall bays between the two pale stair end walls.
 const h=76.8
 box(0,h/2,0,43,h,20.4,0x75808b)
 for(let s of [-1,1]){
  box(24.5*s,39.3,0,7.4,78.6,15.6,enamel)
  box(22.1*s,h/2,0,2.25,h,21.6,enamel)
  const f=side(0,10.26*s,s==1?0:Math.PI)
  for(let j=0;j<24;j++){
   const y=1.85+j*3.17
   for(let i=0;i<6;i++){
    const x=(i-2.5)*7
    f.glass(x,y,.24,6.92,2.95,.54,[blue,0x41586b,0x354a60,0x506578][(j+i*3)%4])
    f.fine(x,y+.43,.6,6.88,.095,.15,dark)
    for(let t=-2;t<=2;t++)f.fine(x+1.14*t,y,.64,.087,2.84,.2,0x8c969a)
   }
   f.fine(0,y-1.37,.77,42.46,.42,.92,slab)
  }
  for(let i=-3;i<=3;i++)f.fine(7*i,38.2,.98,.56,76.4,1.29,0xc5c5ba)
  // projecting fins and open pergola at the top
  for(let i=-3;i<=3;i++)f.box(7*i,76.22,1.84,.66,5.24,4.6,enamel)
  for(let i=-20;i<=20;i+=1.25)f.fine(i,78.84,2.01,.18,.29,4.8,slab)
  f.box(0,78.7,4.2,42.7,.51,.64,enamel)
  const end=side(28.23*s,0,s*halfPI)
  end.glass(1.3,38.53,.08,3.51,75.5,.2,blue)
  for(let j=1;j<25;j++){
   end.fine(0,j*3.17,.22,15.68,.26,.26,0xa1a3a3)
   end.fine(1.34,j*3.17-1.07,.24,3.53,.12,.18,dark)
  }
  end.fine(1.34,38,.25,.14,75,.18,slab)
  end.box(0,3.99,1.6,15.63,7.87,3.12,0xa8a5a0)
  end.glass(1.32,2.32,3.22,4.85,4.63,.39,blue)
  end.box(1.32,4.8,4.1,6.7,.34,3.2,0x68747e)
  for(let i=-5;i<=5;i++)end.fine(i*1.38,4,3.193,.042,7.87,.052,0x666669)
  for(let y=.8;y<8.01;y+=1.03)end.fine(0,y,3.193,15.63,.04,.052,0x696c71)
  for(let t of [-1,1]){
   end.fine(1.32+t*.12,1.45,3.55,.091,1.1,.1,slab)
   end.fine(1.32+t*1.1,2.37,3.38,.12,4.3,.18,dark)
  }
  end.fine(1.32,3.2,3.44,4.84,.14,.17,dark)
 }
 // View from the west gate: the six characters are on the narrow western end.
 sign('南京林业大学',-28.64,56.35,-4.15,4.37,38.2,-halfPI,'#73382e',true,true)
 box(0,76.94,0,43,.36,20.9,0xb4b5ac)
 for(let x of [-15.8,15.8]){box(x,78.13,0,7.22,2.36,7.54,0xc4c7c3);fine(x,79.4,0,7.51,.23,7.76,enamel)}
 k.finish()
}
function hotel(poi){
 const k=kit(poi,-750,257,.406),{box,fine,side,sign}=k
 const limestone=0xe9d5bd,tint=0x42777d,brass=0x92653d
 box(2.3,5.55,-7,59.7,11.1,15.8,limestone)
 box(-7.7,5.55,12.65,39,11.1,28.7,limestone)
 // Long hotel elevation parallel to Longpan Road, with its return bay on
 // the south side. The taller floors sit back from the glazed lobby.
 box(-14.75,37.44,6.03,21.7,53.2,39.53,limestone)
 // Glazed lobby and the stepped hotel tower, turned towards Longpan Road.
 for(let [x,z,rot,w] of [[-27.3,5.7,-halfPI,41.8],[-7.65,27.1,0,39],[12,14,halfPI,25],[3,-15,Math.PI,59]]){
  let f=side(x,z,rot)
  let n=Math.floor(w/6.4)
  for(let j=0;j<n;j++){
   let u=(j+.5)*w/n-w/2
   f.glass(u,5.4,.16,w/n-.94,9.65,.41,tint)
   for(let dy of [3.36,7.56])f.fine(u,dy,.46,w/n-.8,.17,.25,0x33555d)
   f.fine(u,5.42,.46,.14,9.8,.18,0x355460)
  }
  f.fine(0,11.36,.1,w+.52,.81,1.14,0xc5b69f)
 }
 for(let [x,z,rot,w] of [[-25.68,6,-halfPI,39.6],[-3.8,6,halfPI,39.6],[-14.75,25.9,0,21.74],[-14.75,-13.85,Math.PI,21.74]]){
  const f=side(x,z,rot)
  const rooms=w>30?8:4
  for(let j=0;j<16;j++){
   let y=12.93+3.28*j
   f.glass(0,y,.12,w-.8,1.99,.4,0x59737f)
   f.fine(0,y-1.12,.51,w,.22,.85,0xbbafa3)
   for(let i=0;i<rooms;i++){
    const q=w*((i+.5)/rooms-.5)
    f.fine(q,y,.39,.135,2.05,.19,limestone)
    for(let dx of [-1.28,1.28])f.fine(q+dx,y,.39,.078,2.05,.16,0x928e85)
   }
  }
  for(let i=0;i<=rooms;i++)f.fine(w*(i/rooms-.5),37.54,.26,.4,52.8,.61,limestone)
 }
 for(let [x,z,rot,w] of [[-27.89,21.53,-halfPI,8.45],[-23.5,27.15,0,6.44],[-27.32,26.45,-.79,1.92]]){
  const f=side(x,z,rot)
  f.box(0,38.52,-1.32,w,54.3,2.75,limestone)
  for(let j=0;j<16;j++){
   f.glass(0,13.2+3.28*j,.19,w,2.14,.28,tint)
   f.fine(0,14.34+3.28*j,.49,w,.16,.58,0x7b766f)
   for(let t of [-1,0,1])f.fine(t*w*.24,13.2+3.28*j,.34,.08,2.14,.12,0x495e66)
  }
 }
 for(let z of [-8.2,2.1,12.4])box(-15.43,64.79,z,20.14,1.46,9.46,limestone)
 box(-12,66,7,9,3,11,0xb8bcb6)
 const lobby=side(-27.36,5.87,-halfPI)
 for(let i=-2;i<=2;i++){
  const q=i*6.61
  lobby.glass(q,7.36,1.01,5.23,6.14,1.67,tint)
  for(let j of [-1,1]){
   lobby.fine(q+j*2.57,7.4,1.91,.19,6.16,.2,0x4c6166)
   lobby.fine(q+j*1.02,7.4,1.91,.093,6.16,.2,0x405960)
  }
  for(let y of [5.38,7.74,9.29])lobby.fine(q,y,1.94,5.19,.13,.17,0x424d51)
 }
 lobby.glass(0,2.32,1.16,9.75,4.29,.3,0x304952)
 for(let i=-3;i<=3;i++)lobby.fine(i*1.48,2.42,1.41,.12,4.31,.22,brass)
 lobby.box(0,4.91,3.61,18.57,1.12,7.79,0x623f2d)
 lobby.fine(0,5.4,3.61,18.65,.13,7.86,brass)
 for(let u of [-6.8,6.8])lobby.box(u,2.36,6.21,.67,4.46,.65,limestone)
 lobby.sign('南林大厦',0,4.98,7.55,8.61,1.27,'#ffda7b')
 for(let i=0;i<3;i++)lobby.fine(0,.17+(3-i)*.065,2.75+.54*i,11.8,(3-i)*.13,1.09,0xbfb7a7)
 k.finish()
}
function humanities(poi){
 const k=kit(poi,-747,23,.24),{box,fine,glass,side}=k
 const wall=0xcac9bf,rim=0x777979
 // A low perimeter building and the inset elongated pale roof visible in the new satellite view.
 function wing(x,z,w,d,h){
  box(x,h/2,z,w,h,d,wall)
  box(x,h+.1,z,w+.28,.48,d+.28,0x595559)
  for(let s of [-1,1]){
   fine(x,h+.68,z+s*(d/2-.2),w,.78,.39,rim)
   fine(x+s*(w/2-.2),h+.68,z,.38,.78,d,rim)
  }
 }
 wing(-.8,53,98.4,24,14.65)
 wing(-31,1,22,90,14.65)
 wing(39,-14,19,114,14.65)
 wing(7,-61,62,27,14.65)
 wing(45,-96,12,54,11.3);wing(79,-157.5,17,69,11.3);wing(63,-121,47,9,11.3)
 wing(-46,35,23,36,14.65)
 // The diagonal corner and glass arcade are separate from the roof.
 for(let [x,z,w,d,a] of [[-26,-50,22,33,.72],[-47,11,19,22,.85],[-47,54,15,19,.78]]){
  box(x,7.3,z,w,14.6,d,wall,a);box(x,14.91,z,w+.22,.45,d+.27,0x5e5c5f,a)
 }
 const roof=[[ -14,-37],[24,-37],[31,-30],[31,34],[24,42],[-13,42],[-20,34],[-20,-30]]
 box(5.5,6.4,2,50.5,12.78,76,0xbcbfb1)
 const deck=roof.map(([u,v])=>k.pt(u,v))
 let cap=block([...deck,deck[0]],1.68,12.68,0xc0cc9c);cap.poi=poi;specialPick.push(cap)
 for(let i=0;i<8;i++){
  const p=roof[i],q=roof[(i+1)%8];k.beam([p[0],14.48,p[1]],[q[0],14.48,q[1]],.35,0xa1ac8d)
 }
 for(let i=-3;i<=3;i++){
  for(let dx of [-10,10])fine(5.5+dx,14.57,2+i*6,16,.4,2.35,0x7a8e8a)
  fine(5.5,14.49,2+i*6+2.5,49.8,.18,.16,0x98a387)
 }
 fine(5.5,14.6,2,.4,.25,78.4,0x9ca989)
 for(let [x,z,a,w,rows] of [[-1,65,0,98,4],[48.5,-14,halfPI,114,4],[-42,0,-halfPI,86,4],[-57.6,35,-halfPI,34,4],[7,-74.54,Math.PI,62,4],[51,-96,halfPI,53,3],[87.5,-157,halfPI,68,3],[70.5,-158,-halfPI,63,3],[79,-192,Math.PI,16.6,3],[-31,1.5,halfPI,76,4],[29.5,-4,-halfPI,78,4],[4,41,Math.PI,48,4],[3,-47.5,0,49,4]]){
  let f=side(x,z,a)
  for(let j=0;j<rows;j++){
   f.glass(0,2.68+3.44*j,.1,w-1.15,1.93,.22,0x475864)
   f.fine(0,1.64+3.44*j,.18,w,.22,.55,0xb1aba0)
  }
  for(let q=-w/2+1;q<w/2;q+=3.74)f.fine(q,rows*1.76,.27,.84,rows*3.48,.56,wall)
 }
 for(let j=0;j<5;j++){box(12+j*4,15.58,50,3,1.2,3,0xb8b5ac);fine(12+j*4,16.28,50,2.55,.14,2.55,0x838680)}
 box(47,4.89,26,10,.62,16,0x87847c)
 k.finish()
}


function aquaticAndArena(poi,swim){
 const k=kit(poi,-371,-294,.946),{box,fine,glass,beam,surface,side,sign}=k
 const snow=0xeeeae1,blue=0x557783,steel=0x8d999e
 if(swim){
  // Set the south-west eave back from the lane, keep the rooflight centred.
  box(93.5,6,8.7,61,12,46.6,0xdce2df)
  for(let sideSign of [-1,1]){
   let z=8.7+sideSign*23.35
   glass(93.5,6.5,z,57,6.6,.4,blue)
   for(let i=0;i<=13;i++)fine(65.1+i*4.37,6.5,z,.48,10,1.17,snow)
   for(let j=0;j<3;j++)fine(93.5,4.99+1.62*j,z,.07+57,.13,.68,snow)
  }
  box(93.5,12.3,8.7,64.3,1.49,50.4,snow)
  glass(93.5,13.41,8.7,29.4,1.04,19.83,0x6e9eae)
  for(let i=-5;i<=5;i++)fine(93.5+2.88*i,14.03,8.7,.24,.26,19.82,snow)
  for(let i=-3;i<=3;i++)fine(93.5,14,8.7+i*3.27,29.52,.22,.17,steel)
  for(let i=-4;i<=4;i++)for(let s of [-1,1]){
   const x=93.5+i*6.9,z=8.7+s*24.7
   beam([x-3.36,13.19,z],[x,14.38,z-s*11],.21,steel)
   beam([x+3.36,13.19,z],[x,14.38,z-s*11],.21,steel)
   beam([x,14.38,z-s*11],[x,13.12,z-s*11],.2,steel)
  }
  glass(62.82,5.24,8.7,.46,8.4,38.9,blue)
  for(let j=-4;j<=4;j++)fine(62.45,5.26,8.7+4.39*j,.58,9.8,.43,snow)
  box(62,5.36,8.7,2.9,.55,15,snow)
  sign('游泳馆',62.72,10.64,8.7,8.4,2.1,-halfPI,'#254658')
 }else{
  // +z is the long track elevation, -x is the entrance with a glazed hall.
  const wave=x=>22.4-3.05*Math.sin((x+3)*Math.PI/52)
  box(-2.94,8.1,-.65,101.9,16.2,75.7,0xdbdad5)
  const roof=new A.BoxGeometry(111,2.8,86,60,1,2),v=roof.attributes.position
  for(let j=0;j<v.count;j++)v.setY(j,v.getY(j)+wave(v.getX(j)-4.7))
  roof.computeVertexNormals()
  const cover=mesh(roof,mat(0xc4d0da));let [x,z]=k.pt(-4.7,-.8)
  cover.position.set(x,0,z);cover.rotation.y=.946;cover.poi=poi;specialPick.push(cover)
  for(let j=0;j<51;j++){
   const x=-54+j*2,y=wave(x)-1.35
   box(x+1,(y+16)/2,-.65,2.04,y-15,75.64,0xc7c9c9)
   for(let s of [-1,1]){
    const z=-.8+s*43
    beam([x,wave(x)-1.29,z],[x+2,wave(x+2)-1.29,z],.29,steel)
    beam([x,wave(x)+1.42,z],[x+2,wave(x+2)+1.42,z],.16,0xaeb4b5)
   }
  }
  for(let x=-56;x<=50;x+=4)fine(x,wave(x)+1.49,-.8,.105,.15,86,0xc3c8c6)
  // 新体育馆-波浪屋顶侧视图及 A02：弧形铝板包边下方是内收的深色檐底。
  const eaves=[[],[]],faces=[]
  for(let j=0;j<73;j++){
   const u=-60.2+j*111/73,v=u+111/73,ya=wave(u),yb=wave(v)
   const rib=(dz,h,w,c)=>beam([u,ya+h,dz],[v,yb+h,dz],w,c)
   eaves[0].push([u,ya-1.39,42.22],[v,yb-1.39,42.22],[v,yb-3.42,39.18],[u,ya-3.42,39.18])
   eaves[1].push([u,ya-3.42,39.18],[v,yb-3.42,39.18],[v,yb-3.48,37.12],[u,ya-3.48,37.12])
   const q=4*j;faces.push(q,q+1,q+2,q,q+2,q+3)
   beam([u,ya+1.43,42.24],[u,ya-1.38,42.24],.045,0x7a858d)
   beam([u,ya-1.38,42.24],[u,ya-3.43,39.19],.051,0x60686e)
   for(let dy of [-1.26,.31,1.37])rib(42.25,dy,.071,0x929fa8)
   rib(39.16,-3.38,.24,0xa0aab1)
  }
  for(let j=0;j<2;j++)surface(eaves[j],[0x7a8389,0x606a73][j],faces)
  // A23 and 新体育馆-波浪屋顶侧视图: a line of crowns outside the green fence.
  for(let j=0;j<18;j++){
   const [tx,tz]=k.pt(-48.8+5.62*j,46.2+.48*Math.sin(3*j))
   if(!T.some(([x,z])=>Math.hypot(tx-x,tz-z)<3.3))T.push([tx,tz,3.5+.67*Math.sin(j*5)])
  }
  for(let j=0;j<36;j++)fine(-51+2.84*j,1.24,51.17,.104,2.17,.13,0x357e62)
  for(let h of [.32,1.29,2.29])fine(-1.3,h,51.17,99.47,.073,.085,0x458468)
  for(let j=0;j<260;j++)fine(-51+.382*j,1.3,51.17,.025,1.93,.027,0x51785a)
  for(const s of [-1]){
   let f=side(-3,-.65+s*37.94,s>0?0:Math.PI)
   for(let j=0;j<9;j++){
    const u=(j-4)*10.1
    f.glass(u,8.52,.15,8.3,11.47,.48,0x77929e)
    for(let y=3;y<14.22;y+=2.25)f.fine(u,y,.41,8.34,.16,.18,snow)
    for(let i=-2;i<=2;i++)f.fine(u+i*1.56,8.54,.44,.09,11.55,.12,steel)
    f.fine(u+4.7,10,.2,1.28,18,1.16,snow)
   }
   for(let j=0;j<30;j++)f.glass(j*3-44,16.13,.25,1.44,1.02,.26,blue)
  }
  // Track-facing wall. The paired vertical ventilation slots separate the larger lights.
  for(let i=0;i<8;i++){
   let u=-34.13+10.01*i,y1=wave(u)-6.43
   glass(u,(y1+1.35)/2,37.38,6.74,y1-1.35,.41,0x678b9f)
   for(let j=-2;j<=2;j++)fine(u+1.34*j,(y1+1.35)/2,37.62,.064,y1-1.35,.084,0x8ba2a9)
   for(let j=1;j<6;j++)fine(u,1.35+j*(y1-1.35)/6,37.6,6.75,.066,.11,0x9caab1)
   for(let t of [-1,1]){
    let x=u+4.05*t
    for(let y=y1+.89;y>2;y-=2.06){
     glass(x,y,37.39,1.09,1.51,.39,0x405463)
     fine(x,y-.82,37.7,1.19,.16,.78,0xd2d7d6)
    }
   }
   for(let j=-2;j<=2;j++)glass(u+j*1.38,y1+.81,37.38,1.1,1.36,.41,0x4a575f)
   fine(u+5.02,9,37.32,.34,17.96,.35,0xd5d7d8)
  }
  for(let i=0;i<6;i++)for(let j=0;j<4;j++)glass(-51.8+1.75*i,4.32+j*4.26,37.39,.74,.86,.4,0x45515a)
  for(let y=2;y<=20;y+=1.84)fine(-46.9,y,37.23,13.42,.032,.051,0x919da4)
  for(let i=-2;i<=2;i++)fine(-46.82+i*2.54,10.33,37.24,.037,20.65,.069,0x969fa6)
  for(let s of [-1,1]){
   const z=32.7*s
   box(-55.46,10.61,z,2.48,21.14,2.69,0xcdd2d3)
   for(let y=1;y<20;y+=1.34)fine(-55.46,y,z,2.54,.049,2.74,0x75818a)
   for(let j=0;j<3;j++)fine(-56.76,18.65+j*.75,z,.1,.31,2.49,0x535e64)
  }
  glass(-54.21,11,0,.73,15.22,67,0x384d57)
  for(let z=-33;z<=33;z+=2.87)fine(-54.73,11,z,.27,15.3,.17,steel)
  for(let z of [-34,34])box(-55.8,10.74,z,1.68,21.48,2.21,snow)
  for(let i=0;i<14;i++)box(-54.5-i*.8,.15+.23*(14-i),0,.85,.46*(14-i),29.2,0xc8c5b9)
  box(-57,8,0,9.62,.65,44,snow)
  for(let s of [-1,1])beam([-54.5,7.2,s*14.6],[-65,.92,s*14.6],.48,snow)
  // 入口斜视图：通高玻璃、挑台、两端金属骨架和斜梯护墙。
  for(let y=4.58;y<18.8;y+=1.83)fine(-54.73,y,0,.24,.119,64.2,0x697779)
  for(let i=0;i<=23;i++)fine(-54.84,10.82,-31.2+2.71*i,.21,14.96,.06,0xb8c8d0)
  for(let s of [-1,1]){
   const z=14.83*s
   surface([[-54,7.55,z],[-65,1.69,z],[-65,.29,z],[-54,.29,z]],0xc6cacc,[0,1,2,0,2,3])
   for(let j=0;j<=10;j++)fine(-54-j*1.07,7.87-.555*j,z,.076,1.01,.084,steel)
   beam([-54,8.47,z],[-65,2.56,z],.11,steel)
   box(-56.2,5.19,s*23.89,3.83,.69,18.54,snow)
   for(let j=0;j<=9;j++)fine(-58.12,6.1,s*(15.3+j*1.9),.068,1.4,.097,steel)
   fine(-58.12,6.77,s*23.81,.13,.108,17.5,steel)
  }
  for(let i=0;i<=32;i++)fine(-57.07,21.72,-42+i*2.6,5.95,.055,.077,0x616970)
  for(let j=-2;j<=2;j++)fine(-60.3,wave(-60.2)+j*.47,-.83,.24,.056,85.97,steel)
  
  glass(48.21,6,1,.5,7,47,blue)
  for(let i=-6;i<=6;i++)fine(48.56,6,i*3.78,.56,8,.37,snow)
 }
 k.finish()
}
function experimentLab(poi){
 const k=kit(poi,-445,-164,.253),{box,fine,glass,side,surface}=k
 const brick=0xc5a783,band=0xd9c6a9,dark=0x403e3a,stone=0xc3bdb0,red=0xa65146
 poi.type='实验楼 · 五层实拍立面（尺寸估算）'
 const w=59,d=43,h=19.1
 box(0,h/2,14.5,w,h,14,brick)
 box(0,h/2,-14.5,w,h,14,brick)
 for(let s of [-1,1]){
  box(s*21.9,h/2,0,15.2,h,15,brick)
  const f=side(0,7.5*s,s>0?Math.PI:0)
  for(let j=0;j<5;j++)for(let i=-2;i<=2;i++)f.glass(i*5.55,1.79+j*3.79,.1,4.6,2.17,.17,0x515857)
  fine(0,19.17,s*14.5,58.9,.19,13.98,0x736e68)
  fine(s*21.9,19.17,0,15,.19,15,0x736e68)
  for(let z of [7.48,21.31])fine(0,19.45,z*s,59,.64,.31,band)
  for(let x of [14.28,29.31])fine(s*x,19.45,0,.34,.64,x>20?43:15,band)
 }
 for(let i=-4;i<=4;i++)for(let j=0;j<2;j++){
  fine(i*2.87,19.58,10.6+j*2.41,2.02,.76,1.63,0xb0aea6)
  fine(i*2.87,20,10.6+j*2.41,1.42,.1,1.14,0x646666)
 }
 for(let s of [-1,1]){
  const f=side(0,s*d/2,s<0?Math.PI:0)
  for(let y of [1.55,5.4,9.1,12.8,16.5]){
   for(let x=-24;x<=24;x+=8){
    if(s>0&&x===0&&y>7){
     for(let t of [-1,1]){
      f.glass(t*1.98,y,.1,2.84,2.58,.16,0x91a3ac)
      for(let a of [-.5,.5]){
       f.fine(t*1.98+a,y,.23,.053,2.61,.095,band)
       f.fine(t*1.98,y+a,.23,2.89,.058,.095,band)
      }
     }
     continue
    }
    if(s>0&&Math.abs(x)<9&&y<7)continue
    f.glass(x,y,.06,5.6,2.45,.2,0x48575b)
    for(let a of [-1,0,1])f.fine(x+a*1.4,y,.2,.12,2.5,.12,dark)
    f.fine(x,y+.28,.21,5.67,.115,.15,dark)
   }
   f.fine(0,y-1.35,.12,w,.22,.14,band)
  }
 }
 for(let s of [-1,1]){const f=side(s*w/2,0,s*Math.PI/2);for(let y of [1.55,5.4,9.1,12.8,16.5])for(let x=-16;x<=16;x+=8){f.glass(x,y,.1,5.8,2.45,.2,0x48575b);f.fine(x,y,.24,.13,2.45,.13,dark)}}
 for(let x of [-9.6,9.6])box(x,3.7,22.18,4.3,7.4,3.2,stone)
 box(0,3.38,21.62,15.0,6.55,.3,0x343a3c);for(let x=-6;x<=6;x+=2)fine(x,3.38,21.91,.12,6.55,.09,dark)
 box(0,6.88,23.3,15.8,1.0,4.9,red);box(0,3.25,24.8,.88,6.5,1.0,red)
 for(let j=0;j<4;j++)box(0,.13+j*.13,25.7-j*.47,16.2-j*.38,.26+j*.23,2.1,0x8a8177)
 surface([[-7,19,21.6],[7,19,21.6],[7,20.6,21.6],[0,23,21.6],[-7,20.6,21.6]],brick,[0,1,2,0,2,3,0,3,4])
 for(let i=0;i<3;i++){
  const pts=[[0,19.88,21.79+i*.042]],ids=[]
  for(let j=0;j<=32;j++){let a=j*Math.PI/32;pts.push([(1.93-.27*i)*Math.cos(a),19.88+(1.85-.26*i)*Math.sin(a),21.79+i*.042]);if(j)ids.push(0,j,j+1)}
  surface(pts,[0x77554b,0xa58268,0x63483d][i],ids)
 }
 for(let i=0;i<4;i++)fine(0,1.26+i*1.38,21.95,15,.088,.11,0x725248)
 for(let i=0;i<8;i++)for(let s of [-1,1])fine(s*9.6,.7+i*.83,23.81,4.19,.03,.043,0x978d81)
 k.finish()
}
function revisedBuilding(poi){
 switch(poi.base){
  case '生物科技大楼':lifeScience(poi);break
  case '实验楼':if(poi.id!==77)return false;experimentLab(poi);break
  case '园林实验室':gardenLab(poi);break
  case '老图书馆':heritage(poi);break
  case '教学主楼':teachingMain(poi);break
  case '教五楼':teachingFive(poi);break
  case '研究生大楼A':graduateTower(poi);break
  case '南林大厦':hotel(poi);break
  case '文科楼':humanities(poi);break
  case '南林教八楼（图书馆A馆）':library(poi,true);break
  case '南林教八楼（图书馆B馆）':library(poi,false);break
  case '新体育馆':aquaticAndArena(poi,false);break
  case '游泳馆':aquaticAndArena(poi,true);break
  default:return false
 }
 return true
}
const campusGates=[
 ['北一门',-729,-176,Math.PI+.224,'文科楼北侧 · 近新庄地铁站'],
 ['北二门',-603,-335.6,-2.13,'大学生活动中心旁'],
 ['北三门',-155,-637,-2.73,'玄武公寓西侧 · 小铁门一带'],
 ['东门',354.4,-95,1.68,'朝阳路东端 · 接南林东路']
]
function entrances(){
 for(let [name,x,z,a,type] of campusGates){
  place([[x,z]],name,8.5,type)
  let poi=places.at(-1);if(name==='东门'){eastEntrance(poi);continue}poi.gateAngle=a
  const k=kit(poi,x,z,a),{box,glass,fine,sign,hip,beam,side}=k
  let east=name=='东门',north1=name=='北一门',north3=name=='北三门',width=east?12.1:north3?6.8:north1?7.7:10
  const stone=north3?0xbdb8b0:north1?0xe1d5c0:0xdac5aa
  const cap=north3?0x45494b:east?0x514743:0x625754
  const pylon=north1?.83:1.08
  for(let s of [-1,1]){
   let u=s*(width/2+pylon+.09)
   box(u,2.24,0,2*pylon,4.43,2.86,stone)
   box(u,.62,0,2*pylon+.18,.92,3.08,0x99958b)
   box(u,4.42,0,2*pylon+.35,.28,3.18,0xaaa299)
   box(u,4.69,0,2*pylon+.61,.32,3.42,cap)
   if(s<0)fine(u,2.71,1.46,1.41,2.92,.103,0xf5e5ca)
   else for(let j=0;j<6;j++)fine(u,1.34+j*.5,1.456,2*pylon,.037,.071,0xb7a48f)
   if(north1&&s<0)continue
   if(s<0||north1){
    let c=u+s*(pylon+3.31)
    box(c,1.93,-.73,6.6,3.74,4.98,0xe6deca)
    for(let a of [0,Math.PI,halfPI,-halfPI]){
     const f=side(c,-.73,a),dist=Math.abs(a)==halfPI?3.32:2.51,w=dist>3?4.15:5.94
     f.glass(0,2.27,dist,w,1.67,.17,0x58798a)
     for(let i=-2;i<3;i++)f.fine(i*w/5,2.27,dist+.11,.084,1.73,.12,0xe0dfd7)
     f.fine(0,1.4,dist,w+.3,.14,.39,0x939897)
    }
    hip(c,-.73,7.91,6,3.97,1.12,cap)
    box(c,.58,-.73,6.81,.96,5.14,0xbcb5aa)
    if(north1)sign('南京林业大学',c,.8,1.9,5.08,.79,0,'#873525')
   }else{
    box(u+4.83,1.46,0,7.62,2.79,1.08,stone)
    box(u+4.83,.51,0,7.81,.69,1.39,0x99958b)
    fine(u+4.83,2.9,0,7.93,.2,1.27,cap)
    sign('南京林业大学',u+4.85,1.8,.57,6.81,1.23,0,'#7b3525')
   }
   const len=east?11.5:north1?7:5.6,off=s<0||north1?pylon+6.66:8.58
   box(u+s*(off+len/2),.49,0,len,.82,.69,0xa69e91)
   for(let i=0;i<len;i+=.42)fine(u+s*(off+i),1.42,0,.1,1.57,.14,0x444944)
   fine(u+s*(off+len/2),2.13,0,len,.14,.16,0x414848)
   box(u+s*(off+len),1.27,0,.55,2.32,.58,stone)
   box(u+s*(off+len/2),.78,1.35,len,1.1,1.22,0x6d8a48)
   fine(s*(width/2-.62),.91,-.7,.39,1.67,.48,0x52605c)
   fine(s*(width/2-.62),1.72,-.7,.43,.13,.51,0xe9c056)
   for(let t of [-1,1])beam([s*(width/2-.65),.34,-1.04+t*.37],[s*(width/2-.65),1.42,-1.04-t*.37],.074,0xadb2ab)
  }
  sign(name,-width/2-pylon-.09,2.69,1.53,1.26,east?2.23:2.63,0,'#643322',true)
  box(0,.3,-1.81,.94,.28,3.91,0xd5d5c9)
  for(let j=-1;j<=1;j++){
   fine(0,.93,-1.85+j*1.24,.24,1.22,.26,0x727a7b)
   fine(0,1.38,-1.85+j*1.24,.25,.19,.27,0xfcd271)
  }
  k.finish()
 }
}



// 徐平炬生物技术大楼。A14 垂直航拍中，整条屋面约 450 px、中心区 200 px，
// 用现有 125 m 地图轮廓做比例尺。入口和敞廊依据樱花大道正视及入口仰视，背面延用旧版。
function lifeScience(poi){
 const k=kit(poi,-407,168,.235-Math.PI),{box,fine,glass,sign,side,surface,beam}=k
 const white=0xe9ece5,wall=0xe0e2dc,stone=0xb4b3ae,frame=0xc3cbcb,blue=0x415665,roof=0x45505a
 poi.type='徐平炬生物技术大楼 · 校史馆位于十层 · 尺寸估算'
 // Keep the rear window axes and ground footprint.
 box(0,16.1,1.8,53,32.2,25.5,wall)
 for(let l=0;l<9;l++)for(let x=-21;x<=21;x+=6){
  const y=2.35+l*3.49
  glass(x,y,-11.11,3.8,1.85,.22,0x6b838e);fine(x,y,-11.25,.105,1.85,.10,0xe9e9e0)
 }
 function windowBay(x,y,z,w,h,cols=4){
  glass(x,y,z,w,h,.18,0x536c79)
  for(let j=0;j<=cols;j++)fine(x+w*(j/cols-.5),y,z+.123,.082,h+.04,.115,frame)
  fine(x,y+h*.263,z+.13,w,.08,.12,frame)
  fine(x,y-h/2,z+.15,w+.07,.105,.32,white)
 }
 // Flat wings end in pale perimeter frames. Recessed services on either side of the core.
 for(let s of [-1,1]){
  box(s*44,16.25,0,37.5,32.5,19.9,wall)
  box(s*44,32.56,0,37.5,.18,19.92,0x797b78)
  for(let l=0;l<9;l++){
   let y=2.35+l*3.49
   for(let j=0;j<6;j++)windowBay(s*(31.6+j*5.42),y,10.01,4.88,1.84,3)
   fine(s*45.1,y-1.09,10.43,32.7,.33,1.21,white)
   for(let d of [-.15,.49])fine(s*34.4,y+d,10.58,11.51,.14,.39,white)
  }
  for(let t of [-1,1])fine(s*44,32.94,9.78*t,37.46,.83,.33,white)
  for(let x of [28,43.6,61.9]){
   box(s*x,33.97,0,.52,2.95,.51,white)
   for(let t of [-1,1])box(s*x,34,9.34*t,.66,3.24,.68,white)
   box(s*x,35.57,0,.62,.47,19.43,white)
  }
  for(let z of [-9.34,9.34])box(s*45,35.54,z,34.48,.6,.63,white)
  for(let x of [33,38.2])for(let z of [-6.6,-2.28,2.1,6.44]){
   box(s*x,33.1,z,4.66,1.04,3.9,0x999d95)
   for(let t=-2;t<=2;t++)fine(s*x+t*.75,33.69,z,.53,.16,3.17,0x656963)
  }
  // The tower walls sit forward of the main windows. Full-height dark slots on both edges.
  box(s*19.8,19.41,2.7,8.72,38.82,26.06,white)
  box(s*19.8,38.87,2.7,8.39,.15,25.76,0x878984)
  for(let t of [-1,1]){
   box(s*19.8+t*4.2,39.05,2.7,.38,.69,26.13,white)
   box(s*19.8,39,2.7+t*12.94,8.57,.57,.38,white)
  }
  box(s*26.12,16.9,1.3,3.81,33.8,24.25,wall)
  for(let j=0;j<9;j++){
   const y=2.46+j*3.53
   windowBay(s*17.39,y,15.79,1.03,.96,2)
   windowBay(s*25.44,y,13.53,1.8,3.21,2)
   fine(s*19.8,y-1.42,15.75,8.68,.048,.052,0xbcc6c6)
  }
  windowBay(s*19.66,36.76,15.8,1.49,1.33,2)
  glass(s*13.96,18.85,14.71,2.75,27.8,.23,blue)
  for(let j=0;j<=16;j++)fine(s*13.96,5.13+j*1.72,14.88,2.75,.082,.12,frame)
  fine(s*13.96,18.85,14.86,.093,27.8,.09,frame)
 }
 // Four central bays between five pale vertical fins, deep top gallery and ribbed roof.
 for(let l=0;l<8;l++){
  const y=5.68+l*3.53
  for(let j=0;j<4;j++)windowBay((j-1.5)*5.6,y,14.67,4.97,2.05)
  fine(0,y-1.35,14.61,23.4,.11,.32,frame)
 }
 for(let j=-2;j<=2;j++)box(j*5.6,18.2,15.05,j===0?.78:.92,28.08,1.14,white)
 box(0,33.15,-4.84,39.1,3.67,12.2,wall)
 box(0,34.06,10.18,31,3.7,8.62,wall)
 box(0,32.38,16.42,31.3,.55,4.2,white)
 for(let j=0;j<4;j++)windowBay((j-1.5)*5.6,34.12,14.55,4.92,2.45)
 for(let j=-3;j<=3;j++){
  box(j*4.78,34.08,18.17,.39,3.43,.43,white)
  fine(j*4.78,35.68,16.86,.35,.46,5.25,white)
 }
 box(0,35.98,15.25,33.5,.45,9.05,white)
 // A14 shows a separate dark inclined plane with four light panels over the north gallery.
 surface([[-16.4,36.21,19.45],[16.4,36.21,19.45],[13.23,38.02,11.71],[-13.23,38.02,11.71]],roof,[0,1,2,0,2,3])
 for(let i=-31;i<=31;i++)beam([i*.514,36.26,19.44],[i*.418,38.07,11.71],.064,0x69747c)
 for(let i=-1.5;i<2;i++)for(let j=0;j<3;j++){
  let x=i*4.16+(j-1)*1.12
  beam([x,37.15,16.27],[x,37.65,14.07],.78,0xacb8bd)
 }
 for(let s of [-1,1]){
  box(s*13.38,34.04,3.1,3.7,3.45,13.8,stone)
  fine(s*13.38,35.86,3.1,3.82,.26,14.1,0x878887)
 }
 box(0,32.31,3.65,22.86,.21,6.03,0x576977)
 for(let j=-4;j<=4;j++)fine(j*2.74,32.46,3.65,.115,.16,6.03,frame)
 // Recessed entrance glazing, projecting metal fascia, red-brown stone steps.
 box(0,4.71,18.42,28.27,.74,8.22,0xa1a29f)
 box(0,5.32,21.25,25.73,.65,2.31,0x858986)
 for(let x=-13.9;x<=14;x+=.72)fine(x,4.69,22.55,.046,.74,.045,0x676d6c)
 for(let x of [-12,-4,4,12])box(x,2.56,20.9,.94,4.33,.97,stone)
 for(let j=0;j<3;j++)windowBay((j-1)*7.95,2.48,15.21,7.55,3.77,6)
 for(let i=0;i<5;i++)box(0,.20+i*.072,24.04-i*.48,28-i*.26,.22+i*.15,.51,0x9a897f)
 box(0,.47,18.33,26.9,.81,6.98,stone)
 sign('徐平炬生物技术大楼',0,5.89,22.66,23.6,1.58,0,'#d6a746')
 k.finish()
}
function gardenLab(poi){
 const k=kit(poi,169,-107,.155),{box,fine,glass,sign,side}=k
 poi.type='后山南麓 · 立面示意'
 // Satellite view shows two offset dark roof fields with parallel ridges.
 for(const [x,z,w,d,h] of [[-1,3,42.5,23.4,6.89],[9,-16.34,24.47,15.45,6.07]]){
  box(x,h/2,z,w,h,d,0xdad5c4)
  box(x,.53,z,w+.18,.91,d+.19,0x918e7f)
  for(const s of [-1,1]){
   const f=side(x,z+s*d/2,s<0?Math.PI:0)
   for(let j=0;j<Math.floor(w/3.51);j++){
    const u=(j+.5)*w/Math.floor(w/3.51)-w/2
    for(let y of [2.12,h-1.61]){
     f.glass(u,y,.04,2.63,1.83,.22,0x465e5c)
     f.fine(u,y,.21,.1,1.83,.11,0xd9ded7)
     f.fine(u,y-.95,.17,2.9,.16,.44,0xe1dfd7)
    }
   }
   const g=side(x+s*w/2,z,s*halfPI)
   for(let j=-1;j<=1;j++)for(let y of [2.12,h-1.61])g.glass(j*4,y,.059,2,1.7,.24,0x516c6a)
   const r=d/2+.86,rise=r*.314
   k.surface([[x-w/2-.8,h,z+s*r],[x+w/2+.8,h,z+s*r],[x+w/2+.8,h+rise,z],[x-w/2-.8,h+rise,z]],0x424450,s>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])
   for(let j=0;j<r;j+=.64)fine(x,h+j*.314+.05,z+s*(r-j),w+1.68,.11,.13,0x50515c)
   k.surface([[x+s*w/2,h,z-r],[x+s*w/2,h,z+r],[x+s*w/2,h+rise,z]],0xd6d2c2,[0,1,2])
  }
  fine(x,h+(d/2+.86)*.314,z,w+1.91,.32,.43,0x30333e)
 }
 box(1,3.49,16,9,.37,3.9,0x52565b)
 glass(1,1.8,14.88,5,3.21,.31,0x314447)
 for(let x of [-3,5])box(x,1.82,17.4,.31,3.31,.31,0xd2cdba)
 box(1,3.93,17.89,8,.97,.19,0x405944)
 sign('园林实验室',1,3.94,18.03,5.86,.85,0,'#ffefc7')
 k.finish()
}

// The restaurant occupies the chamfered end of the former supermarket. See corner photos 1–4.
function mcdDining(poi,p){
 const charcoal=0x24282c, yellow=0xffb508, panel=0xe2ddd1
 for(const o of [block(p,3.32,0,0xc6c6c3),block(p,2.14,3.32,charcoal),block(p,.19,5.46,0x373b3b)]){o.poi=poi;objects.push(o)}
 const k=kit(poi,-487.15,-290.8,-.588)
 const front=k.side(0,0,0),corner=k.side(-5.84,-1.89,-.83)
 const long=k.side(-7.46,-12.2,-1.596)
 function arch(f,cx,w){
  // The two arches meet at the centre.
  for(let s of [-1,1])for(let i=0;i<52;i++){
   const t=Math.PI*(i+.5)/52
   f.fine(cx+s*w*.229+w*.224*Math.cos(t),3.59+1.67*Math.sin(t),.285,w*.018+.092,.173,.153,yellow)
  }
 }
 arch(corner,0,2.56);arch(long,-6.51,1.78)
 long.sign("McDonald's",.63,4.41,.25,10.38,1.26,'#f7f3e9')
 front.sign('麦当劳',-.02,4.41,.218,4.08,1.17,'#ffffff')
 for(const [f,w] of [[front,8.29],[long,16.87],[corner,5.32]]){
  f.fine(0,3.32,.11,w,.083,.58,yellow)
  f.fine(0,.31,.32,w,.28,.84,0x999590)
  for(let x=-w/2+.05;x<w/2;x+=1.22)f.fine(x,4.4,.109,.015,1.97,.035,0x393c3d)
 }
 for(let j=-1;j<=1;j++){
  corner.glass(j*1.56,1.89,.15,1.49,2.72,.19,0x27373d)
  corner.fine(j*1.56,1.61,.29,1.5,.079,.13,0x909c97)
 }
 for(let j of [-1,1]){
  corner.fine(j*2.46,1.87,.16,.37,2.93,.41,panel)
  corner.fine(j*.182,1.65,.32,.04,.54,.068,0xc3beb7)
 }
 corner.sign('McCafé',0,2.91,.335,2.55,.55,'#e9e2d4')
 front.box(-3.03,1.82,.175,2.09,2.97,.39,yellow)
 front.glass(-3,2.21,.439,1.43,1.61,.12,0x485761)
 front.box(.51,1.57,.148,3.84,2.12,.2,0x252728)
 for(let i=0;i<7;i++)for(let j=0;j<4;j++)front.fine(-1.02+.51*i,.84+j*.47,.294,.308,.31,.08,0x555757)
 front.fine(3.65,1.86,.12,.46,2.98,.42,yellow)
 long.glass(6.11,1.77,.1,3.91,2.77,.21,0x32454a)
 long.fine(-8.26,1.85,.17,.56,2.94,.57,yellow)
 for(let x=-7;x<=4;x+=1.22)long.fine(x,1.89,.094,.032,2.83,.037,0x939792)
 for(let i=0;i<3;i++)corner.box(0,.201+.051*i,1.31-.42*i,5.85,.14+.10*i,.45,0x999693)
 k.finish();poi.type='餐饮 · 原南林超市'
}
// 学生第二食堂。照片 bb8ade47、南林一游_12、麦当劳侧视图(1)，背墙沿用现有地籍轮廓。
function secondDining(poi,p){
 const tile=0xb9bcbb,steel=0x838c90,dark=0x39454b,light=0xdee0dc
 const k=kit(poi,-533,-345,-.61),{box,fine,glass,side,beam,surface}=k
 const poly=p.map(([x,z])=>localUV(-533,-345,-.61,x,z))
 // Set the upper floor back behind the curved two-storey terrace.
 const top=[...poly.slice(0,4),[19,22.73],[19,10.1],[35.3,10.1],[35.3,4.64],...poly.slice(12)]
 const global=a=>a.map(([x,z])=>k.pt(x,z))
 for(let o of [block(p,8.75,0,tile),block(p,.15,8.75,0x818688),block(global(top),3.31,8.89,tile),block(global(top),.48,12.2,0x8a8c87)]){
  o.poi=poi;objects.push(o)
 }
 // Preserve the short returns of the V6 curtain wall outside the photographed arc.
 for(let i of [2,12]){
  let [x,z]=poly[i],[u,v]=poly[i+1],L=Math.hypot(u-x,v-z)
  const f=side((x+u)/2,(z+v)/2,-Math.atan2(v-z,u-x))
  for(let y of [2.4,6.45,10.1]){
   f.glass(0,y,.13,Math.max(.2,L-.16),2.9,.17,0x597277)
   for(let j=1;j<L;j+=2.75)f.fine(j-L/2,y,.28,.15,2.98,.15,0xc6cac9)
  }
  for(let y of [.52,4.15,8.15,11.96])f.fine(0,y,.16,L,.63,.4,0xc5c9c7)
 }
 // Grey long wing with rows of mullions, recessed upper balcony, shaded staircase.
 for(let j=0;j<8;j++){
  const x=-23.4+j*5.59
  for(let l=0;l<3;l++){
   let y=2.37+l*4.06
   glass(x,y,22.88,4.96,2.46,.21,0x576b70)
   for(let t=-2;t<=2;t++)fine(x+t*.97,y,23.03,.086,2.48,.09,light)
   fine(x,y+.54,23.04,5.04,.10,.09,light)
  }
  box(x-2.75,6.22,23.05,.52,12.41,.91,tile)
  box(x-2.75,10.66,24.13,.56,4.22,2.95,tile)
  for(let a=0;a<6;a++)fine(x-2.42+a*.96,9.49,25.38,.055,1.08,.066,steel)
 }
 for(let i=0;i<4;i++)fine(-4.15,9.14+i*.28,25.4,44.41,.058,.067,steel)
 box(-4.21,8.89,24.09,44.92,.37,3.05,tile)
 box(-4.21,12.64,25.14,44.92,.38,.98,steel)
 for(let i=-3;i<=3;i++){
  box(-4+i*6.1,13.38,17.41,.38,2.5,.42,steel)
  fine(-4+i*6.1,14.43,17.43,.23,.24,5.08,steel)
 }
 box(-4,14.71,17.49,40.39,.35,5.14,0x60696e)
 box(7,4.82,25.18,19.23,.3,4.82,0x535c60)
 for(let x of [-1,5,11,15])beam([x,4.9,27.4],[x,6.94,23.18],.088,steel)
 for(let r=0;r<9;r++)box(7,.22+.085*r,30-r*.61,16,.26+.17*r,.65,0xb4a698)
 for(let s of [-1,1])beam([7+s*7.5,.83,30],[7+s*7.5,2.28,24.42],.115,0x874535)
 // Rounded corner follows the actual break points from the photo-registered footprint.
 for(let i=4;i<12;i++){
  let [x,z]=poly[i],[u,v]=poly[i+1],w=Math.hypot(u-x,v-z),a=-Math.atan2(v-z,u-x)
  const f=side((x+u)/2,(z+v)/2,a)
  for(let y of [2.14,6.39]){
   f.glass(0,y,.14,w+.08,3.44,.32,dark)
   const n=Math.round(w/.93)
   for(let j=0;j<n;j++)f.fine(w*(j/n-.5),y,.353,.075,3.44,.11,light)
   for(let dy of [-.46,.82])f.fine(0,y+dy,.352,w+.1,.075,.12,light)
  }
  if(i<=7)for(let t=-2;t<=2;t++)f.fine(t*w/5,2.12,.44,w*.083,3.72,.29,light)
  for(let y of [4.22,8.54])f.box(0,y,.24,w+.48,.77,.71,tile)
  for(let y of [9.17,9.48,9.85])f.fine(0,y,.35,w+.18,.066,.074,steel)
  for(let j=0;j<=5;j++)f.fine((j/5-.5)*w,9.38,.33,.056,1.02,.055,steel)
  if(i===8){
   // Recessed glazed vestibule and the projecting letter band seen from the square.
   f.box(0,2.1,.51,w,3.7,.21,0x303b3d)
   for(let j=-2;j<=2;j++){
    f.glass(j*1.03,1.77,.64,.98,2.99,.12,0x27373e)
    f.fine(j*1.03-.5,1.77,.743,.061,3.01,.064,steel)
   }
   f.fine(0,3.22,.75,w,.107,.074,light)
   for(let s of [-1,1]){
    f.fine(s*.46,1.58,.824,.04,.56,.06,light)
    f.box(s*(w/2-.084),2.01,1.25,.19,3.76,.19,light)
   }
   f.box(0,3.88,1.02,w+.22,.14,1.71,steel)
   f.box(0,4.23,1.79,w+.22,.74,.21,0x999993)
   f.fine(0,4.63,1.77,w+.28,.086,.34,light)
   f.sign('学生第二食堂',0,4.27,1.91,w*.94,.76,'#efdbac')
  }
  // Brushed steel column with circumferential seams.
  if(i%2===0){
   const m=mesh(new A.CylinderGeometry(.41,.41,8.81,16),mat(0xb0b9bd),4.57)
   const [cx,cz]=k.pt(x,z);m.position.set(cx,4.57,cz);m.poi=poi;objects.push(m)
  }
 }
 // High window bands in the recessed wall above the terrace (广场全景).
 box(27.12,13.36,8.3,16.25,1.43,3.58,tile)
 box(41.5,8.05,4.44,12.89,11.84,1.02,tile)
 for(let [x,z,w,n] of [[23.68,10.23,7.71,5],[31.64,10.23,5.39,4],[40,5.06,8.14,6]]){
  glass(x,11.91,z,w,1.89,.17,0x4d646b)
  for(let j=0;j<=n;j++)fine(x+w*(j/n-.5),11.91,z+.13,.087,1.92,.13,light)
  fine(x,12.29,z+.14,w,.079,.10,light)
  fine(x,10.95,z+.15,w+.18,.12,.28,light)
 }
 for(let j=0;j<=12;j++)fine(19.21+j*1.32,13.47,10.113,.025,1.14,.04,0xa4aaaa)
 for(let h of [9.17,9.88,10.57,13.23,13.94])fine(27.12,h,10.128,16.2,.032,.033,0x929c9e)
 box(46.4,7.28,5.01,4.06,14.46,1.03,tile)
 for(let y=1;y<14.45;y+=.82)fine(46.4,y,5.55,4.05,.031,.04,0x949b9a)
 k.sign('学生第二食堂',46.42,9.61,5.62,1.63,7.71,0,'#92703d',true)
 for(let j=0;j<3;j++){
  const x=22.84+7.28*j,z=15.57-j*2.27
  for(let t of [-1,1])for(let s of [-1,1])box(x+s*2.79,10.25,z+t*2.62,.32,2.83,.33,tile)
  box(x,11.57,z,6.25,.41,6.01,tile)
  const pts=[[x-3,11.81,z-2.83],[x+3,11.81,z-2.83],[x+3,11.81,z+2.83],[x-3,11.81,z+2.83],[x,13.3,z]]
  surface(pts,0x829998,[0,1,4,1,2,4,2,3,4,3,0,4])
  for(let i=0;i<4;i++)beam(pts[i],pts[4],.14,light)
 }
 // Screened rooftop frame and the smaller curved canopy seen above the terrace.
 for(let x of [28,34])for(let z of [4,8])box(x,13.58,z,.23,2.73,.23,steel)
 for(let i=-4;i<4;i++){
  let y=j=>14.95+j*j*.052
  surface([[26.7,y(i),6+i*.84],[35.3,y(i),6+i*.84],[35.3,y(i+1),6+(i+1)*.84],[26.7,y(i+1),6+(i+1)*.84]],0x485659,[0,1,2,0,2,3])
 }
 for(let x of [-19,-2,16]){box(x,13.28,-1,8.8,1.6,8.5,0xb4b5ae);box(x,14.14,-1,9.2,.26,8.9,0x787e7e)}
 k.finish();poi.type='学生第二食堂 · 两层弧面与三层主楼'
}
