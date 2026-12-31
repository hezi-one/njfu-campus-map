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
addStation8('第二食堂','花格与连廊',streetView(-533,-345,-.61,[59.27,2.03,34.16],[45.1,5.41,21.28],48.5))
addStation8('第二食堂','麦当劳一侧',streetView(-533,-345,-.61,[61.21,1.94,23.91],[49.91,5.456,15.786],57))

// 一食堂 · Photo 114 resolves the lettering, stair drum and columns.
// 224 shows the whole corner and the change in height beside the cafe.
// Both views use the same orientation as the registered entrance.
function studentDining(poi){
 const origin=[-533.8,-237,.243+halfPI],k=kit(poi,...origin),tile=kit(poi,...origin)
 const {box,fine,glass,sign,beam,pt,side}=k
 const wall=0xe5d7ca,rose=0xbd9080,cream=0xf0e4d9,sash=0xe1e3df,dark=0x344648
 const metal=[],fans=[]
 function pole(x,z,y,d,h,c){
  const [u,v]=pt(x,z);metal.push([u,y,v,d,h,d,0,c])
 }
 function pane(f,u,y,z,w,h,c=0x547075){
  f.fine(u,y,z,w+.24,h+.235,.147,rose)
  f.glass(u,y,z+.118,w,h,.143,c)
  for(let t of [-1,0,1])f.fine(u+t*(w*.5-.035),y,z+.202,.071,h+.044,.124,sash)
  for(let t of [-.5,.03,.5])f.fine(u,y+t*h,z+.217,w+.124,.067,.091,sash)
 }
 function ac(x,y,z,rot=0){
  const unit=side(x,z,rot)
  unit.fine(0,y,0,1.118,.871,.632,0xd4cfbf)
  unit.fine(0,y-.471,0,1.267,.076,.744,0x796a5e)
  const [X,Z]=pt(x+.349*Math.sin(rot),z+.349*Math.cos(rot))
  fans.push([X,y,Z,.636,.636,.063,origin[2]+rot,0x535357])
  for(let t of [-1,1])unit.fine(t*.365,y-.614,-.029,.046,.307,.468,0x675443)
 }
 // Curved tile cladding and gold vertical characters on the left drum.
 for(let i=-18;i<=18;i++){
  const f=tile.side(-9,1,i*Math.PI/36)
  f.box(0,8.69,3.04,.391,17.38,2.3,wall)
  for(let y of [3.28,8.79,14.31])f.fine(0,y,4.21,.396,.77,.098,rose)
  f.fine(0,1.278,4.205,.389,.609,.088,0x999584)
  f.fine(0,17.367,4.199,.396,.093,.079,0xb8b7ae)
 }
 tile.box(-9,8.65,.91,5.5,17.3,4.3,wall)
 sign('学生一食堂',-8.934,10.501,5.307,1.54,10.442,0,'#6b452b',true)
 sign('学生一食堂',-9,10.568,5.349,1.54,10.442,0,'#e6b450',true)
 // Narrow stair landing windows connect the drum to the porch.
 const slit=side(-4.562,2.634,0)
 for(let n=0;n<3;n++)pane(slit,0,4.257+n*4.41,0,1.944,3.89,0x526566)
 pane(slit,.184,15.782,0,1.394,1.833)
 // Recessed opening below the gallery. Visible doors use a separate transom.
 tile.box(1.91,3.016,.178,15.436,5.716,.776,wall)
 for(let i=0;i<6;i++){
  const x=-.59+i*1.529
  glass(x,2.88,.728,1.476,3.634,.122,0x203c36)
  fine(x-.737,2.875,.824,.077,3.625,.094,0x99a6a6)
  fine(x,3.792,.832,1.492,.076,.108,0xc6c8bf)
  fine(x,2.193,.878,1.511,.07,.078,0xa7afab)
  fine(x+(i%2?.61:-.61),2.369,.941,.052,.81,.061,sash)
 }
 for(let i=0;i<4;i++){
  const x=-4.431+i*.844
  fine(x,2.468,.63,.814,1.67,.079,[0x9e5343,0xa63f30,0x48797b,0xb15246][i])
  fine(x,2.177,.684,.741,.46,.04,0xf1d2b2)
 }
 // Slender, banded metal columns and handrails across the first landing.
 for(const x of [-3.62,9.167]){
  pole(x,4.496,5.712,.767,9.47,0xc5cbca)
  for(let i=0;i<=8;i++)pole(x,4.496,1.078+i*1.165,.785,.036,0x797f80)
  pole(x,.932,3.038,.294,4.093,0xd3d6cf)
 }
 box(2.55,5.13,2.673,14.514,.509,5.065,rose)
 fine(2.55,4.824,2.649,14.514,.109,5.041,0xd0cfc6)
 for(let i=0;i<55;i++)fine(-4.46+i*.262,5.958,5.121,.041,1.195,.056,sash)
 for(let h of [5.438,6.556])fine(2.57,h,5.121,14.558,.082,.084,sash)
 for(let i=0;i<9;i++){
  const x=-3.778+i*1.588
  glass(x,7.921,1.273,1.544,4.874,.131,0x506369)
  fine(x-.766,7.915,1.42,.078,4.862,.119,sash)
  for(let h of [6.15,7.311,9.264])fine(x,h,1.43,1.547,.073,.109,sash)
  if(!(i%2))fine(x,7.773,2.35,.091,4.984,.162,0xd9dbd3)
 }
 // Tile panel, three round windows and a pale yellow fascia, confirmed by
 // the overlapping words in the two photos. No labels on the hidden facades.
 tile.box(2.62,13.87,2.44,14.051,6.9,5.444,wall)
 for(const x of [-2.82,.122,3.187,6.345,8.978])fine(x,10.373,2.609,.219,.272,5.147,0xd2d2cc)
 for(let x of [-1.91,2.511,6.93]){
  const v=[[x,12.321,5.257]],tri=[]
  for(let i=0;i<=36;i++){
   const t=i*Math.PI/18
   v.push([x+Math.cos(t)*1.123,12.321+Math.sin(t)*1.123,5.247])
   if(i){beam(v[i],v[i+1],.187,rose);tri.push(0,i,i+1)}
  }
  k.surface(v,0x4d6268,tri,false)
  for(let j of [-1,0,1])fine(x+j*.622,12.321,5.313,.083,j?1.679:1.836,.111,sash)
  for(let t of [-1,1])fine(x,12.321+t*.795,5.326,1.348,.081,.105,sash)
 }
 for(let x of [-2.419,2.524,7.468])pane(k,x,16.31,5.212,2.86,1.568)
 box(2.624,14.308,5.373,14.117,1.622,.321,0xe6d793)
 for(const t of [-1,1])fine(2.624,14.308+t*.807,5.499,14.172,.087,.173,0x65665e)
 for(let i=0;i<2;i++){
  const t=i*.044
  sign('学生一食堂第三餐厅',1.983-t,14.265+t,5.572+t,10.391,.966,0,i?'#eeeae2':'#53473b')
  sign('3F',8.314-t,14.248+t,5.572+t,1.548,.833,0,i?'#fff9ed':'#4c443c')
 }
 // Red tiled entrance steps with pale nosings.
 box(2.4,.562,2.821,15.212,1.041,4.591,0xa16455)
 for(let i=0;i<6;i++){
  const h=.311+i*.151,z=7.627-i*.472
  box(2.4,h*.5,z,15.35,h,.494,0xa1513e)
  fine(2.4,h+.012,z+.226,15.398,.044,.062,0xd7b99b)
 }

 // Rounded return between the dining hall and the coffee shop.
 tile.box(11.678,8.583,2.133,3.84,17.168,4.982,wall)
 for(let j=0;j<=18;j++){
  const f=tile.side(13.59,4.62,-j*Math.PI/36)
  f.box(0,6.492,1.91,.351,12.976,3.841,wall)
  for(const y of [3.282,8.761])f.fine(0,y,3.876,.374,.765,.106,rose)
 }
 // Cover only the return and the shopfront visible on the plaza.
 // The upper edge follows the existing plan, with no duplicate windows.
 tile.box(13.629,9.088,11.424,.642,18.186,6.517,wall)
 tile.box(20.733,9.092,14.818,14.788,18.19,.626,wall)
 tile.fine(20.7,18.234,14.843,14.874,.165,.736,0xada093)
 tile.fine(13.525,18.23,11.428,.704,.168,6.637,0xada093)
 const wing=side(13.278,11.443,-halfPI)
 for(let y of [3.282,8.761,14.31])tile.fine(13.262,y,11.406,.218,.769,6.352,rose)
 for(let j=0;j<2;j++)pane(wing,-1.33+j*2.81,6.659,.093,1.733,2.714)
 for(let y of [5.502,6.398,12.359])ac(12.755,y,9.143,-halfPI)
 tile.box(11.836,15.361,5.79,3.474,3.522,2.455,wall)
 pane(k,11.801,15.919,7.066,2.313,1.655)
 const sunroom=side(11.457,5.99,-halfPI)
 for(let j=0;j<6;j++){
  sunroom.glass(.773*j,13.951,1.881,.703,1.768,.154,0x5a7271)
  sunroom.fine(.773*j-.364,13.965,1.996,.061,1.834,.128,sash)
 }
 sunroom.fine(1.936,14.887,.662,5.331,.146,4.874,0x337153)
 for(let j=-1;j<=4;j++)sunroom.fine(.843*j,14.803,.659,.063,.127,4.766,0x25433a)
 for(let x of [15.55,20.936,26.182])for(let y of [6.826,12.573])pane(k,x,y,15.143,2.296,3.326)
 ac(15.463,5.72,15.561);ac(16.627,5.72,15.62)
 ac(20.94,11.478,15.71)
 // The corner coffee counter and adjoining storefront share a perforated
 // fascia which turns into the side lane. Its two faces are visible in 224.
 const lengths=[15.12,2.682]
 for(let j of [0,1]){
  const f=j?side(13.089,15.681,-halfPI):side(20.632,17.01,0),L=lengths[j]
  f.box(0,3.719,-.113,L,1.194,.372,0xa77b53)
  for(let t of [-1,1])f.fine(0,3.728+t*.587,.043,L,.079,.228,0x493e36)
  for(let t=0;t<6;t++)for(let u=.097;u<L-.043;u+=.182)f.fine(u-L/2,3.268+t*.181,.077,.09,.079,.037,0x654432)
  f.fine(0,4.363,-.204,L,.12,1.142,0x484137)
  if(j){
   f.sign('Cotti Coffee',0,3.852,.157,2.561,.403,'#f2eee4')
   f.sign('库迪咖啡',0,3.452,.159,1.438,.292,'#eee7dc')
  }else{
   f.sign('水杉园西餐厅',-4.326,3.684,.167,5.234,.832,'#fff2df')
   f.sign('Cotti Coffee',5.331,3.698,.169,3.421,.511,'#fff4e5')
  }
 }
 for(let i=0;i<8;i++){
  const x=14.504+i*1.735
  glass(x,1.745,15.251,1.697,2.666,.22,0x344747)
  fine(x-.836,1.744,15.387,.084,2.669,.112,0x948477)
 }
 fine(20.839,3.137,15.96,14.592,.117,2.109,0xdcd2c6)
 for(let x of [13.694,20.078,24.423,28.004])fine(x,1.697,16.736,.108,2.93,.099,cream)
 for(let x of [21.257,25.82]){
  fine(x,2.967,17.357,4.54,.192,1.638,0xdcc597)
  for(let n=-9;n<=9;n++)fine(x+n*.231,2.814,18.126,.243,.157,.127,0xe9cc98)
 }
 aerialRound(metal,poi,24)
 const units=batch(new A.CylinderGeometry(.5,.5,1,16).rotateX(halfPI),mat(0xffffff),fans)
 units.castShadow=false
 tile.finish('ceramic')
 k.finish()
}
addStation8('一食堂','广场侧廊',streetView(-533.8,-237,.243+Math.PI/2,[-5.27,2.52,30.19],[14.071,6.03,13.824],48))
addStation8('一食堂','入口近看',streetView(-533.8,-237,.243+Math.PI/2,[-.77,1.723,16.34],[-4.76,7.109,3.12],67))

