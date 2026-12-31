// Student dining hall 2. The measured outline is retained on the blind sides.
// Local views 212, 224 and 225 show the curved terrace from three directions.
function diningTerrace8(k,poi,poly){
 const {side,box,fine,pt,beam,surface}=k
 const curve=new A.CatmullRomCurve3(poly.slice(4,13).map(([x,z])=>new A.Vector3(x,0,z)))
 const arc=t=>{const v=curve.getPoint(Math.min(1,Math.max(0,(t-4)/8)));return [v.x,v.z]}
 function basis(a,b){
  const [x,z]=arc(a),[u,v]=arc(b),ang=-Math.atan2(v-z,u-x)
  const mid=[(x+u)/2,(z+v)/2]
  return {f:side(...mid,ang),w:Math.hypot(u-x,v-z),ang,mid}
 }
 const piers=[],mullion=0xabb3b5,clad=0xc3c7c7,edge=0x7d888a
 const outline=[...poly.slice(0,4)]
 // The upper-floor guard and the light edge of the sill run unbroken over the door.
 for(let i=4;i<12;i++){
  const n=Math.ceil(Math.hypot(poly[i][0]-poly[i+1][0],poly[i][1]-poly[i+1][1])/.95)
  for(let j=0;j<n;j++){
   const t=i+j/n,{f,w,ang,mid}=basis(t,t+1/n)
   const [x,z]=arc(t),inset=t>=10&&t<=11.98?2.62:.29
   outline.push([x-Math.sin(ang)*inset,z-Math.cos(ang)*inset])
   for(let y of [4.227,8.539]){
    const d=t>=10?3.41:1.26
    f.box(0,y,.642-d/2,w+.213,.739,d,clad)
    f.fine(-w/2,y,.647,.018,.729,.018,edge)
    f.fine(0,y-.371,.595,w+.071,.079,.132,0x59676b)
   }
   for(let y of [9.051,9.253,9.465,9.694,9.935])f.fine(0,y,.425,w+.045,y>9.9?.064:.036,.056,0x899399)
   f.fine(-w*.5,9.404,.411,.042,1.088,.064,0x91989a)
   if(t>=10){
    // Open recessed return nearest the McDonald's storefront in photo 212.
    f.glass(0,6.365,-2.362,w+.24,3.515,.179,0x394446)
    f.fine(-w*.5,6.365,-2.243,.066,3.5,.113,mullion)
    f.glass(0,2.138,-2.214,w+.25,3.38,.149,0x2a3432)
    for(let y of [4.808,5.047,5.331,5.567])f.fine(0,y,.35,w+.068,.046,.06,0xb5bdbe)
    f.fine(-w*.5,5.072,.35,.04,.981,.056,edge)
    f.fine(0,8.12,-.82,w+.21,.112,2.91,0x7f827d)
    continue
   }
   f.glass(0,6.367,.132,w+.05,3.55,.257,0x4d5a5c)
   f.fine(-w*.5,6.379,.287,.047,3.584,.081,mullion)
   for(let y of [5.721,6.924])f.fine(0,y,.278,w+.047,.044,.096,0xbec5c2)
   if(i===8)continue
   f.glass(0,2.075,.093,w+.066,3.725,.264,0x36403e)
   f.fine(-w/2,2.082,.272,.052,3.687,.093,0xbebfbc)
   for(let y of [2.714,3.419])f.fine(0,y,.256,w+.058,.06,.105,mullion)
  }
 }
 // Silver cylindrical cladding is split by thin horizontal joints.
 for(const i of [4.06,5.94,7.985,9.971,11.924]){
  const {mid,ang}=basis(i-.01,i+.01)
  const [x,z]=pt(...localPoint(...mid,ang,0,.495))
  for(let lo of [.25,4.564]){
   for(let j=0;j<3;j++)piers.push([x,lo+.603+j*1.203,z,.376,1.191,.376,0,0xb5bdc1])
   for(let j=1;j<3;j++)piers.push([x,lo+j*1.203,z,.38,.022,.38,0,0x6d7478])
  }
 }
 const cols=batch(new A.CylinderGeometry(1,1,1,20),new A.MeshStandardMaterial({color:0xffffff,metalness:.126,roughness:.36}),piers)
 cols.poi=poi;specialPick.push(cols)
 // Central photographs show white patterned metal screens in front of dark bays.
 screenPanels8(poi,k,basis)
 const door=basis(8,9)
 const f=door.f,w=door.w
 f.box(0,2.132,.46,w+.17,3.68,.384,0x34413e)
 for(let j=-2;j<=2;j++){
  f.glass(j*1.041,1.826,.693,.99,2.995,.119,0x263638)
  f.fine(j*1.041-.512,1.807,.761,.062,3.034,.089,0x8f999c)
  f.fine(j*1.041,3.577,.683,.971,.391,.138,0x404444)
 }
 f.fine(0,3.311,.798,w,.086,.071,0xcfd1ca)
 for(const s of [-1,1]){
  f.fine(s*.44,1.627,.861,.062,.57,.063,0xc7c8c4)
  f.box(s*(w/2-.097),2.064,1.217,.179,3.77,.193,clad)
  f.fine(s*(w/2-.08),3.13,1.519,.107,1.47,.918,0xc6c3bd)
 }
 f.box(0,3.832,1.061,w+.34,.109,1.83,0x707a79)
 f.box(0,4.181,1.872,w+.37,.723,.202,0x93948d)
 f.fine(0,4.588,1.864,w+.419,.079,.31,0xf0efe9)
 f.sign('学生第二食堂',0,4.194,1.989,w*.926,.676,'#e6d3a2')
 // The small striped awning is in the bay facing the pickup counter.
 const storefront=basis(9.102,9.886)
 const shade=storefront.f
 shade.box(0,2.733,.54,storefront.w,.087,.64,0xe1cca0)
 for(let i=0;i<20;i++){
  const u=storefront.w*(i/20-.5),step=storefront.w/20
  const at=(q,v,h)=>{const [x,z]=localPoint(...storefront.mid,storefront.ang,q,v);return [x,h,z]}
  const col=i%2?0xe8d9b2:0xfff0c9
  surface([at(u,.681,2.725),at(u+step,.681,2.725),at(u+step,1.351,2.346),at(u,1.351,2.346)],col,[0,2,1,0,3,2],false)
  shade.fine(u+step*.5,2.269,1.338,step+.002,.158,.031,col)
 }
 return [...outline,...poly.slice(12)]
}