// 二村餐厅. The two-storey building beside the traffic circle can be identified
// by its older sign at 01:21 of flight 3. The newer street images show the
// renovated shops at the west and east ends of the same north-facing wall.
const villageShopOrigin8=[-45.85,-63,Math.PI+Math.atan2(8.4,35.9)]
function villageShop8(poi,poly,legacyHeight){
 const k=kit(poi,...villageShopOrigin8),{box,fine,glass,sign,side,beam,pt}=k
 const pale=0xe3e1da,trim=0xe5e4de,skirt=0xaaa89f,orange=0xea8839,charcoal=0x464245
 const steel=0xa8b0b1,shade=0x444446,moss=0x7b935b,shopGlass=0x384c49
 poi.type='二村餐厅 · 环岛旁'
 // Retain the original building polygon and unobserved window grid below
 // the new roof. Keep the random stream identical for the rest of campus.
 rand()
 for(let i=1;i<poly.length;i++){
  const [x,z]=poly[i-1],dx=poly[i][0]-x,dz=poly[i][1]-z,count=Math.floor(Math.hypot(dx,dz)/4)
  for(let j=0;j<count;j++)for(let y=2.6;y<legacyHeight-1;y+=3.6){
   const color=rand()<.25?0x829fa8:0x496575
   if(i>2||y>8)continue
   const u=(j+.5)/count
   wins.push([x+u*dx,y,z+u*dz,2.5,2,.36,-Math.atan2(dz,dx),color])
  }
 }
 const body=block(poly,8.89,0,0xf2e6cf,poi.base)
 body.poi=poi;objects.push(body)
 box(0,9.001,0,36.895,.239,10.68,0x5c5959)
 // The low parapet and rooftop stair enclosure are visible in both periods.
 for(const t of [-1,1]){
  box(0,9.399,t*5.216,36.899,.788,.344,0x49464a)
  box(18.287*t,9.399,0,.329,.788,10.67,0x49464a)
 }
 box(14.633,10.102,1.433,4.823,2.027,3.861,0xdad7cc)
 box(14.633,11.162,1.433,5.428,.135,4.687,0x65504a)
 for(let i=-10;i<=10;i++)fine(14.633+i*.25,11.264,1.433,.077,.063,4.639,0x775245)
 for(const [cx,cz,angle,w] of [[0,5.37,0,36.894],[-18.436,0,-halfPI,10.78]]){
  const face=side(cx,cz,angle)
  face.box(0,4.757,0,w,8.714,.167,pale)
  face.fine(0,9.33,.036,w+.058,.902,.176,charcoal)
  face.fine(0,9.852,.062,w+.117,.212,.219,orange)
  face.fine(0,.814,.06,w,1.192,.132,skirt)
  face.fine(0,8.693,.091,w,.035,.052,0x8b8981)
 }
 // The east return has a single small, high opening, with the drain on its corner.
 const east=side(-18.436,0,-halfPI)
 east.glass(1.874,6.94,.122,1.13,1.404,.089,0x516160)
 for(const x of [1.286,1.87,2.456])east.fine(x,6.94,.187,.058,1.477,.084,steel)
 for(const x of [-17.964,8.96]){
  beam([x,1.52,5.593],[x,8.973,5.593],.123,trim)
  for(const y of [2.75,5.337,8.762])fine(x,y,5.535,.198,.086,.295,0x7d7c79)
 }
 // Standard windows between the photographed ends. No new tenant names
 // or entrances have been inferred behind construction screens and trees.
 for(const x of [-16.37,-12.816,-8.83,-4.842,-.856,3.067,6.749]){
  const large=x<-15
  const width=large?2.792:1.937,height=large?1.87:1.53
  fine(x,7.19,5.477,width+.171,height+.17,.099,skirt)
  glass(x,7.19,5.535,width,height,.071,0x637879)
  for(const t of [-.5,0,.5])fine(x+t*width,7.19,5.604,.056,height,.079,trim)
  for(const t of [-.5,.5])fine(x,7.19+t*height,5.603,width+.1,.066,.094,trim)
 }
 // Retain simple dark bays in the unseen middle section.
 for(const x of [-10.92,-6.84,-2.76,1.32,5.4]){
  glass(x,3.39,5.501,2.52,2.537,.092,0x42504c)
  fine(x,3.398,5.588,.077,2.582,.112,steel)
 }
 function stair(x,width,n,landing){
  const z=5.531+landing
  box(x,.862,5.524+landing/2,width,1.412,landing+.277,0xb9b6ac)
  fine(x,1.582,5.54+landing/2,width+.069,.078,landing+.164,0xdfdcd3)
  for(let i=0;i<n;i++){
   const h=1.551-i*1.366/n
   box(x,h/2,z+.379*i,width,h,.397,0xb6b5ac)
   fine(x,h-.002,z+.378*i+.015,width+.035,.057,.414,trim)
   fine(x,h-.074,z+.378*i+.198,width+.042,.031,.02,0x8e8c7f)
  }
 }
 stair(11.498,11.395,10,2.178)
 stair(-13.858,9.115,8,1.487)
 // Short paved aprons between the steps and the edge of the avenue.
 for(const [left,right,z] of [[5.765,17.24,11.179],[-18.46,-9.269,9.839]]){
  const end=u=>17.795+.14*u
  k.surface([[left,.186,z],[right,.186,z],[right,.186,end(right)],[left,.186,end(left)]],0xcccbc2,[0,1,2,0,2,3],false)
  for(let v=z+.97;v<end(left);v+=1.051)fine((left+right)/2,.193,v,right-left,.011,.029,0x999993)
 }
 // North-east shop, seen through the plane trees at street level.
 box(-15.174,3.214,5.624,6.381,3.325,.29,0x745c42)
 glass(-15.174,3.231,5.795,6.17,3.187,.158,0x564d37)
 for(const x of [-18.19,-15.372,-13.924,-12.14])fine(x,3.219,5.89,.096,3.234,.147,0xd9d4c2)
 fine(-15.22,5.338,5.859,6.426,1.252,.36,0x8e938c)
 fine(-15.22,5.338,6.077,6.36,1.143,.087,0x42c344)
 sign('1點點',-15.659,5.319,6.148,2.059,.698,0,'#fffef4')
 // West shop. Top glass bay, charcoal strip and orange trim are aligned
 // with the far right corner in both the daytime and dusk views.
 box(13.664,7.413,5.504,8.647,2.781,.132,0x777b73)
 glass(13.664,7.413,5.604,8.423,2.599,.112,0x728887)
 for(let j=-2;j<=2;j++)fine(13.664+2.108*j,7.413,5.669,j%2?.027:.045,2.6,.063,0x9aa4a0)
 for(const x of [11.65,14.85]){
  for(const t of [-1,1]){
   const u=x+t*.119
   beam([u+.45,6.782,5.706],[u-.026,7.249,5.706],.06,t<0?0xf7d278:0xfdf7de)
   beam([u-.026,7.249,5.706],[u+.45,7.738,5.706],.06,t<0?0xf7d278:0xfdf7de)
  }
 }
 sign('橙堡',12.972,9.325,5.58,2.172,.941,0,'#fafaf9')
 fine(16.096,9.312,5.528,3.635,.484,.077,0xfaf8f4)
 sign('活力校园MALL',16.098,9.313,5.603,3.382,.386,0,'#973b38')
 // Wide glass door and mullions, green shop fascia and its bottom trim.
 box(13.37,3.409,5.687,9.792,3.69,.385,0x434440)
 glass(13.383,3.309,5.953,9.207,3.398,.234,shopGlass)
 for(const x of [8.518,18.244])box(x,3.263,5.971,.346,3.37,.747,moss)
 box(11.353,3.271,6.147,1.687,3.336,.227,0xdbd8ce)
 for(const x of [8.762,10.508,12.227,13.324,14.421,16.232,18.083]){
  fine(x,3.29,6.136,.067,3.304,.115,0xa7ada6)
 }
 for(const x of [13.218,13.439])fine(x,3.036,6.273,.068,1.172,.106,0xc3a065)
 fine(13.33,4.535,6.128,2.25,.078,.115,0xbcbab0)
 fine(13.482,1.661,6.133,9.292,.105,.147,0x838980)
 box(13.383,5.398,5.946,10.103,1.157,1.051,moss)
 fine(13.383,5.918,6.496,10.252,.115,.35,0x42532b)
 fine(13.383,4.999,6.495,10.09,.106,.079,0xede9d6)
 sign('赛百味',10.688,5.391,6.581,1.343,.434,0,'#fffbee')
 sign('SUB',12.375,5.431,6.655,1.704,.908,0,'#ffc43b')
 sign('WAY',14.088,5.431,6.655,1.779,.908,0,'#179354')
 sign('Made Fresh',16.673,5.361,6.592,2.115,.333,0,'#f7f7f3')
 // The two-colour arrow mark and the low counter stools are visible
 // through the street window. The dark shop interior remains unmodelled.
 const arrow=(sg,col)=>{
  const x=11.345,y=3.79,pts=[
   [-.033,-.057],[-.279,.073],[-.349,.197],[-.321,.369],[-.19,.458],[.288,.458]
  ].map(([u,v])=>[x+sg*u,y+sg*v,6.364])
  for(let j=1;j<pts.length;j++)beam(pts[j-1],pts[j],.171,col)
  k.surface([[x+sg*.224,y+sg*.685,6.369],[x+sg*.505,y+sg*.451,6.369],[x+sg*.224,y+sg*.241,6.369]],col,[0,1,2],false)
 }
 arrow(1,0x0f964e);arrow(-1,0xf6b727)
 for(const [i,x] of [9.157,9.964,14.831,15.611,16.457,17.271].entries()){
  const col=i%2?0x7f9148:0xd2c972
  fine(x,2.179,6.113,.512,.054,.069,col)
  fine(x,2.517,6.121,.5,.247,.054,col)
  for(const t of [-1,1]){
   fine(x+t*.19,1.911,6.114,.025,.472,.038,steel)
   fine(x+t*.232,2.357,6.12,.023,.36,.041,steel)
  }
 }
 // Orange wall and the open rail on the west side of the entry landing.
 box(17.845,1.483,7.18,1.45,2.585,3.51,orange)
 for(let i=0;i<5;i++)fine(18.217,3.146,5.351+i*.842,.067,.905,.061,trim)
 for(let j=0;j<2;j++)fine(18.222,3.19+j*.331,7.047,.056,.054,3.439,trim)
 k.finish()
}
{
 const name='二村餐厅'
 const see=(p,q,fov,min=0)=>streetView(...villageShopOrigin8,p,q,fov,min)
 addStation8(name,'入口台阶',see([13.245,1.85,20.521],[12.7,5.21,5.61],46,51))
 addStation8(name,'店面近景',see([10.273,2.746,15.488],[13.244,5.409,5.745],51,58))
 addStation8(name,'转角仰视',see([7.984,2.137,14.735],[14.317,5.265,5.641],54,55))
 addStation8(name,'临街东端',see([-19.655,2.32,16.284],[-14.585,5.082,5.758],53,47))
 addStation8(name,'环岛俯瞰',looks['逸夫楼'][9])
 aliases[name]='南林二村餐厅 二村食堂 南林二村食堂 橙堡 赛百味 一点点 Subway'
}