// One alpha-tested material and one mesh for the entire band of patterned fins.
function screenPanels8(poi,k,basis){
 const c=document.createElement('canvas');c.width=120;c.height=600
 const g=c.getContext('2d')
 g.fillStyle='#f5f5ee';g.fillRect(0,0,120,600)
 g.globalCompositeOperation='destination-out'
 for(let j=0;j<24;j++)for(let i=0;i<4;i++){
  const x=18+i*26+(j%2?3:0),y=18+j*24.4
  if(Math.sin(j*.77+i*2.35)>.69)continue
  for(let a=0;a<6.27;a+=Math.PI/2){
   g.beginPath();g.ellipse(x+5*Math.cos(a),y+5*Math.sin(a),3.65,2.14,a,0,2*Math.PI);g.fill()
  }
  g.beginPath();g.arc(x,y,2.48,0,2*Math.PI);g.fill()
 }
 const pos=[],uv=[],idx=[]
 for(let i=0;i<15;i++){
  const t=4.21+3.611*i/14
  const {mid,ang}=basis(t-.01,t+.01)
  for(const [y,r] of [[.26,.218],[1.12,.218],[1.343,.326],[2.307,.326],[2.539,.213],[3.902,.213]]){
   for(const s of [-1,1]){
    const [x,z]=k.pt(...localPoint(...mid,ang,s*r,.422))
    pos.push(x,y,z);uv.push(s>0?1:0,(y-.26)/3.642)
    if(s===1&&y>.26){const v=pos.length/3-4;idx.push(v,v+1,v+2,v+2,v+1,v+3)}
   }
  }
 }
 const geometry=new A.BufferGeometry()
 geometry.setAttribute('position',new A.Float32BufferAttribute(pos,3))
 geometry.setAttribute('uv',new A.Float32BufferAttribute(uv,2))
 geometry.setIndex(idx);geometry.computeVertexNormals()
 const t=new A.CanvasTexture(c);t.colorSpace=A.SRGBColorSpace;t.anisotropy=4
 const screen=mesh(geometry,new A.MeshStandardMaterial({map:t,alphaTest:.366,side:A.DoubleSide}))
 screen.poi=poi;specialPick.push(screen)
}
function terraceRoof8(k){
 const {box,fine,surface,beam}=k,tile=0xc0c3c2,rail=0x93999a
 // Set the open pavilions just inside the guard as in photo 224.
 for(let [x,z,w,d,solid] of [[21.34,19.368,6.01,5.254,true],[28.37,20.68,6.634,5.422,false],[37.69,16.79,6.311,6.112,true]]){
  for(let s of [-1,1])for(let t of [-1,1]){
   const px=x+s*w*.476,pz=z+t*d*.469
   box(px,10.448,pz,.409,3.141,.458,tile)
   for(let j=1;j<=3;j++)fine(px,8.968+.75*j,pz,.424,.022,.466,rail)
  }
  for(let s of [-1,1]){
   box(x,11.871,z+s*d*.468,w,.543,.53,tile)
   box(x+s*w*.465,11.87,z,.48,.541,d,tile)
   for(let j=1;j<=4;j++)fine(x+w*(j/5-.5),11.87,z+s*(d*.468+.267),.019,.549,.017,rail)
  }
  const pts=[[x-w/2,12.153,z-d/2],[x+w/2,12.153,z-d/2],[x+w/2,12.153,z+d/2],[x-w/2,12.153,z+d/2],[x,13.929,z]]
  if(solid)surface(pts,0x758b89,[0,4,1,1,4,2,2,4,3,3,4,0])
  for(let i=0;i<4;i++){
   const a=pts[i],b=pts[(i+1)%4]
   beam(a,b,.174,0x545e60);beam(a,pts[4],.156,rail)
   beam([(a[0]+b[0])*.5,12.117,(a[2]+b[2])*.5],pts[4],.084,0x858e91)
  }
 }
 // Expansion joints on the recessed upper floor facing the plaza.
 for(let i=0;i<=33;i++){
  const x=-26.03+i*1.324
  fine(x,12.064,22.769,.017,1.02,.039,0x8e9698)
 }
 for(let j=0;j<9;j++){
  const x=-26.15+j*5.59
  fine(x,1.711,23.525,.484,3.174,.083,0xa4a9a8)
  for(let s=0;s<9;s++)fine(x,1.091+s*1.326,23.54,.538,.015,.053,0x858f92)
  beam([x,12.641,22.761],[x,14.682,20.111],.21,0x839194)
 }
}
addStation8('第二食堂','花格与连廊',streetView(-533,-345,-.61,[59.27,2.03,34.16],[43.7,5.672,22.186],43))
addStation8('第二食堂','麦当劳一侧',streetView(-533,-345,-.61,[61.21,1.94,23.91],[49.91,5.456,15.786],57))