// North Gate 2 student centre. Local survey outline, four upper window
// courses and the recessed arcade from the supplied corner photograph.
const centerName8='NJFU大学生活动中心'
function studentCenter8(poi,p,h){
 const k=kit(poi,0,0,0),{box,fine,side}=k
 poi.type='学生活动 · 北二门旁'
 const pale=0xedece7,clay=0xb86c40,seal=0xa9a6a1,iron=0x495052
 // Clockwise in the plan: outside is on the negative local z side.
 function skin(i){
  const [x,z]=p[i], [u,v]=p[i+1]
  return [side(u,v,-Math.atan2(z-v,x-u)),Math.hypot(u-x,v-z)]
 }
 const [front,L]=skin(1),[west,W]=skin(0)
 const at=(x,z)=>localPoint(...p[2],-Math.atan2(p[1][1]-p[2][1],p[1][0]-p[2][0]),x,z)
 const base=[p[0],p[1],at(54,0),at(54,-6),at(5,-6),at(5,0),...p.slice(2)]
 for(const [poly,y,d,c] of [[base,0,7.98,clay],[p,7.98,15.39,pale],[p,23.37,.17,0xb5b4ae]]){
  const o=block(poly,d,y,c,poi.base);o.poi=poi;objects.push(o)
 }
 function pane(f,x,y,w,d,z=.16,c=0x435866){
  f.glass(x,y,z,w,d,.12,c)
  for(const s of [-1,1])f.fine(x+s*w*.49,y,z+.085,.074,d,.078,iron)
  f.fine(x,y-d*.255,z+.088,w,.085,.074,iron)
  f.fine(x,y-d*.48,z+.08,w,.105,.14,seal)
 }
 for(let i=0;i<p.length-1;i++){
  const [f,w]=skin(i)
  f.box(w/2,23.754,-.11,w,.53,.258,pale)
  for(let j=0;j<5;j++)f.fine(w/2,8.163+j*3.74,.045,w,.117,.104,seal)
  if(i===1||i===0)continue
  for(let j=0;j<4;j++)for(let a=2;a<w-1;a+=3.91)pane(f,a,10.05+j*3.74,i===2?.75:1.77,2.79)
  for(let a=2.1;a<w-1;a+=4.15)pane(f,a,4.18,1.35,5.87)
 }
 for(let j=0;j<4;j++){
  const y=10.05+j*3.74
  for(let n=0;n<10;n++)pane(front,5.76+n*3.49,y,1.97,2.888)
  for(let n=0;n<8;n++)pane(west,4.22+n*3.94,y,2.188,2.888)
  for(const x of [49.32,60.14])pane(west,x,y,1.54,2.876)
  front.glass(48.93,y,.122,21.88,2.89,.126,0x333d41)
  for(let t=0;t<=36;t++)front.fine(38.038+t*.605,y,.424,.117,2.94,.781,0x86888a)
  for(let x=60.2;x<L;x+=2.295)front.fine(x,y,.076,.043,3.39,.081,seal)
  for(const x of [1.98,3.23])front.fine(x,y,.088,.232,2.985,.122,iron)
  for(const [f,a,b] of [[front,0,L],[west,0,62.3]])f.fine((b+a)/2,y-1.673,.2,b-a,.328,.42,pale)
 }
 for(const [f,a,b] of [[front,54,L],[west,0,68.6]]){
  for(let j=0;j<19;j++)f.fine((a+b)/2,.435+j*.39,.046,b-a,.036,.115,0x85452f)
  f.fine((a+b)/2,.486,.095,b-a,.355,.146,0x53504b)
 }
 // Frosted ground-floor screen, open throat and inset entry doors.
 front.box(20.926,4.023,-2.083,31.878,7.856,3.46,0xbac6c2)
 for(let j=0;j<90;j++)front.fine(5.18+j*.353,4.01,-.263,.099,7.73,.229,0xe5e9e1)
 front.box(3.2,4.04,-.138,.737,7.984,.811,pale)
 for(let j=0;j<8;j++)pane(front,37.921+2.103*j,4.12,2.064,7.39,-5.864)
 for(let x of [37.44,43.14])front.box(x,4.063,-.35,.702,7.904,.797,pale)
 front.fine(29.512,.218,.69,49.181,.062,13.46,0xcac6bf)
 for(let j=0;j<30;j++)front.fine(5.328+j*1.657,.254,.713,.024,.012,13.375,seal)
 for(let j=0;j<9;j++)front.fine(29.48,.255,-5.3+j*1.556,49.1,.012,.032,seal)
 for(const x of [5.27,13.193,21.121]){
  for(let n=-1;n<=1;n++)pane(west,x+n*1.853,4.063,1.837,7.469,.22,n?0x32474a:0x385742)
  west.fine(x,4.37,.326,5.63,.18,.17,iron)
 }
 for(let x of [26.08,29.74,45.38,47.91,60.14])for(let y of [2.287,6.07])pane(west,x,y,1.262,2.004)
 west.box(37.061,13.38,.134,8.48,19.875,.443,iron)
 for(let j=0;j<5;j++)pane(west,37.04,6.31+j*3.687,8.3,3.298,.4,0x364754)
 for(let j=0;j<=16;j++)west.fine(32.905+j*.517,13.52,.716,.111,19.348,.691,iron)
 for(let n=-2;n<=2;n++)pane(west,37+n*1.42,1.928,1.372,3.38)
 west.fine(W/2,.207,2.158,W,.074,4.331,0xc6c2b9)
 west.fine(W/2,.213,7.36,W,.079,6.118,0xb2b1aa)
 for(let x=2;x<W;x+=2.1)west.fine(x,.262,7.36,.027,.012,6.08,seal)
 west.fine(37.06,.232,16.29,6.32,.074,12.13,0xc6c2b9)
 for(let n=0;n<6;n++)west.fine(32.759+n*1.709,.262,2.05,.024,.017,4.058,seal)
 west.box(37.03,3.79,1.193,9.191,.467,2.527,iron)
 west.box(65.52,12.042,.177,6.107,23.585,.521,clay)
 for(let j=1;j<=56;j++)west.fine(65.52,j*.417,.45,6.111,.04,.05,0x8f5335)
 west.box(73.47,12.575,.293,8.49,25.071,.802,pale)
 for(let j=1;j<=6;j++)west.fine(73.49,j*3.78,.73,8.417,.055,.079,seal)
 // Raised roof plant and low banks of condensers.
 for(const [x,z,w,d] of [[-610,-285,10,8],[-634,-273,9,7]]){
  box(x,25.37,z,w,3.68,d,pale,.03)
  fine(x,27.26,z,w+.336,.211,d+.336,seal,.03)
  for(let i=-1;i<=1;i++)fine(x+2*i,25.58,z-d*.5-.16,.89,1.367,.14,iron)
 }
 for(const [f,x,count] of [[front,13,8],[front,52,5],[west,19,6],[west,46,7]]){
  for(let j=0;j<count;j++){
   const u=x+j*1.46
   f.box(u,24.319,-4.15,1.241,1.529,1.178,0xd8dad6)
   f.fine(u,24.349,-3.529,.959,1.103,.093,iron)
   for(let m=-2;m<=2;m++)f.fine(u,24.34+m*.19,-3.477,.923,.049,.044,seal)
  }
 }
 // Preserve the old random sequence outside this building.
 rand()
 for(let i=0;i<p.length-1;i++)for(let j=0;j<Math.floor(skin(i)[1]/4);j++)for(let y=2.6;y<h-1;y+=3.6)rand()
 k.finish()
}
addStation8(centerName8,'北侧转角',streetView(0,0,0,[-666,42,-388],[-622,12,-284],38))
addStation8(centerName8,'遮阳立面',streetView(0,0,0,[-572,6,-343],[-588,12,-299],41))
addStation8(centerName8,'西侧入口',streetView(0,0,0,[-678,4,-306],[-648,12,-284],46))
addStation8(centerName8,'屋面',[-615,-277,11,3.55,1.183,132])
aliases[centerName8]='新大学生活动中心 新大活 大活 学生活动中心 New College Students Center of NFU'
